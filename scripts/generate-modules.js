/**
 * Generador de borradores de módulos (módulos 2 y 3 por área) vía Gemini proxy local.
 *
 * Uso:  node scripts/generate-modules.js [areaId] [--all]
 *   - Sin args: genera solo finance-2 (prueba).
 *   - `node scripts/generate-modules.js finance` → finance-2 y finance-3.
 *   - `node scripts/generate-modules.js --all` → los 16 módulos.
 *
 * Requiere el proxy local corriendo: cd server/gemini-proxy && node index.js
 * Los borradores se escriben en src/data/modules/drafts/ para REVISIÓN HUMANA.
 * Nada se publica solo: tras revisar, se mueve a modules/ y se registra en
 * moduleLoader.ts + MODULE_CATALOG.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DRAFT_DIR = path.join(ROOT, 'src', 'data', 'modules', 'drafts');
const PROXY_URL = process.env.GEMINI_PROXY_URL || 'http://localhost:3001/api/gemini';

function readEnvValue(file, key) {
  try {
    const text = fs.readFileSync(file, 'utf8');
    const m = text.match(new RegExp(`^${key}=(.*)$`, 'm'));
    return m ? m[1].trim() : null;
  } catch {
    return null;
  }
}

const PROXY_KEY =
  process.env.REACT_APP_GEMINI_PROXY_KEY ||
  readEnvValue(path.join(ROOT, '.env'), 'REACT_APP_GEMINI_PROXY_KEY');
const PROXY_SECRET =
  process.env.GEMINI_PROXY_SECRET ||
  readEnvValue(path.join(ROOT, 'server', 'gemini-proxy', '.env'), 'GEMINI_PROXY_SECRET');

if (!PROXY_KEY) {
  console.error('Falta REACT_APP_GEMINI_PROXY_KEY en .env');
  process.exit(1);
}

// ── Especificación de los 16 módulos ─────────────────────────────────────────
const AREAS = {
  sales: 'Ventas', finance: 'Finanzas', marketing: 'Marketing',
  management: 'Gerencia', operations: 'Operaciones', talent: 'Talento Humano',
  technology: 'Tecnología', customer: 'Atención al Cliente'
};

const SPECS = [
  { area: 'finance', num: 2, slug: 'finance-2', title: 'Presupuestos y Control de Costos', focus: 'Crear y ejecutar un presupuesto real, identificar fugas de dinero y reducir costos sin sacrificar calidad', next: 'finance-3' },
  { area: 'finance', num: 3, slug: 'finance-3', title: 'Análisis Financiero para Decisiones', focus: 'Leer estados financieros, calcular márgenes por producto/cliente y tomar decisiones con datos', next: 'finance-1' },
  { area: 'sales', num: 2, slug: 'sales-2', title: 'Negociación y Cierre de Ventas', focus: 'Técnicas de negociación consultiva, manejo de objeciones y cierres que no presionan', next: 'sales-3' },
  { area: 'sales', num: 3, slug: 'sales-3', title: 'Fidelización y Crecimiento de Cartera', focus: 'Convertir compradores únicos en clientes recurrentes: post-venta, upsell y referidos', next: 'sales-1' },
  { area: 'marketing', num: 2, slug: 'marketing-2', title: 'Embudo de Conversión y Copywriting', focus: 'Diseñar un embudo simple awareness→consideración→compra y escribir mensajes que convierten', next: 'marketing-3' },
  { area: 'marketing', num: 3, slug: 'marketing-3', title: 'Marketing con Datos: Medir y Optimizar', focus: 'Métricas esenciales (CTR, CAC, LTV, ROAS), lectura de resultados y decisiones basadas en datos', next: 'marketing-1' },
  { area: 'management', num: 2, slug: 'management-2', title: 'Liderazgo de Equipos de Alto Rendimiento', focus: 'Delegar bien, dar feedback efectivo, reuniones que sirven y construir confianza en el equipo', next: 'management-3' },
  { area: 'management', num: 3, slug: 'management-3', title: 'Cultura Organizacional y Gestión del Cambio', focus: 'Definir valores que se viven, comunicar el cambio y mantener al equipo alineado al crecer', next: 'management-1' },
  { area: 'operations', num: 2, slug: 'operations-2', title: 'Estandarización de Procesos', focus: 'Documentar procesos clave (SOPs), eliminar cuellos de botella y que el negocio funcione sin el dueño', next: 'operations-3' },
  { area: 'operations', num: 3, slug: 'operations-3', title: 'Mejora Continua Lean', focus: 'Ciclo PDCA, eliminar desperdicios, indicadores operativos simples y cultura de mejora incremental', next: 'operations-1' },
  { area: 'talent', num: 2, slug: 'talent-2', title: 'Reclutamiento y Selección Efectiva', focus: 'Definir el perfil correcto, entrevista por competencias y onboarding que retiene', next: 'talent-3' },
  { area: 'talent', num: 3, slug: 'talent-3', title: 'Cultura, Bienestar y Retención', focus: 'Clima laboral, comunicación interna, compensación justa y señales de alerta de rotación', next: 'talent-1' },
  { area: 'technology', num: 2, slug: 'technology-2', title: 'Automatización y Datos para Dueños', focus: 'Qué automatizar primero, herramientas sin código, dashboards simples y reportes automáticos', next: 'technology-3' },
  { area: 'technology', num: 3, slug: 'technology-3', title: 'Ciberseguridad y Escalabilidad Tech', focus: 'Protección básica de cuentas/datos, backups, accesos y cuándo buscar ayuda técnica profesional', next: 'technology-1' },
  { area: 'customer', num: 2, slug: 'customer-2', title: 'Experiencia del Cliente y Servicio Excepcional', focus: 'Mapear el journey del cliente, momentos de verdad y servicio que genera recomendación', next: 'customer-3' },
  { area: 'customer', num: 3, slug: 'customer-3', title: 'Fidelización, NPS y Recuperación de Clientes', focus: 'Programas de fidelidad, medir satisfacción (NPS), recuperar clientes perdidos', next: 'customer-1' }
];

const LESSON_TOPICS = {
  finance: [
    'Por qué los presupuestos fallan y cómo hacer uno que sí se use',
    'Costos fijos vs variables: dónde está fugando tu dinero',
    'El presupuesto de 13 semanas para PyMEs',
    'Reducir costos sin dañar la operación',
    'Revisiones financieras semanales de 30 minutos'
  ],
  sales: [
    'La negociación consultiva: ganar sin presionar',
    'Las 5 objeciones más comunes y cómo responderlas',
    'Cierre con opciones: técnica que sube conversión',
    'Follow-up que no molesta pero vende',
    'El pipeline de ventas simple que todo dueño necesita'
  ],
  marketing: [
    'El embudo de 3 pasos que convierte sin gastar más',
    'Copywriting: mensajes que hacen actuar',
    'Un lead magnet que atrae clientes calificados',
    'Email marketing para PyMEs: la guía mínima',
    'Test A/B básico: qué medir y qué ignorar'
  ],
  management: [
    'Delegar sin perder el control (ni la cabeza)',
    'Feedback que la gente sí recibe bien',
    'La reunión semanal de 30 minutos que reemplaza 10',
    'Contratar tu primer empleado sin equivocarte',
    'Liderazgo cuando el equipo crece rápido'
  ],
  operations: [
    'El SOP: documentar tu proceso estrella en 1 página',
    'Cuellos de botella: encontrarlos y abrirlos',
    'Checklists que eliminan errores costosos',
    'Capacidad: saber cuándo ya no das abasto',
    'El proceso que se documenta solo con una plantilla'
  ],
  talent: [
    'El perfil de cargo que atrae a la persona correcta',
    'Entrevista por competencias en 45 minutos',
    'Los primeros 90 días: onboarding que retiene',
    'Señales de que alguien va a renunciar (y qué hacer)',
    'Compensación justa sin quebrar el presupuesto'
  ],
  technology: [
    'Las 5 automatizaciones que todo negocio necesita primero',
    'Herramientas no-code que un dueño puede usar hoy',
    'Tu primer dashboard: métricas que caben en una pantalla',
    'Backups y recuperación: no perder el negocio por un clic',
    'Contraseñas y accesos: lo mínimo indispensable'
  ],
  customer: [
    'Mapear el journey del cliente en una hoja',
    'Los 3 momentos de verdad que definen tu reputación',
    'Recuperar un cliente molesto en 24 horas',
    'NPS explicado: medir y usar la recomendación',
    'Programa de fidelidad que no regala margen'
  ]
};

const MODULE_TITLES = {
  finance: ['Presupuesto Real', 'Control de Costos', 'Decisiones con Datos Financieros'],
  sales: ['Cierre y Negociación', 'Cartera y Referidos', 'Pipeline de Ventas'],
  marketing: ['Embudo y Mensajes', 'Métricas y Optimización', 'Contenido que Convierte'],
  management: ['Equipos que Rinden', 'Cultura del Crecimiento', 'Decisiones como Líder'],
  operations: ['Procesos Sin Caos', 'Mejora Continua Práctica', 'Capacidad Operativa'],
  talent: ['Contratar Bien', 'Retener Talento', 'Clima que Produce'],
  technology: ['Automatización Inteligente', 'Datos Simples', 'Seguridad Básica'],
  customer: ['Experiencia que Vende', 'Fidelización Real', 'Servicio que Recomiendan']
};

function buildPrompt(spec) {
  const topics = LESSON_TOPICS[spec.area].slice(spec.num === 2 ? 0 : 3, spec.num === 2 ? 5 : 8);
  const areaName = AREAS[spec.area];
  const moduleTitle = MODULE_TITLES[spec.area][spec.num - 2];

  return `Eres un diseñador instruccional de élite para una plataforma de educación de negocios para emprendedores latinoamericanos (PyMEs de 1-20 personas, sin formación universitaria en negocios).

Genera UN módulo de curso completo de nivel ${spec.num === 2 ? 'intermedio' : 'avanzado'} para el área "${areaName}", módulo "${spec.slug}" titulado internamente "${moduleTitle}".

ENFOQUE DEL MÓDULO: ${spec.focus}.

Las 5 lecciones deben cubrir estos temas en este orden:
${topics.map((t, i) => `${i + 1}. ${t}`).join('\n')}

Devuelve UN ÚNICO objeto JSON válido (sin markdown, sin texto extra) con EXACTAMENTE esta estructura:

{
  "moduleId": "${spec.slug}",
  "title": "Título atractivo orientado a resultado (máx 90 chars)",
  "description": "Descripción del módulo en 1-2 frases (máx 200 chars)",
  "objective": "Objetivo medible en una frase (ej: 'Reducir tus costos operativos 15% en 60 días')",
  "duration": "3 horas",
  "difficulty": "${spec.num === 2 ? 'intermediate' : 'advanced'}",
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "title": "Título de la lección",
      "duration": 25,
      "keyPoints": ["punto 1", "punto 2", "punto 3", "punto 4"],
      "content": "Texto de la lección (400-600 palabras) en español, tono directo y práctico, con ejemplos de negocios reales pequeños. Usa saltos de línea simples.",
      "caseStudy": { "company": "Nombre realista de empresa pyme", "problem": "...", "solution": "...", "result": "..." },
      "actionItems": ["acción concreta 1", "acción concreta 2", "acción concreta 3", "acción concreta 4"],
      "resources": [
        { "id": "res-1-1", "title": "Nombre recurso", "type": "template", "description": "Breve descripción" },
        { "id": "res-1-2", "title": "...", "type": "guide", "description": "..." },
        { "id": "res-1-3", "title": "...", "type": "tool", "description": "..." }
      ]
    }
  ],
  "tools": [
    { "id": "tool-1", "title": "Nombre herramienta real", "type": "tool", "description": "Para qué sirve" }
  ],
  "templates": [
    { "id": "tpl-1", "title": "Nombre plantilla", "type": "template", "description": "Qué contiene" }
  ],
  "successMetrics": ["métrica 1 medible", "métrica 2", "métrica 3"],
  "nextModule": "${spec.next}"
}

REGLAS ESTRICTAS:
- lessons: exactamente 5 objetos, ids "lesson-1" a "lesson-5", numbers 1-5, durations entre 20-35.
- resources type solo puede ser: template | tool | checklist | guide | video | worksheet.
- tools/templates: 3-5 items cada uno, ids únicos (tool-1..., tpl-1...).
- keyPoints: exactamente 4 strings por lección.
- actionItems: exactamente 4 strings accionables por lección.
- content: texto plano con \\n para saltos de línea, SIN comillas dobles internas que rompan el JSON (usa 'simple' si hace falta).
- Todo en español neutro latinoamericano, tono cercano y directo, cero jerga corporativa.
- Números y ejemplos realistas para PyMEs (ej: presupuestos de $500-$50.000 USD/mes).`;
}

function validateModule(obj, spec) {
  const errors = [];
  if (!obj || typeof obj !== 'object') return ['no es objeto'];
  if (obj.moduleId !== spec.slug) errors.push(`moduleId=${obj.moduleId}`);
  if (!Array.isArray(obj.lessons) || obj.lessons.length !== 5) errors.push(`lessons=${obj.lessons?.length}`);
  else {
    obj.lessons.forEach((l, i) => {
      if (!l?.title || !l?.content || !Array.isArray(l.keyPoints) || l.keyPoints.length !== 4) errors.push(`lesson${i + 1} incompleta`);
      if (!Array.isArray(l.actionItems) || l.actionItems.length < 3) errors.push(`lesson${i + 1} sin actionItems`);
    });
  }
  if (!obj.tools?.length) errors.push('sin tools');
  if (!obj.templates?.length) errors.push('sin templates');
  if (!Array.isArray(obj.successMetrics) || obj.successMetrics.length < 2) errors.push('sin successMetrics');
  return errors;
}

async function callProxy(prompt, attempt = 1) {
  const res = await fetch(PROXY_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-escala-key': PROXY_KEY
    },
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

function toTsFile(spec, obj) {
  const varName = spec.slug.replace(/-/g, '_').toUpperCase() + '_MODULE';
  return `/**
 * ${AREAS[spec.area].toUpperCase()} — ${spec.slug.toUpperCase()} (BORRADOR GENERADO CON IA — REVISAR ANTES DE PUBLICAR)
 * Enfoque: ${spec.focus}
 */

import { SalesModuleContent } from '../sales.module';

export const ${varName}: SalesModuleContent = ${JSON.stringify(obj, null, 2)} as unknown as SalesModuleContent;

export default ${varName};
`;
}

async function generateModule(spec) {
  const outFile = path.join(DRAFT_DIR, `${spec.slug}.module.draft.ts`);
  const rawFile = path.join(DRAFT_DIR, `${spec.slug}.raw.json`);

  for (let attempt = 1; attempt <= 2; attempt++) {
    console.log(`\n[${spec.slug}] intento ${attempt}…`);
    try {
      const obj = await callProxy(buildPrompt(spec));
      fs.writeFileSync(rawFile, JSON.stringify(obj, null, 2), 'utf8');
      const errors = validateModule(obj, spec);
      if (errors.length === 0) {
        fs.writeFileSync(outFile, toTsFile(spec, obj), 'utf8');
        console.log(`[${spec.slug}] ✓ borrador escrito: ${path.relative(ROOT, outFile)}`);
        return true;
      }
      console.warn(`[${spec.slug}] validación falló: ${errors.join(', ')}`);
    } catch (e) {
      console.error(`[${spec.slug}] error: ${e.message}`);
    }
  }
  console.error(`[${spec.slug}] ✗ no se pudo generar un borrador válido`);
  return false;
}

(async () => {
  if (!PROXY_SECRET) console.warn('Aviso: GEMINI_PROXY_SECRET no encontrado — si el proxy lo exige, las llamadas darán 401.');
  fs.mkdirSync(DRAFT_DIR, { recursive: true });

  const args = process.argv.slice(2);
  let selected;
  if (args.includes('--all')) {
    selected = SPECS;
  } else if (args[0]) {
    selected = SPECS.filter(s => s.area === args[0]);
    if (!selected.length) { console.error(`Área desconocida: ${args[0]}`); process.exit(1); }
  } else {
    selected = [SPECS[0]];
  }

  console.log(`Generando ${selected.length} módulo(s) → drafts en src/data/modules/drafts/`);
  let ok = 0;
  for (const spec of selected) {
    if (await generateModule(spec)) ok++;
    await new Promise(r => setTimeout(r, 3000)); // respiro entre llamadas
  }
  console.log(`\nListo: ${ok}/${selected.length} borradores generados. Revísalos y luego registra en moduleLoader + MODULE_CATALOG.`);
})();
