const API_KEY = process.env.GEMINI_API_KEY;
const PROXY_SECRET = process.env.GEMINI_PROXY_SECRET;
const MODEL = process.env.GEMINI_EMBEDDING_MODEL || 'gemini-embedding-001';
const OUTPUT_DIMS = 768;
const MAX_TEXT_LENGTH = 8000;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = Number(process.env.EMBED_RATE_MAX) || 60;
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

  const { text, taskType } = req.body || {};
  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'text is required' });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(413).json({ error: 'text too large' });
  }

  if (!API_KEY) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
  }

  try {
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':embedContent';
    const body = {
      content: { parts: [{ text: text.slice(0, MAX_TEXT_LENGTH) }] },
      outputDimensionality: OUTPUT_DIMS
    };
    // taskType opcional: RETRIEVAL_QUERY para búsquedas, RETRIEVAL_DOCUMENT para indexar
    if (taskType === 'RETRIEVAL_DOCUMENT' || taskType === 'RETRIEVAL_QUERY' || taskType === 'SEMANTIC_SIMILARITY') {
      body.taskType = taskType;
    }

    const r = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY
      },
      body: JSON.stringify(body)
    });
    const data = await r.json();

    if (!r.ok) {
      return res.status(502).json({ error: 'Embedding failed: ' + JSON.stringify(data).slice(0, 300) });
    }

    const values = data && data.embedding && data.embedding.values;
    if (!Array.isArray(values) || values.length !== OUTPUT_DIMS) {
      return res.status(502).json({ error: 'Unexpected embedding shape' });
    }

    res.json({ embedding: values, model: MODEL });
  } catch (err) {
    console.error('Embed error:', err);
    res.status(500).json({ error: 'Internal embedding error' });
  }
};
