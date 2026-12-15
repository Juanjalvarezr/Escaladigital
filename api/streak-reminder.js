const RESEND_API_KEY = process.env.RESEND_API_KEY;
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
const FROM = process.env.REMINDER_FROM_EMAIL || 'Escala Digital <onboarding@resend.dev>';
const APP_URL = process.env.APP_URL || 'https://escaladigital-omega.vercel.app';

// Dedup en memoria: máximo 1 recordatorio por usuario cada 20h.
// (Cold starts de serverless pueden reiniciarlo; es MVP aceptable.)
const sentAt = new Map();
const DEDUP_MS = 20 * 60 * 60 * 1000;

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

  const user = await verifySupabaseUser(req);
  if (!user || !user.email) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { streakDays } = req.body || {};
  const streak = Number(streakDays) || 0;
  if (streak < 2) {
    return res.status(200).json({ ok: true, sent: false, reason: 'streak_too_low' });
  }

  // Anti-spam por usuario
  const lastSent = sentAt.get(user.id) || 0;
  if (Date.now() - lastSent < DEDUP_MS) {
    return res.status(200).json({ ok: true, sent: false, reason: 'recently_sent' });
  }

  // Verificación server-side: si ya hubo aprendizaje hoy, no enviar.
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  try {
    const eventsRes = await fetch(
      `${SUPABASE_URL}/rest/v1/learning_events?user_id=eq.${user.id}` +
      `&occurred_at=gte.${todayStart.toISOString()}` +
      `&event_type=in.(lesson_completed,quiz_completed,action_completed)` +
      `&select=id&limit=1`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: req.headers['authorization']
        }
      }
    );
    if (eventsRes.ok) {
      const rows = await eventsRes.json();
      if (Array.isArray(rows) && rows.length > 0) {
        return res.status(200).json({ ok: true, sent: false, reason: 'already_practiced' });
      }
    }
  } catch {
    // Si la verificación falla, seguimos — el cliente ya filtró.
  }

  if (!RESEND_API_KEY) {
    return res.status(503).json({ error: 'Email service not configured' });
  }

  const name = escapeHtml(user.user_metadata?.display_name || user.email.split('@')[0]);
  const link = `${APP_URL}/mi-ruta`;

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#111">
      <h2 style="color:#f97316">🔥 Tu racha de ${streak} días está en juego</h2>
      <p>Hola ${name}, hoy todavía no has practicado. Una lección de 10 minutos mantiene viva tu racha de <strong>${streak} días</strong>.</p>
      <p style="margin:24px 0">
        <a href="${link}" style="background:#7c3aed;color:#fff;padding:12px 24px;border-radius:10px;text-decoration:none;font-weight:bold">Practicar ahora</a>
      </p>
      <p style="font-size:12px;color:#666">Si el botón no funciona, copia este enlace:<br>${link}</p>
      <p style="font-size:12px;color:#666">Recibirás este recordatorio solo si tu racha está en riesgo.</p>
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
        to: [user.email],
        subject: `🔥 Tu racha de ${streak} días está en juego`,
        html
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('Resend error', r.status, data);
      return res.status(502).json({ error: 'Email provider error' });
    }
    sentAt.set(user.id, Date.now());
    return res.json({ ok: true, sent: true });
  } catch (err) {
    console.error('Streak reminder error', err);
    return res.status(500).json({ error: 'Internal error' });
  }
};
