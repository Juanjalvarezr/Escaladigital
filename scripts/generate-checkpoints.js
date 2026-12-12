/**
 * Genera checkpoints por módulo (lección 1-5) para los módulos -2/-3
 * vía Gemini proxy local. Salida: src/data/moduleCheckpoints.ts
 *
 * Uso: node scripts/generate-checkpoints.js [slug ...]   (sin args = los 16)
 * Requiere: cd server/gemini-proxy && node index.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PROXY_URL = process.env.GEMINI_PROXY_URL || 'http://localhost:3001/api/gemini';
const PROXY_KEY = (() => {
  const envPath = path.join(ROOT, 'server', 'gemini-proxy', '.env');
  if (!fs.existsSync(envPath)) return '';
  const m = fs.readFileSync(envPath, 'utf8').match(/^GEMINI_PROXY_SECRET=(.+)$/m);
  return m ? m[1].trim() : '';
})();

const NEW_MODULES = [
  'customer-2', 'customer-3', 'finance-2', 'finance-3',
  'management-2', 'management-3', 'marketing-2', 'marketing-3',
  'operations-2', 'operations-3', 'sales-2', 'sales-3',
  'talent-2', 'talent-3', 'technology-2', 'technology-3'
];

const CHECKPOINT_SHAPE = `{
  "question": "pregunta de comprensión aplicada al contenido real de la lección",
  "options": ["opción plausible", "opción correcta", "opción tentadora pero incorrecta", "opción claramente mala"],
  "correct": 1,
  "explanation": "explicación breve de por qué la correcta lo es"
}`;

function buildPrompt(moduleId, lessons) {
  const lessonList = lessons.map((l, i) =>
    `Lección ${i + 1}: ${l.title}\nResumen: ${(l.content || '').slice(0, 600)}`
  ).join('\n\n');

  return `Eres un diseñador instruccional experto en PyMEs latinoamericanas. Genera UN checkpoint de comprensión por cada lección del módulo "${moduleId}".

Reglas estrictas:
- La pregunta debe evaluar comprensión APLICADA del contenido de ESA lección específica (no genérica).
- 4 opciones, exactamente 1 correcta. Mezcla la posición de la correcta (no siempre índice 1).
- Lenguaje claro, español neutro, orientado a dueños de PyME (no corporativo).
- Evita trivialidades; la pregunta debe requerir entender el concepto, no solo recordar una palabra.

Devuelve SOLO un JSON válido con esta forma exacta (sin markdown, sin explicaciones):
{
  "${moduleId}": {
    "1": ${CHECKPOINT_SHAPE},
    "2": ${CHECKPOINT_SHAPE},
    "3": ${CHECKPOINT_SHAPE},
    "4": ${CHECKPOINT_SHAPE},
    "5": ${CHECKPOINT_SHAPE}
  }
}

Lecciones del módulo:
${lessonList}`;
}

async function callProxy(prompt, attempt = 1) {
  const res = await fetch(PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-escala-key': PROXY_KEY },
    body: JSON.stringify({ prompt })
  });
  if (!res.ok) throw new Error(`proxy ${res.status}: ${await res.text()}`);
  const data = await res.json();
  let obj = data.parsed;
  if (!obj && data.text) {
    const m = data.text.match(/\{[\s\S]*\}/);
    if (m) { try { obj = JSON.parse(m[0]); } catch { obj = null; } }
  }
  return obj;
}

// Extrae title/content/keyPoints de cada lección parseando el .ts como texto
function extractLessons(tsPath, moduleId) {
  const src = fs.readFileSync(tsPath, 'utf8');
  const lessons = [];
  // cada lección empieza con "id": "lesson-N"
  const blocks = src.split(/\{\s*"id":\s*"lesson-/);
  for (let i = 1; i <= 5 && i < blocks.length; i++) {
    const b = blocks[i];
    const title = (b.match(/"title":\s*"([^"]+)"/) || [])[1] || `Lección ${i}`;
    const content = (b.match(/"content":\s*"((?:[^"\\]|\\.)*)"/) || [])[1] || '';
    lessons.push({ title, content: content.slice(0, 1200) });
  }
  return lessons;
}

function validateCheckpoints(obj, moduleId) {
  const mod = obj?.[moduleId];
  if (!mod) return ['falta clave del módulo'];
  const errors = [];
  for (let n = 1; n <= 5; n++) {
    const cp = mod[String(n)];
    if (!cp) { errors.push(`falta lección ${n}`); continue; }
    if (!cp.question || typeof cp.question !== 'string') errors.push(`L${n}: sin question`);
    if (!Array.isArray(cp.options) || cp.options.length !== 4) errors.push(`L${n}: options != 4`);
    if (typeof cp.correct !== 'number' || cp.correct < 0 || cp.correct > 3) errors.push(`L${n}: correct inválido`);
    if (!cp.explanation) errors.push(`L${n}: sin explanation`);
  }
  return errors;
}

async function generateFor(slug) {
  const tsPath = path.join(ROOT, 'src', 'data', 'modules', `${slug}.module.ts`);
  if (!fs.existsSync(tsPath)) { console.error(`[${slug}] no existe ${tsPath}`); return null; }
  const lessons = extractLessons(tsPath, slug);
  if (lessons.length < 5) { console.error(`[${slug}] solo ${lessons.length} lecciones extraídas`); return null; }

  for (let attempt = 1; attempt <= 2; attempt++) {
    console.log(`[${slug}] intento ${attempt}…`);
    try {
      const obj = await callProxy(buildPrompt(slug, lessons));
      const errors = validateCheckpoints(obj, slug);
      if (errors.length === 0) {
        console.log(`[${slug}] ✓ checkpoints OK`);
        return obj[slug];
      }
      console.warn(`[${slug}] validación: ${errors.join(', ')}`);
    } catch (e) {
      console.error(`[${slug}] error: ${e.message}`);
    }
  }
  return null;
}

(async () => {
  if (!PROXY_KEY) { console.error('GEMINI_PROXY_SECRET no encontrado en server/gemini-proxy/.env'); process.exit(1); }
  const args = process.argv.slice(2);
  const targets = args.length ? args : NEW_MODULES;

  const all = {};
  for (const slug of targets) {
    const res = await generateFor(slug);
    if (res) all[slug] = res;
  }

  const done = Object.keys(all);
  if (!done.length) { console.error('No se generó ningún checkpoint.'); process.exit(1); }

  const entries = done.map(slug =>
    `  '${slug}': {\n` +
    [1, 2, 3, 4, 5].map(n => {
      const cp = all[slug][String(n)];
      return `    ${n}: {\n      question: ${JSON.stringify(cp.question)},\n      options: ${JSON.stringify(cp.options)},\n      correct: ${cp.correct},\n      explanation: ${JSON.stringify(cp.explanation)}\n    }`;
    }).join(',\n') +
    `\n  }`
  ).join(',\n');

  const out = `/**
 * AUTO-GENERADO por scripts/generate-checkpoints.js — checkpoints por módulo.
 * Se consultan ANTES que AREA_CHECKPOINTS en moduleLoader.getLessonData.
 * Regenerar: node scripts/generate-checkpoints.js
 */

export interface LessonCheckpoint {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const MODULE_CHECKPOINTS: Record<string, Record<number, LessonCheckpoint>> = {
${entries}
};
`;

  const outPath = path.join(ROOT, 'src', 'data', 'moduleCheckpoints.ts');
  fs.writeFileSync(outPath, out, 'utf8');
  console.log(`\nListo: ${done.length}/${targets.length} módulos → ${path.relative(ROOT, outPath)}`);
})();
