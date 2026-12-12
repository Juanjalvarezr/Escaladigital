/**
 * Enriquece las lecciones más flojas de los módulos -2/-3:
 * reescribe `content` de cada lección a ~1800-2400 chars vía Gemini proxy.
 * Conserva title/keyPoints/caseStudy/actionItems/resources intactos.
 *
 * Uso: node scripts/enrich-lessons.js [slug ...]  (sin args = lista por defecto)
 * Requiere: cd server/gemini-proxy && node index.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const MODULES_DIR = path.join(ROOT, 'src', 'data', 'modules');
const PROXY_URL = process.env.GEMINI_PROXY_URL || 'http://localhost:3001/api/gemini';
const PROXY_KEY = (() => {
  const envPath = path.join(ROOT, 'server', 'gemini-proxy', '.env');
  if (!fs.existsSync(envPath)) return '';
  const m = fs.readFileSync(envPath, 'utf8').match(/^GEMINI_PROXY_SECRET=(.+)$/m);
  return m ? m[1].trim() : '';
})();

// Módulos con avg < ~950 chars/lección
const TARGETS = [
  'customer-2', 'finance-3', 'sales-2',
  'management-2', 'management-3', 'operations-3'
];

function extractLessons(src) {
  // Devuelve [{num, title, content}] parseando el JSON embebido del módulo.
  // El archivo es `export const X = {...} as unknown as SalesModuleContent;`
  const start = src.indexOf('= {');
  const end = src.lastIndexOf('} as unknown as SalesModuleContent');
  if (start < 0 || end < 0) throw new Error('no se encontró el objeto del módulo');
  const json = src.slice(start + 2, end + 1);
  const obj = JSON.parse(json);
  return { obj, jsonStart: start + 2, jsonEnd: end + 1 };
}

async function callProxy(prompt) {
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

function buildPrompt(moduleTitle, lessons) {
  const list = lessons.map((l, i) =>
    `--- Lección ${i + 1}: ${l.title} ---\n${l.content}`
  ).join('\n\n');

  return `Eres un escritor experto en educación para dueños de PyMEs latinoamericanas. El siguiente módulo "${moduleTitle}" tiene lecciones demasiado breves. Reescribe el campo "content" de CADA lección para que tenga entre 1800 y 2400 caracteres.

Reglas:
- Mantén el mismo enfoque y ejemplos del contenido original, pero profundiza: agrega datos concretos, un segundo ejemplo breve o una situación real de PyME.
- Estructura sugerida: concepto clave → por qué importa en la práctica → ejemplo real con nombre de empresa genérico → cierre motivador con la idea central.
- Español neutro, tono cercano pero profesional. Sin markdown, sin viñetas con guiones al inicio de línea (párrafos separados por \\n\\n).
- NO cambies el título ni inventes datos falsos muy específicos (montos redondos OK: "10.000", "30%").
- Mantén consistencia entre lecciones (misma persona/empresa ejemplo si el original la usa).

Devuelve SOLO un JSON válido: { "lessons": [ { "n": 1, "content": "..." }, { "n": 2, "content": "..." }, ... ] } con una entrada por cada lección, en orden.

Lecciones actuales:\n${list}`;
}

function patchContents(fileSrc, newContents) {
  // Reemplaza el "content": "..." de cada bloque lesson-N en orden.
  let out = fileSrc;
  const lessonRe = /("id":\s*"lesson-(\d+)"[\s\S]*?"content":\s*)"((?:[^"\\]|\\.)*)"/g;
  let idx = 0;
  out = out.replace(lessonRe, (match, prefix, num) => {
    const lessonIdx = parseInt(num, 10) - 1;
    const nc = newContents[lessonIdx];
    if (nc == null) return match;
    idx++;
    return prefix + JSON.stringify(nc);
  });
  if (idx !== newContents.filter(Boolean).length) {
    throw new Error(`parche aplicado a ${idx} lecciones, esperado ${newContents.length}`);
  }
  return out;
}

async function enrich(slug) {
  const file = path.join(MODULES_DIR, `${slug}.module.ts`);
  if (!fs.existsSync(file)) { console.error(`[${slug}] no existe`); return false; }
  const src = fs.readFileSync(file, 'utf8');
  const { obj } = extractLessons(src);
  const lessons = obj.lessons || [];
  if (!lessons.length) { console.error(`[${slug}] sin lecciones`); return false; }

  console.log(`\n[${slug}] "${obj.title}" — ${lessons.length} lecciones`);
  const avgBefore = Math.round(lessons.reduce((a, l) => a + (l.content || '').length, 0) / lessons.length);
  console.log(`  contenido actual avg: ${avgBefore} chars`);

  for (let attempt = 1; attempt <= 2; attempt++) {
    console.log(`  intento ${attempt}…`);
    try {
      const res = await callProxy(buildPrompt(obj.title, lessons));
      const arr = res?.lessons;
      if (!Array.isArray(arr) || arr.length !== lessons.length) {
        console.warn(`  respuesta inválida (${arr?.length} lecciones)`);
        continue;
      }
      const newContents = arr.map(e => e.content);
      if (newContents.some(c => typeof c !== 'string' || c.length < 1000)) {
        console.warn('  contenido generado muy corto, reintento');
        continue;
      }
      const patched = patchContents(src, newContents);
      fs.writeFileSync(file, patched, 'utf8');
      const avgAfter = Math.round(newContents.reduce((a, c) => a + c.length, 0) / newContents.length);
      console.log(`  ✓ enriquecido → avg ${avgAfter} chars`);
      return true;
    } catch (e) {
      console.error(`  error: ${e.message}`);
    }
  }
  console.error(`  ✗ no se pudo enriquecer ${slug}`);
  return false;
}

(async () => {
  if (!PROXY_KEY) { console.error('GEMINI_PROXY_SECRET no encontrado'); process.exit(1); }
  const args = process.argv.slice(2);
  const targets = args.length ? args : TARGETS;
  let ok = 0;
  for (const slug of targets) if (await enrich(slug)) ok++;
  console.log(`\nListo: ${ok}/${targets.length} módulos enriquecidos`);
})();
