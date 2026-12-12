/**
 * POST /api/checkout-webhook — recibe notificaciones del proveedor de pagos
 * y activa el plan en Supabase cuando el pago/suscripción es aprobado.
 *
 * Env vars:
 *   CHECKOUT_PROVIDER = stripe | mercadopago | wompi
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY   (service key para bypass RLS)
 *   STRIPE_WEBHOOK_SECRET | MERCADOPAGO_ACCESS_TOKEN | WOMPI_EVENTS_SECRET
 *
 * IMPORTANTE: registrar esta URL en el panel del proveedor:
 *   https://<tu-dominio>/api/checkout-webhook
 */

const crypto = require('crypto');

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const PROVIDER = (process.env.CHECKOUT_PROVIDER || '').toLowerCase();

const PLAN_SEATS = { pro: 1, enterprise: 10 };

function rawBody(req) {
  // Vercel entrega el body ya parseado; para verificar firmas necesitamos el raw.
  // Si api.js parsea JSON automáticamente, express.raw no aplica en Vercel functions:
  // leemos req.body (objeto) y reconstruimos el string para HMAC cuando sea posible.
  if (typeof req.body === 'string') return req.body;
  return JSON.stringify(req.body);
}

async function activatePlan({ userId, companyId, planKey }) {
  if (!SUPABASE_URL || !SERVICE_KEY || !userId || !planKey) return false;
  const headers = {
    apikey: SERVICE_KEY,
    Authorization: `Bearer ${SERVICE_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal'
  };

  // 1) Si no hay empresa, crear una para el usuario
  let targetCompanyId = companyId;
  if (!targetCompanyId) {
    const compRes = await fetch(`${SUPABASE_URL}/rest/v1/companies`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=representation' },
      body: JSON.stringify({ name: 'Mi empresa', plan_key: planKey, seat_limit: PLAN_SEATS[planKey] || 1, subscription_status: 'active' })
    });
    const comp = await compRes.json();
    targetCompanyId = Array.isArray(comp) ? comp[0]?.id : comp?.id;
    if (targetCompanyId) {
      await fetch(`${SUPABASE_URL}/rest/v1/users?id=eq.${userId}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ default_company_id: targetCompanyId })
      });
    }
  }

  if (targetCompanyId) {
    await fetch(`${SUPABASE_URL}/rest/v1/companies?id=eq.${targetCompanyId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({
        plan_key: planKey,
        seat_limit: PLAN_SEATS[planKey] || 1,
        subscription_status: 'active'
      })
    });
  }

  // 2) Registrar el evento para auditoría
  await fetch(`${SUPABASE_URL}/rest/v1/analytics_events`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      event_name: 'subscription_activated',
      user_id: userId,
      company_id: targetCompanyId || null,
      event_properties: { plan_key: planKey, provider: PROVIDER }
    })
  });

  return true;
}

/* ---------- Verificación de firmas ---------- */

function verifyStripe(req, body) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const header = req.headers['stripe-signature'] || '';
  if (!secret || !header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=')));
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${parts.t}.${body}`)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1 || ''));
}

function verifyWompi(body) {
  const secret = process.env.WOMPI_EVENTS_SECRET;
  const tx = body?.data?.transaction;
  if (!secret || !tx?.signature) return false;
  const props = tx.payment_method?.extra?.['3ds'] ? tx : tx;
  const concatenated = [
    props.reference,
    props.amount_in_cents,
    props.currency,
    props.customer_email || '',
    tx.status
  ].join('');
  const expected = crypto.createHash('sha256').update(concatenated + secret).digest('hex');
  return expected === tx.signature;
}

async function verifyMercadoPago(req) {
  // MP firma: x-signature = ts=...,v1=<hmac> sobre "id:<data.id>;request-id:<x-request-id>;ts:<ts>;"
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) return false;
  const dataId = req.query?.['data.id'] || req.body?.data?.id;
  const xRequestId = req.headers['x-request-id'];
  const sig = req.headers['x-signature'] || '';
  if (!dataId || !xRequestId || !sig) return false;
  const parts = Object.fromEntries(sig.split(',').map((p) => p.split('=')));
  const manifest = `id:${dataId};request-id:${xRequestId};ts:${parts.ts};`;
  const expected = crypto.createHmac('sha256', token).update(manifest).digest('hex');
  return expected === parts.v1;
}

/* ---------- Parseo de eventos ---------- */

function eventsFromStripe(body) {
  const type = body?.type;
  if (type === 'checkout.session.completed') {
    const s = body.data?.object || {};
    return [{
      approved: s.payment_status === 'paid' || s.status === 'complete',
      userId: s.metadata?.user_id || s.subscription_details?.metadata?.user_id,
      companyId: s.metadata?.company_id,
      planKey: s.metadata?.plan_key
    }];
  }
  if (type === 'customer.subscription.created' || type === 'customer.subscription.updated') {
    const sub = body.data?.object || {};
    return [{
      approved: sub.status === 'active' || sub.status === 'trialing',
      userId: sub.metadata?.user_id,
      companyId: sub.metadata?.company_id,
      planKey: sub.metadata?.plan_key
    }];
  }
  return [];
}

function eventsFromMercadoPago(body) {
  const type = body?.type || body?.action;
  if (!['payment', 'subscription_preapproval'].includes(type)) return [];
  // Para pagos: consultar el pago para obtener external_reference y status
  return [{ needsLookup: true, paymentId: body?.data?.id, type }];
}

function eventsFromWompi(body) {
  const tx = body?.data?.transaction;
  if (!tx) return [];
  const meta = tx.metadata || {};
  return [{
    approved: tx.status === 'APPROVED',
    userId: meta.user_id,
    companyId: meta.company_id,
    planKey: meta.plan_key
  }];
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!PROVIDER) return res.status(503).json({ error: 'CHECKOUT_PROVIDER no configurado' });

  const raw = rawBody(req);
  let verified = false;

  try {
    if (PROVIDER === 'stripe') verified = verifyStripe(req, raw);
    else if (PROVIDER === 'wompi') verified = verifyWompi(req.body);
    else if (PROVIDER === 'mercadopago') verified = await verifyMercadoPago(req);
  } catch (e) {
    console.error('webhook verify error', e);
  }

  if (!verified) {
    console.warn('webhook: firma inválida o secret no configurado', PROVIDER);
    return res.status(401).json({ error: 'Invalid signature' });
  }

  try {
    let events = [];
    if (PROVIDER === 'stripe') events = eventsFromStripe(req.body);
    else if (PROVIDER === 'wompi') events = eventsFromWompi(req.body);
    else if (PROVIDER === 'mercadopago') {
      // Lookup del pago para obtener external_reference/status
      const paymentId = req.body?.data?.id || req.query?.['data.id'];
      if (paymentId && process.env.MERCADOPAGO_ACCESS_TOKEN) {
        const pr = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
          headers: { Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}` }
        });
        const payment = await pr.json();
        if (payment?.status === 'approved' || payment?.status === 'authorized') {
          const [userId, planKey, cycle, companyId] = String(payment.external_reference || '').split(':');
          events = [{ approved: true, userId, planKey, companyId: companyId || null }];
        }
      }
    }

    for (const ev of events) {
      if (ev.approved && ev.userId && ev.planKey) {
        await activatePlan({ userId: ev.userId, companyId: ev.companyId, planKey: ev.planKey });
      }
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error('webhook processing error', err);
    return res.status(500).json({ error: 'Internal error' });
  }
};
