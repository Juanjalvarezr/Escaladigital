import { supabase } from '../supabase';
import { BUSINESS_AREAS, MODULE_CATALOG } from '../types';
import { LESSONS_PER_MODULE, QUIZZES_PER_MODULE } from '../data/courseConfig';
import { LAB_ITEMS_PER_AREA, isLabModuleId } from './labProgress';
import { DiagnosticResult } from './gemini';
import { readUserDiagnostic, writeUserDiagnostic } from '../utils/userScopedStorage';

export interface AreaProgressSummary {
  completedLessons: number;
  totalLessons: number;
  completedQuizzes: number;
  totalQuizzes: number;
}

export type ProgressData = Record<string, AreaProgressSummary>;

export interface DashboardDataResult {
  progress: ProgressData;
  diagnostic: DiagnosticResult | null;
}

/** Cuenta items del laboratorio completados por área desde el store local. */
export const countLabByArea = (completions: Record<string, string>): Record<string, number> => {
  const map: Record<string, number> = {};
  Object.keys(completions || {}).forEach((key) => {
    const areaId = key.split(':')[1];
    if (areaId) map[areaId] = (map[areaId] || 0) + 1;
  });
  return map;
};

export const createEmptyProgress = (): ProgressData =>
  Object.fromEntries(
    BUSINESS_AREAS.map((area) => {
      const moduleCount = MODULE_CATALOG[area.id]?.length || 0;
      return [
        area.id,
        {
          completedLessons: 0,
          totalLessons: moduleCount * LESSONS_PER_MODULE + LAB_ITEMS_PER_AREA,
          completedQuizzes: 0,
          totalQuizzes: moduleCount * QUIZZES_PER_MODULE
        }
      ];
    })
  );

export const computeGuestProgress = (labCompletions: Record<string, string>): ProgressData => {
  const guestProgress = createEmptyProgress();
  Object.entries(countLabByArea(labCompletions)).forEach(([areaId, count]) => {
    if (guestProgress[areaId]) {
      guestProgress[areaId].completedLessons += count;
    }
  });
  return guestProgress;
};

export const computeProgressFromRows = (
  userId: string,
  progressRows: Array<{
    module_id?: string | null;
    completion_percentage?: number | null;
    lessons_completed?: unknown;
    quiz_score?: number | null;
  }> | null,
  labCompletions: Record<string, string>
): ProgressData => {
  const realProgress = createEmptyProgress();
  const completedByArea: Record<string, { lessons: number; quizzes: number }> = {};

  BUSINESS_AREAS.forEach((area) => {
    completedByArea[area.id] = { lessons: 0, quizzes: 0 };
  });

  const labDoneRemote: Record<string, number> = {};
  const remoteByModule: Record<string, { lessons: number; quiz: boolean }> = {};
  progressRows?.forEach((p) => {
    const moduleKey = String(p.module_id || '');
    const areaId = moduleKey.split('-')[0];
    if (!realProgress[areaId]) return;
    const items = Array.isArray(p.lessons_completed) ? p.lessons_completed.length : 0;
    if (isLabModuleId(moduleKey)) {
      labDoneRemote[areaId] = items;
      return;
    }
    // El quiz se mide con quiz_score (>=70 = aprobado), NO con completion_percentage
    // (ese % mide solo lecciones completadas).
    remoteByModule[moduleKey] = {
      lessons: items,
      quiz: (Number(p.quiz_score) || 0) >= 70
    };
  });

  // Merge por módulo: remoto + respaldo local (escala:progress / escala:quiz)
  BUSINESS_AREAS.forEach((area) => {
    const moduleList = MODULE_CATALOG[area.id] || [];
    moduleList.forEach((mod) => {
      const remote = remoteByModule[mod.id] || { lessons: 0, quiz: false };
      let lessons = remote.lessons;
      let quiz = remote.quiz;

      try {
        const stored = window.localStorage.getItem(`escala:progress:${userId}:${mod.id}`);
        if (stored) {
          const parsed = JSON.parse(stored);
          const localCount = Array.isArray(parsed.lessons_completed) ? parsed.lessons_completed.length : 0;
          if (localCount > lessons) lessons = localCount;
        }
        if (!quiz) {
          const quizMirror = window.localStorage.getItem(`escala:quiz:${userId}:${mod.id}`);
          if (quizMirror) {
            const parsedQuiz = JSON.parse(quizMirror);
            const quizPassed = parsedQuiz?.passed === true ||
              (parsedQuiz?.passed === undefined && (Number(parsedQuiz?.score) || 0) >= 70);
            if (quizPassed) quiz = true;
          }
        }
      } catch {
        // ignore storage errors
      }

      completedByArea[area.id].lessons += lessons;
      completedByArea[area.id].quizzes += quiz ? 1 : 0;
    });
  });

  // Items de laboratorio remotos cuentan como lecciones del área
  Object.entries(labDoneRemote).forEach(([areaId, count]) => {
    if (completedByArea[areaId]) completedByArea[areaId].lessons += count;
  });

  // Combinar items de laboratorio remoto + local
  Object.entries(countLabByArea(labCompletions)).forEach(([areaId, localCount]) => {
    if (!completedByArea[areaId]) return;
    const remoteCount = labDoneRemote[areaId] || 0;
    const extra = Math.max(0, localCount - remoteCount);
    if (extra > 0) completedByArea[areaId].lessons += extra;
  });

  Object.entries(completedByArea).forEach(([areaId, values]) => {
    if (realProgress[areaId]) {
      realProgress[areaId].completedLessons = values.lessons;
      realProgress[areaId].completedQuizzes = values.quizzes;
    }
  });

  return realProgress;
};

/**
 * Carga en paralelo (Promise.all) el diagnóstico y progreso del usuario desde Supabase.
 */
export const fetchDashboardData = async (
  userId: string | undefined,
  isRegistered: boolean,
  labCompletions: Record<string, string>
): Promise<DashboardDataResult> => {
  const localDiagnostic =
    readUserDiagnostic<DiagnosticResult>(userId) || readUserDiagnostic<DiagnosticResult>(null);

  if (!isRegistered || !userId) {
    return {
      progress: computeGuestProgress(labCompletions),
      diagnostic: localDiagnostic
    };
  }

  const [diagRes, progRes] = await Promise.all([
    supabase
      .from('user_diagnostics')
      .select(
        'business_type, main_challenge, business_description, executive_summary, generation_source, scalability_roadmap, recommended_modules'
      )
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('user_progress')
      .select('module_id, completion_percentage, lessons_completed, status, quiz_score')
      .eq('user_id', userId)
      .limit(500)
  ]);

  let resolvedDiagnostic = localDiagnostic;
  if (diagRes.data && !diagRes.error) {
    resolvedDiagnostic = {
      businessType: diagRes.data.business_type,
      mainChallenge: diagRes.data.main_challenge,
      executiveSummary:
        diagRes.data.executive_summary ||
        `Tu negocio es ${diagRes.data.business_type}. El reto principal identificado es ${diagRes.data.main_challenge}.`,
      generationSource: diagRes.data.generation_source === 'fallback' ? 'fallback' : 'ai',
      scalabilityRoadmap: Array.isArray(diagRes.data.scalability_roadmap)
        ? diagRes.data.scalability_roadmap
        : [],
      recommendedModules: Array.isArray(diagRes.data.recommended_modules)
        ? diagRes.data.recommended_modules
        : []
    };
    writeUserDiagnostic(userId, resolvedDiagnostic);
  }

  const progress = progRes.error
    ? createEmptyProgress()
    : computeProgressFromRows(userId, progRes.data, labCompletions);

  return {
    progress,
    diagnostic: resolvedDiagnostic
  };
};
