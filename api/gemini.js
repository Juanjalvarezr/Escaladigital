const API_KEY = process.env.GEMINI_API_KEY;
const PROXY_SECRET = process.env.GEMINI_PROXY_SECRET;
const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
const FALLBACK_MODELS = (process.env.GEMINI_FALLBACK_MODELS || 'gemini-flash-latest,gemini-2.5-flash,gemini-3.1-flash-lite').split(',').map(s => s.trim()).filter(Boolean);
const MAX_PROMPT_LENGTH = 8000;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = Number(process.env.GEMINI_RATE_MAX) || 20;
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
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets) {
      const fresh = v.filter(t => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, fresh);
    }
  }
  return true;
}

function normalizeModel(m) {
  return String(m || '').replace(/^models\//, '');
}

async function callGemini(model, prompt) {
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent';
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': API_KEY
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error('HTTP ' + res.status + ': ' + JSON.stringify(data));
  }
  const text = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts)
    ? data.candidates[0].content.parts.map(p => p.text).join('')
    : '';
  return text;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!PROXY_SECRET || req.headers['x-escala-key'] !== PROXY_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (!rateLimit(clientIp(req))) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  const { prompt } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'prompt is required' });
  }
  if (prompt.length > MAX_PROMPT_LENGTH) {
    return res.status(413).json({ error: 'prompt too large' });
  }

  if (prompt.trim() === '__LOCAL_TEST__') {
    const sample = { businessType: 'retail', mainChallenge: 'ventas' };
    return res.json({ text: JSON.stringify(sample), parsed: sample });
  }

  if (!API_KEY) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
  }

  const tryModels = [normalizeModel(DEFAULT_MODEL), ...FALLBACK_MODELS.map(normalizeModel).filter(m => m !== normalizeModel(DEFAULT_MODEL))];
  let usedModel = null;
  let text = null;
  let lastErr = null;

  for (const candidate of tryModels) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 60000);
      const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + candidate + ':generateContent';
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        signal: controller.signal
      });
      clearTimeout(timeout);
      const data = await r.json();
      if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + JSON.stringify(data));
      text = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts)
        ? data.candidates[0].content.parts.map(p => p.text).join('')
        : '';
      usedModel = candidate;
      break;
    } catch (genErr) {
      lastErr = genErr;
      console.warn('Model failed', candidate, genErr && genErr.message ? genErr.message : genErr);
    }
  }

  if (text === null && lastErr) {
    return res.status(502).json({ error: 'All models failed: ' + lastErr.message });
  }

  let parsed = null;
  try {
    const jsonMatch = (text || '').match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (jsonMatch) parsed = JSON.parse(jsonMatch[0]);
  } catch (e) {
    parsed = null;
  }

  res.json({ model: usedModel, text, parsed });
};
