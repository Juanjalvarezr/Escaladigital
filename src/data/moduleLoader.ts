import { SALES_MODULE, SalesModuleContent, SalesLesson } from './modules/sales.module';
import { FINANCE_MODULE } from './modules/finance.module';
import { MARKETING_MODULE } from './modules/marketing.module';
import { MANAGEMENT_MODULE } from './modules/management.module';
import { OPERATIONS_MODULE } from './modules/operations.module';
import { TALENT_MODULE } from './modules/talent.module';
import { TECHNOLOGY_MODULE } from './modules/technology.module';
import { CUSTOMER_MODULE } from './modules/customer.module';
import { SALES_2_MODULE } from './modules/sales-2.module';
import { SALES_3_MODULE } from './modules/sales-3.module';
import { FINANCE_2_MODULE } from './modules/finance-2.module';
import { FINANCE_3_MODULE } from './modules/finance-3.module';
import { MARKETING_2_MODULE } from './modules/marketing-2.module';
import { MARKETING_3_MODULE } from './modules/marketing-3.module';
import { MANAGEMENT_2_MODULE } from './modules/management-2.module';
import { MANAGEMENT_3_MODULE } from './modules/management-3.module';
import { OPERATIONS_2_MODULE } from './modules/operations-2.module';
import { OPERATIONS_3_MODULE } from './modules/operations-3.module';
import { TALENT_2_MODULE } from './modules/talent-2.module';
import { TALENT_3_MODULE } from './modules/talent-3.module';
import { TECHNOLOGY_2_MODULE } from './modules/technology-2.module';
import { TECHNOLOGY_3_MODULE } from './modules/technology-3.module';
import { CUSTOMER_2_MODULE } from './modules/customer-2.module';
import { CUSTOMER_3_MODULE } from './modules/customer-3.module';
import { AREA_CHECKPOINTS, MODULE_CHECKPOINTS } from './moduleCheckpoints';

export interface EnrichedLessonData {
  title: string;
  summary: string;
  whatIs: string;
  whyItMatters: string;
  keyPoints: string[];
  caseStudy?: {
    company: string;
    problem: string;
    solution: string;
    result: string;
  };
  actionItems: string[];
  resources: Array<{
    id?: string;
    title?: string;
    name?: string;
    type: string;
    description?: string;
    url?: string;
  }>;
  checkpoint: {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  };
}

// Registry por moduleId ('sales-1', 'finance-2', ...). Para soportar varios
// módulos por área, cada módulo se registra con su id completo.
const MODULE_REGISTRY: Record<string, SalesModuleContent> = {
  'sales-1': SALES_MODULE,
  'finance-1': FINANCE_MODULE,
  'marketing-1': MARKETING_MODULE,
  'management-1': MANAGEMENT_MODULE,
  'operations-1': OPERATIONS_MODULE,
  'talent-1': TALENT_MODULE,
  'technology-1': TECHNOLOGY_MODULE,
  'customer-1': CUSTOMER_MODULE,
  'sales-2': SALES_2_MODULE,
  'sales-3': SALES_3_MODULE,
  'finance-2': FINANCE_2_MODULE,
  'finance-3': FINANCE_3_MODULE,
  'marketing-2': MARKETING_2_MODULE,
  'marketing-3': MARKETING_3_MODULE,
  'management-2': MANAGEMENT_2_MODULE,
  'management-3': MANAGEMENT_3_MODULE,
  'operations-2': OPERATIONS_2_MODULE,
  'operations-3': OPERATIONS_3_MODULE,
  'talent-2': TALENT_2_MODULE,
  'talent-3': TALENT_3_MODULE,
  'technology-2': TECHNOLOGY_2_MODULE,
  'technology-3': TECHNOLOGY_3_MODULE,
  'customer-2': CUSTOMER_2_MODULE,
  'customer-3': CUSTOMER_3_MODULE,
};

// Módulo por defecto de cada área (el primero del catálogo).
const AREA_DEFAULT_MODULE: Record<string, string> = {
  sales: 'sales-1',
  finance: 'finance-1',
  marketing: 'marketing-1',
  management: 'management-1',
  operations: 'operations-1',
  talent: 'talent-1',
  technology: 'technology-1',
  customer: 'customer-1',
};

export function getModuleContent(areaId: string, moduleId?: string): SalesModuleContent {
  // 1) moduleId exacto ('finance-2') si está registrado
  if (moduleId && MODULE_REGISTRY[moduleId]) {
    return MODULE_REGISTRY[moduleId];
  }

  // 2) módulo por defecto del área
  const cleanArea = areaId?.toLowerCase().trim();
  const defaultId = cleanArea ? AREA_DEFAULT_MODULE[cleanArea] : undefined;
  if (defaultId && MODULE_REGISTRY[defaultId]) {
    return MODULE_REGISTRY[defaultId];
  }

  // 3) inferir área desde moduleId ('finance-2' → 'finance-1')
  if (moduleId) {
    const inferredArea = moduleId.split('-')[0].toLowerCase();
    const inferredId = AREA_DEFAULT_MODULE[inferredArea];
    if (inferredId && MODULE_REGISTRY[inferredId]) {
      return MODULE_REGISTRY[inferredId];
    }
  }

  return MODULE_REGISTRY['management-1'];
}

/** Conteo real del catálogo curricular embebido. */
export function getCurriculumStats(): { modules: number; lessons: number } {
  const ids = Object.keys(MODULE_REGISTRY);
  const lessons = ids.reduce((acc, id) => acc + (MODULE_REGISTRY[id]?.lessons?.length || 0), 0);
  return { modules: ids.length, lessons };
}

/** Posición del módulo dentro de su área (1-based) y total de módulos del área. */
export function getModulePosition(moduleId: string | undefined, areaId: string): { number: number; total: number } {
  const cleanArea = (areaId || moduleId?.split('-')[0] || 'management').toLowerCase();
  const areaModuleIds = Object.keys(MODULE_REGISTRY)
    .filter((id) => id.toLowerCase().startsWith(`${cleanArea}-`))
    .sort();
  const effectiveId = moduleId && MODULE_REGISTRY[moduleId] ? moduleId : AREA_DEFAULT_MODULE[cleanArea];
  const index = effectiveId ? areaModuleIds.indexOf(effectiveId) : -1;
  return { number: index >= 0 ? index + 1 : 1, total: Math.max(areaModuleIds.length, 1) };
}

export function getLessonData(
  areaId: string,
  moduleId: string,
  lessonId: string
): EnrichedLessonData {
  const moduleContent = getModuleContent(areaId, moduleId);
  const cleanArea = (areaId || moduleId?.split('-')[0] || 'management').toLowerCase();
  
  // Extraer número de lección
  const match = lessonId.match(/\d+/);
  const lessonNum = match ? parseInt(match[0], 10) : 1;

  // Buscar lección en el módulo
  const foundLesson: SalesLesson | undefined = moduleContent.lessons.find(
    (l) => l.number === lessonNum || l.id === lessonId || l.id === `lesson-${lessonNum}`
  ) || moduleContent.lessons[0];

  const contentText = foundLesson?.content || '';
  const lines = contentText.split('\n').map(l => l.trim()).filter(Boolean);

  const whatIs = lines.slice(0, 3).join(' ') ||
    `Domina los principios esenciales de ${moduleContent.title} para tu empresa.`;

  const whyItMatters = foundLesson?.keyPoints?.slice(0, 2).join(' ') ||
    `Implementar este método reduce costos, optimiza tiempos y protege los ingresos de tu negocio.`;

  // Checkpoint: específico del módulo > por área/lección > por área > genérico
  const areaCheckpoints = AREA_CHECKPOINTS[cleanArea] || AREA_CHECKPOINTS.management;
  const checkpoint = MODULE_CHECKPOINTS[moduleContent.moduleId]?.[lessonNum]
    || areaCheckpoints[lessonNum]
    || areaCheckpoints[1]
    || {
    question: `¿Cuál es el beneficio primordial de implementar ${foundLesson?.title || 'este proceso'}?`,
    options: [
      'Reducir fricción operativa y mejorar la predictibilidad de los resultados.',
      'Aumentar la burocracia sin beneficio medible.',
      'Trabajar más horas sin descanso.',
      'Ignorar las métricas del negocio.'
    ],
    correct: 0,
    explanation: 'La sistematización busca resultados consistentes y sostenibles con el menor esfuerzo operativo.'
  };

  return {
    title: foundLesson?.title || `Lección ${lessonNum}: ${moduleContent.title}`,
    summary: moduleContent.description || 'Optimiza tu gestión para escalar con solidez.',
    whatIs,
    whyItMatters,
    keyPoints: foundLesson?.keyPoints || [
      'Medir antes de decidir.',
      'Enfocarse en las 3 prioridades del mes.',
      'Documentar procesos para delegar con confianza.'
    ],
    caseStudy: foundLesson?.caseStudy,
    actionItems: foundLesson?.actionItems || [
      'Revisa tu métrica principal de esta semana.',
      'Alinea una acción concreta con tu equipo.',
      'Elimina un bloqueo operativo antes de que termine el día.'
    ],
    resources: (foundLesson?.resources || []).map((r) => ({
      id: r.id,
      title: r.title,
      name: r.title,
      type: r.type,
      description: r.description,
      url: r.downloadUrl
    })),
    checkpoint
  };
}

/**
 * Pistas por pilar para el checkpoint (mejora de comprensión).
 * Dar una pista NO revela la opción correcta: obliga a volver a pensar.
 */
const CHECKPOINT_HINTS: Record<string, string> = {
  sales: 'Piensa en qué necesita saber el cliente ANTES de escuchar un precio: problema, impacto y plazo de decisión.',
  finance: 'Separa lo que facturas de lo que realmente entra a tu banco. ¿La fecha de cobro cambia la decisión?',
  marketing: 'Un cliente que aún no conoce su problema no está listo para comprar. ¿En qué etapa del embudo está?',
  management: 'Si todo es prioridad, nada es prioridad. Piensa en cuántas metas puede monitorear una persona en una semana.',
  operations: 'Busca el paso donde se acumula el trabajo. Mejorar otro paso no acelera el sistema.',
  technology: 'La herramienta correcta es la que el equipo usa a diario y resuelve el cuello de botella actual.',
  talent: 'Un rol sin resultado medible no se puede evaluar. Piensa en números, no en adjetivos.',
  customer: 'Retener suele costar menos que adquirir. Piensa en el momento de mayor satisfacción del cliente.'
};

export const getCheckpointHint = (
  areaId: string,
  checkpoint: { question: string; options: string[]; correct: number; explanation: string }
): string => {
  const base = CHECKPOINT_HINTS[areaId] || CHECKPOINT_HINTS.management;
  const remaining = checkpoint.options.length > 2
    ? ' Descarta la opción que solo suena bien en teoría y vuelve a leer el enunciado.'
    : '';
  return `${base}${remaining}`;
};

