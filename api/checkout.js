/**
 * POST /api/checkout — crea una sesión de pago con el proveedor configurado.
 *
 * Configuración (Vercel env vars):
 *   CHECKOUT_PROVIDER = stripe | mercadopago | wompi   (sin esto → 503)
 *   APP_URL           = https://escaladigital-omega.vercel.app (URLs de retorno)
 *
 * Stripe:
 *   STRIPE_SECRET_KEY, STRIPE_PRICE_PRO_MONTHLY, STRIPE_PRICE_PRO_ANNUAL,
 *   STRIPE_PRICE_ENT_MONTHLY, STRIPE_PRICE_ENT_ANNUAL, STRIPE_WEBHOOK_SECRET
 * MercadoPago:
 *   MERCADOPAGO_ACCESS_TOKEN, MERCADOPAGO_WEBHOOK_SECRET (opcional)
 * Wompi:
 *   WOMPI_PRIVATE_KEY, WOMPI_INTEGRITY_SECRET, WOMPI_EVENTS_SECRET,
 *   WOMPI_PUBLIC_KEY (para el widget), WOMPI_PRICE_PRO_*, WOMPI_PRICE_ENT_*
 *
 * El webhook que activa el plan vive en api/checkout-webhook.js.
 */

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const APP_URL = (process.env.APP_URL || 'https://escaladigital-omega.vercel.app').replace(/\/$/, '');

const PLANS = {
  pro: { name: 'Pro Escalabilidad', monthly: 39, annual: 29, seatLimit: 1 },
  enterprise: { name: 'Empresa & Equipos', monthly: 99, annual: 79, seatLimit: 10 }
};

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = 10;
const rateBuckets = new Map();

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  const ip = typeof fwd === 'string' ? fwd.split(',')[0].trim() : '';
  return ip || (req.socket && req.socket.remoteAddress) || 'unknown';
}

function rateLimit(ip) {
  const now = Date.now();
  const hits = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX_REQ) return false;
  hits.push(now);
  rateBuckets.set(ip, hits);
  return true;
}

async function verifySupabaseUser(req) {
  const auth = req.headers['authorization'] || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token || !SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` }
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getUserCompanyId(userId, token) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/users?id=eq.${userId}&select=default_company_id`,
      { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } }
    );
    const rows = await res.json();
    return rows?.[0]?.default_company_id || null;
  } catch {
    return null;
  }
}

function formEncode(obj) {
  return Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&');
}

/* ---------------- Stripe ---------------- */

async function stripeCheckout({ planId, cycle, priceId, user, companyId, successUrl, cancelUrl }) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { error: 'Stripe no configurado (STRIPE_SECRET_KEY)' };

  const body = {
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
    'line_items[0][price]': priceId,
    'line_items[0][quantity]': 1,
    customer_email: user.email,
    'metadata[user_id]': user.id,
    'metadata[plan_key]': planId,
    'metadata[billing_cycle]': cycle,
    'subscription_data[metadata][user_id]': user.id,
    'subscription_data[metadata][company_id]': companyId || '',
    'subscription_data[metadata][plan_key]': planId
  };

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: formEncode(body)
  });
  const data = await res.json();
  if (!res.ok) return { error: data?.error?.message || 'Stripe error' };
  return { checkoutUrl: data.url, sessionId: data.id };
}

/* ---------------- MercadoPago ---------------- */

async function mercadopagoCheckout({ plan, cycle, user, companyId, appUrl }) {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) return { error: 'MercadoPago no configurado (MERCADOPAGO_ACCESS_TOKEN)' };

  const amount = cycle === 'annual' ? plan.priceAnnual * 12 : plan.priceMonthly;
  const preference = {
    items: [
      {
        title: `Escala Digital — ${plan.name} (${cycle === 'annual' ? 'anual' : 'mensual'})`,
        quantity: 1,
        unit_price: amount,
        currency_id: 'USD'
      }
    ],
    payer: { email: user.email },
    external_reference: `${user.id}:${plan.id}:${cycle}:${companyId || ''}`,
    back_urls: {
      success: `${appUrl}/checkout/exito`,
      failure: `${appUrl}/checkout/cancelado`,
      pending: `${appUrl}/checkout/exito`
    },
    auto_return: 'approved',
    metadata: { user_id: user.id, company_id: companyId, plan_key: plan.id, billing_cycle: cycle }
  };

  const res = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(preference)
  });
  const data = await res.json();
  if (!res.ok) return { error: data?.message || 'MercadoPago error' };
  return { checkoutUrl: data.init_point || data.sandbox_init_point };
}

/* ---------------- Wompi ---------------- */

async function wompiCheckout({ plan, cycle, user, companyId, appUrl }) {
  const privateKey = process.env.WOMPI_PRIVATE_KEY;
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET;
  if (!privateKey || !integritySecret) {
    return { error: 'Wompi no configurado (WOMPI_PRIVATE_KEY / WOMPI_INTEGRITY_SECRET)' };
  }

  const crypto = require('crypto');
  const reference = `escala-${user.id.slice(0, 8)}-${Date.now()}`;
  const amountInCents = Math.round((cycle === 'annual' ? plan.priceAnnual * 12 : plan.priceMonthly) * 100);
  const currency = 'COP'; // ajustar según tu cuenta Wompi

  // Wompi integrity signature: SHA256(reference + amountInCents + currency + integritySecret)
  const signature = crypto
    .createHash('sha256')
    .update(`${reference}${amountInCents}${currency}${integritySecret}`)
    .digest('hex');

  const res = await fetch('https://production.wompi.co/v1/payment_links', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${privateKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: `Escala Digital — ${plan.name}`,
      description: `Suscripción ${cycle === 'annual' ? 'anual' : 'mensual'} Escala Digital`,
      single_use: true,
      collect_shipping: false,
      payment_method_types: ['CARD', 'PSE', 'NEQUI'],
      amount_in_cents: amountInCents,
      currency,
      redirect_url: `${appUrl}/checkout/exito`,
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      metadata: {
        user_id: user.id,
        company_id: companyId || '',
        plan_key: plan.id,
        billing_cycle: cycle,
        reference,
        signature
      }
    })
  });
  const data = await res.json();
  if (!res.ok || !data?.data?.payment_link?.url) {
    return { error: data?.error?.reason || 'Wompi error' };
  }
  return { checkoutUrl: data.data.payment_link.url };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!rateLimit(clientIp(req))) return res.status(429).json({ error: 'Too many requests' });

  const provider = (process.env.CHECKOUT_PROVIDER || '').toLowerCase();
  if (!provider) {
    return res.status(503).json({ error: 'Pagos aún no habilitados (CHECKOUT_PROVIDER no configurado).' });
  }

  const user = await verifySupabaseUser(req);
  if (!user || !user.email) return res.status(401).json({ error: 'Unauthorized' });

  const { planId, billingCycle, successUrl, cancelUrl } = req.body || {};
  const plan = PLANS[planId];
  if (!plan) return res.status(400).json({ error: 'Plan inválido' });
  const cycle = billingCycle === 'annual' ? 'annual' : 'monthly';

  const token = (req.headers['authorization'] || '').replace(/^Bearer /, '');
  const companyId = await getUserCompanyId(user.id, token);
  const appUrl = (req.body?.appUrl || APP_URL).replace(/\/$/, '');

  const ctx = {
    plan, planId, cycle, user, companyId,
    successUrl: successUrl || `${appUrl}/checkout/exito`,
    cancelUrl: cancelUrl || `${appUrl}/checkout/cancelado`,
    appUrl
  };

  try {
    let result;
    if (provider === 'stripe') {
      const priceId = process.env[`STRIPE_PRICE_${planId.toUpperCase()}_${cycle.toUpperCase()}`];
      if (!priceId) return res.status(503).json({ error: `Stripe price no configurado para ${planId}/${cycle}` });
      result = await stripeCheckout({ ...ctx, priceId });
    } else if (provider === 'mercadopago') {
      result = await mercadopagoCheckout(ctx);
    } else if (provider === 'wompi') {
      result = await wompiCheckout(ctx);
    } else {
      return res.status(400).json({ error: `Proveedor no soportado: ${provider}` });
    }

    if (result.error) {
      console.error('checkout provider error', provider, result.error);
      return res.status(502).json({ error: result.error });
    }
    return res.json({ ok: true, checkoutUrl: result.checkoutUrl, provider });
  } catch (err) {
    console.error('checkout error', err);
    return res.status(500).json({ error: 'Internal error' });
  }
};
