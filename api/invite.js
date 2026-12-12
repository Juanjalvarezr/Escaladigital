const RESEND_API_KEY = process.env.RESEND_API_KEY;
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
const FROM = process.env.INVITE_FROM_EMAIL || 'Escala Digital <onboarding@resend.dev>';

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
  const hits = (rateBuckets.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS);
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

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!rateLimit(clientIp(req))) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  const user = await verifySupabaseUser(req);
  if (!user || !user.email) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (!RESEND_API_KEY) {
    return res.status(503).json({ error: 'Email service not configured' });
  }

  const { email, link, inviterName, companyName } = req.body || {};
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  if (typeof link !== 'string' || !link.startsWith('http')) {
    return res.status(400).json({ error: 'Valid link is required' });
  }
  if (email.toLowerCase() === String(user.email).toLowerCase()) {
    return res.status(400).json({ error: 'Cannot invite yourself' });
  }

  const inviter = escapeHtml(inviterName || user.email);
  const company = escapeHtml(companyName || 'tu empresa');
  const safeLink = escapeHtml(link);

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#111">
      <h2 style="color:#7c3aed">Te invitaron a Escala Digital</h2>
      <p>${inviter} te invitó a unirte a <strong>${company}</strong> en Escala Digital, la plataforma para escalar tu negocio con educación práctica.</p>
      <p style="margin:24px 0">
        <a href="${safeLink}" style="background:#7c3aed;color:#fff;padding:12px 24px;border-radius:10px;text-decoration:none;font-weight:bold">Aceptar invitación</a>
      </p>
      <p style="font-size:12px;color:#666">Si el botón no funciona, copia este enlace:<br>${safeLink}</p>
      <p style="font-size:12px;color:#666">Si no esperabas este correo, puedes ignorarlo.</p>
    </div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: FROM,
        to: [email],
        subject: `${inviter} te invitó a Escala Digital`,
        html
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('Resend error', r.status, data);
      return res.status(502).json({ error: 'Email provider error' });
    }
    return res.json({ ok: true, id: data.id });
  } catch (err) {
    console.error('Invite email error', err);
    return res.status(500).json({ error: 'Internal error' });
  }
};
