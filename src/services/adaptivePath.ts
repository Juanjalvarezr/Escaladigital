import { BUSINESS_AREAS, MODULE_CATALOG, type AreaId } from '../types';
import { isModuleAvailable } from '../types';
import { FORMAT_META, type ContentFormat } from '../types/contentFormat';
import type { DiagnosticResult } from './gemini';

/**
 * Motor de Ruta Adaptativa.
 *
 * Convierte diagnóstico + perfil de empresa + progreso real en una secuencia
 * ordenada de "misiones" (curso → taller → simulador por pilar), cada una con
 * su razón de ser para ESTE negocio. Es una función pura: la página la
 * recalcula con datos frescos en cada visita.
 */

export interface PathStep {
  id: string;
  areaId: AreaId;
  areaName: string;
  areaColor: string;
  format: ContentFormat;
  title: string;
  description: string;
  /** Por qué esta misión importa para este negocio en concreto. */
  reason: string;
  moduleId?: string;
  /** Destino al pulsar el CTA. */
  path: string;
  status: 'done' | 'current' | 'upcoming';
  ctaLabel: string;
  /** Paso especial: abre la Masterclass IA en lugar de navegar a una ruta. */
  masterclass?: boolean;
}

export interface AdaptivePathInput {
  diagnostic?: DiagnosticResult | null;
  businessName?: string;
  sector?: string;
  mainChallenge?: string;
  /** Progreso por módulo: moduleId → items completados / totales. */
  moduleProgress?: Record<string, { done: number; total: number }>;
  /** Items de laboratorio por área: areaId → items completados ('taller'|'simulador'). */
  labItems?: Record<string, string[]>;
  /** Máximo de pasos en la ruta visible. */
  limit?: number;
  /** Si es invitado, los cursos enlazan a la lección gratuita. */
  isGuest?: boolean;
  /** Idioma de los textos generados de la ruta. */
  lang?: 'es' | 'en';
}

const SIMULATOR_BY_AREA: Record<string, string> = {
  finance: 'finance-margin',
  sales: 'sales-objection',
  marketing: 'marketing-roi'
};

const coursePath = (areaId: string, moduleId: string, isGuest?: boolean) =>
  isGuest
    ? `/area/${areaId}/module/${moduleId}/lesson/lesson-1`
    : `/area/${areaId}/module/${moduleId}`;

const tallerPath = (areaId: string) => `/laboratorio/taller/${areaId}`;
const simuladorPath = (areaId: string) => `/laboratorio/simulador/${SIMULATOR_BY_AREA[areaId] || 'margin'}`;

/** Área de un moduleId tipo 'sales-1' → 'sales'. */
const areaOfModule = (moduleId?: string): AreaId | undefined => {
  const candidate = (moduleId || '').split('-')[0] as AreaId;
  return BUSINESS_AREAS.some((a) => a.id === candidate) ? candidate : undefined;
};

interface RawStep {
  areaId: AreaId;
  format: ContentFormat;
  title: string;
  description: string;
  reason: string;
  moduleId?: string;
  done: boolean;
  path: string;
  ctaLabel: string;
  masterclass?: boolean;
}

export const buildAdaptivePath = (input: AdaptivePathInput): PathStep[] => {
  const {
    diagnostic,
    businessName,
    mainChallenge,
    moduleProgress = {},
    labItems = {},
    limit = 30,
    isGuest,
    lang = 'es'
  } = input;
  const en = lang === 'en';

  const businessLabel = businessName || 'tu empresa';
  const challengeLabel = mainChallenge || diagnostic?.mainChallenge || 'hacerla escalar';

  // 1. Orden de áreas: el roadmap del diagnóstico manda; sin diagnóstico, orden canónico.
  const roadmapAreas: AreaId[] = [];
  (diagnostic?.scalabilityRoadmap || []).forEach((phase) => {
    const areaId = areaOfModule(phase.moduleId) || areaOfModule(phase.phase);
    if (areaId && !roadmapAreas.includes(areaId)) roadmapAreas.push(areaId);
  });
  (diagnostic?.recommendedModules || []).forEach((mod) => {
    const areaId = areaOfModule(mod);
    if (areaId && !roadmapAreas.includes(areaId)) roadmapAreas.push(areaId);
  });
  BUSINESS_AREAS.forEach((a) => {
    if (!roadmapAreas.includes(a.id)) roadmapAreas.push(a.id);
  });

  // 1b. Auto-reorden: los pilares ya dominados (curso + taller + simulador)
  //     bajan al final para que la ruta siempre empuje hacia lo pendiente.
  const isAreaDominated = (areaId: AreaId): boolean => {
    const modules = (MODULE_CATALOG[areaId] || []).filter((m) => isModuleAvailable(m.id));
    const courseDone = modules.every((m) => {
      const p = moduleProgress[m.id];
      return Boolean(p && p.total > 0 && p.done >= p.total);
    });
    return courseDone && (labItems[areaId] || []).length >= 2;
  };
  const pendingAreas = roadmapAreas.filter((a) => !isAreaDominated(a));
  const dominatedAreas = roadmapAreas.filter(isAreaDominated);
  const orderedAreas = [...pendingAreas, ...dominatedAreas];

  // 2. Fases del roadmap por área para redactar el "por qué".
  const phaseByArea = new Map<AreaId, { phase: string; description: string }>();
  (diagnostic?.scalabilityRoadmap || []).forEach((p) => {
    const areaId = areaOfModule(p.moduleId);
    if (areaId && !phaseByArea.has(areaId)) {
      phaseByArea.set(areaId, { phase: p.phase, description: p.description });
    }
  });

  const raw: RawStep[] = [];

  orderedAreas.forEach((areaId) => {
    const area = BUSINESS_AREAS.find((a) => a.id === areaId)!;
    const phase = phaseByArea.get(areaId);

    // Pilares dominados: en lugar de repetir curso/taller/simulador,
    // la ruta ofrece el siguiente nivel — una Masterclass IA avanzada.
    if (isAreaDominated(areaId)) {
      raw.push({
        areaId,
        format: 'curso',
        masterclass: true,
        title: en ? `Advanced masterclass: ${area.name}` : `Masterclass avanzada de ${area.name}`,
        description: en
          ? 'Generate an expert AI lesson tailored to your business to push this pillar to mastery.'
          : 'Genera una lección experta con IA adaptada a tu empresa para llevar este pilar a dominio experto.',
        reason: en
          ? `You already master the basics of ${area.name} — now go deeper with an AI expert.`
          : `Ya dominas los fundamentos de ${area.name} — ahora profundiza con un experto IA.`,
        done: false,
        path: `/area/${areaId}`,
        ctaLabel: en ? 'Generate AI masterclass' : 'Generar Masterclass IA'
      });
      return;
    }

    const reasonBase = phase
      ? en
        ? `Phase of your AI path: "${phase.phase}" — key to ${challengeLabel.toLowerCase()}.`
        : `Fase de tu ruta IA: "${phase.phase}" — clave para ${challengeLabel.toLowerCase()}.`
      : en
        ? `Strategic pillar for ${businessLabel}: tackles ${challengeLabel.toLowerCase()}.`
        : `Pilar estratégico para ${businessLabel}: ataca ${challengeLabel.toLowerCase()}.`;

    // CURSO: primer módulo disponible del área
    const module = (MODULE_CATALOG[areaId] || []).find((m) => isModuleAvailable(m.id));
    if (module) {
      const prog = moduleProgress[module.id];
      const done = Boolean(prog && prog.total > 0 && prog.done >= prog.total);
      raw.push({
        areaId,
        format: 'curso',
        title: module.name,
        description: module.description,
        reason: phase ? `${reasonBase} ${phase.description.split('\n')[0]}` : reasonBase,
        moduleId: module.id,
        done,
        path: coursePath(areaId, module.id, isGuest),
        ctaLabel: done ? (en ? 'Review course' : 'Repasar curso') : (en ? 'Start course' : 'Empezar curso')
      });
    }

    // TALLER
    const tallerDone = (labItems[areaId] || []).includes('taller');
    raw.push({
      areaId,
      format: 'taller',
      title: en ? `Applied workshop: ${area.name}` : `Taller aplicado de ${area.name}`,
      description: en
        ? 'Downloadable template + real exercise + execution checklist.'
        : 'Plantilla descargable + ejercicio real + checklist de ejecución.',
      reason: en ? `You leave here with a deliverable today: ${reasonBase}` : `Sales de aquí con un entregable hoy: ${reasonBase}`,
      done: tallerDone,
      path: tallerPath(areaId),
      ctaLabel: tallerDone ? (en ? 'Review workshop' : 'Repasar taller') : (en ? 'Do workshop' : 'Hacer taller')
    });

    // SIMULADOR
    const simDone = (labItems[areaId] || []).includes('simulador');
    raw.push({
      areaId,
      format: 'simulador',
      title: en ? `${area.name} Lab` : `Laboratorio de ${area.name}`,
      description: en
        ? 'Interactive simulator to project numbers without risking capital.'
        : 'Simulador interactivo para proyectar números sin arriesgar capital.',
      reason: en ? `Test scenarios and decisions before moving real money. ${reasonBase}` : `Prueba escenarios y decisiones antes de mover dinero real. ${reasonBase}`,
      done: simDone,
      path: simuladorPath(areaId),
      ctaLabel: simDone ? (en ? 'Repeat simulation' : 'Repetir simulación') : (en ? 'Open simulator' : 'Abrir simulador')
    });
  });

  // 3. Estados: done / current (primera pendiente) / upcoming.
  const limited = raw.slice(0, limit);
  const firstPending = limited.findIndex((s) => !s.done);

  return limited.map((step, idx) => {
    const area = BUSINESS_AREAS.find((a) => a.id === step.areaId)!;
    return {
      id: `step-${idx + 1}`,
      areaId: step.areaId,
      areaName: area.name,
      areaColor: area.color,
      format: step.format,
      title: step.title,
      description: step.description,
      reason: step.reason,
      moduleId: step.moduleId,
      path: step.path,
      status: step.done ? 'done' : idx === firstPending ? 'current' : 'upcoming',
      ctaLabel: step.ctaLabel,
      masterclass: step.masterclass
    };
  });
};

/** Progreso global de la ruta (0-100). */
export const pathCompletion = (steps: PathStep[]): number => {
  if (steps.length === 0) return 0;
  return Math.round((steps.filter((s) => s.status === 'done').length / steps.length) * 100);
};

export { FORMAT_META };
