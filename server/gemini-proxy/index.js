require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const PORT = process.env.PORT || 3001;
const API_KEY = process.env.GEMINI_API_KEY;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://localhost:3050')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

if (!API_KEY) {
  console.warn('GEMINI_API_KEY no configurada. Crea un .env con GEMINI_API_KEY=***');
}

const app = express();
app.disable('x-powered-by');
app.use(bodyParser.json({ limit: '20kb' }));

// CORS estricto
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (!origin || ALLOWED_ORIGINS.includes(origin) || ALLOWED_ORIGINS.includes('*')) {
    if (origin) res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  } else {
    return res.status(403).json({ error: 'Origen no permitido' });
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Rate limiter en memoria (ventana deslizante de 60s, máx 15 req/IP)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = Number(process.env.RATE_LIMIT_MAX) || 15;
const rateBuckets = new Map();

function rateLimit(req, res, next) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQ) {
    return res.status(429).json({
      error: 'Has alcanzado el límite temporal de solicitudes. Intenta en un minuto.'
    });
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  next();
}

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
const FALLBACK_MODELS = (
  process.env.GEMINI_FALLBACK_MODELS || 'gemini-2.5-flash,gemini-pro-latest,gemini-2.0-flash'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

function normalizeModel(m) {
  return String(m || '').replace(/^models\//, '');
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Model request timed out')), ms))
  ]);
}

process.on('unhandledRejection', (reason, p) => {
  console.error('Unhandled Rejection at:', p, 'reason:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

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
    throw new Error('HTTP ' + res.status);
  }
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';
}

const PROXY_SECRET = process.env.GEMINI_PROXY_SECRET;

app.post('/api/gemini', rateLimit, async (req, res) => {
  if (PROXY_SECRET && req.headers['x-escala-key'] !== PROXY_SECRET) {
    return res.status(401).json({ error: 'No autorizado' });
  }
  const { prompt } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'El campo prompt es obligatorio.' });
  }
  if (prompt.length > 8000) {
    return res.status(413).json({ error: 'El prompt excede el tamaño máximo permitido.' });
  }

  try {
    if (prompt.trim() === '__LOCAL_TEST__') {
      const sample = { businessType: 'retail', mainChallenge: 'ventas' };
      return res.json({ text: JSON.stringify(sample), parsed: sample });
    }

    if (!API_KEY) {
      return res.status(503).json({ error: 'Servicio de IA no configurado en el servidor.' });
    }

    const tryModels = [normalizeModel(DEFAULT_MODEL)].concat(
      FALLBACK_MODELS.map(normalizeModel).filter((m) => m !== normalizeModel(DEFAULT_MODEL))
    );
    let usedModel = null;
    let text = null;
    let lastErr = null;

    for (const candidate of tryModels) {
      try {
        text = await withTimeout(callGemini(candidate, prompt), 25000);
        usedModel = candidate;
        break;
      } catch (genErr) {
        lastErr = genErr;
        console.warn('Model failed', candidate, genErr?.message || genErr);
      }
    }

    if (text === null && lastErr) {
      return res.status(502).json({ error: 'No se pudo generar respuesta de IA en este momento.' });
    }

    let parsed = null;
    try {
      const jsonMatch = (text || '').match(/\{[\s\S]*\}|\[[\s\S]*\]/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      }
    } catch {
      parsed = null;
    }

    res.json({ model: usedModel, text, parsed });
  } catch (err) {
    console.error('Gemini call error:', err);
    res.status(500).json({ error: 'Error interno al procesar la solicitud.' });
  }
});

const EMBEDDING_MODEL = process.env.GEMINI_EMBEDDING_MODEL || 'gemini-embedding-001';
const EMBEDDING_DIMS = 768;

app.post('/api/embed', rateLimit, async (req, res) => {
  if (PROXY_SECRET && req.headers['x-escala-key'] !== PROXY_SECRET) {
    return res.status(401).json({ error: 'No autorizado' });
  }
  const { text, taskType } = req.body || {};
  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'El campo text es obligatorio.' });
  }
  if (text.length > 8000) {
    return res.status(413).json({ error: 'El texto excede el tamaño máximo permitido.' });
  }
  if (!API_KEY) {
    return res.status(503).json({ error: 'Servicio de IA no configurado en el servidor.' });
  }

  try {
    const body = {
      content: { parts: [{ text: text.slice(0, 8000) }] },
      outputDimensionality: EMBEDDING_DIMS
    };
    if (taskType === 'RETRIEVAL_DOCUMENT' || taskType === 'RETRIEVAL_QUERY' || taskType === 'SEMANTIC_SIMILARITY') {
      body.taskType = taskType;
    }
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + EMBEDDING_MODEL + ':embedContent';
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
      body: JSON.stringify(body)
    });
    const data = await r.json();
    if (!r.ok) {
      return res.status(502).json({ error: 'Embedding failed: ' + JSON.stringify(data).slice(0, 300) });
    }
    const values = data?.embedding?.values;
    if (!Array.isArray(values) || values.length !== EMBEDDING_DIMS) {
      return res.status(502).json({ error: 'Unexpected embedding shape' });
    }
    res.json({ embedding: values, model: EMBEDDING_MODEL });
  } catch (err) {
    console.error('Embed error:', err);
    res.status(500).json({ error: 'Error interno al generar embedding.' });
  }
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', modelDefault: DEFAULT_MODEL, fallbackModels: FALLBACK_MODELS });
});

app.listen(PORT, () => {
  console.log('Gemini proxy running on http://localhost:' + PORT + '/api/gemini');
});
