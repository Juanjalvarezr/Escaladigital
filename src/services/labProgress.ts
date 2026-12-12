import { supabase } from '../supabase';
import { safeCallSoft } from '../utils/safeCall';
import { useLearningStore } from '../stores/useLearningStore';
import { analytics } from './analytics';
import { resolveCompanyId } from './learningEvents';

/**
 * Progreso del Laboratorio unificado con user_progress.
 *
 * Cada área tiene 2 items de laboratorio: 'taller' y 'simulador'.
 * Se persisten como una fila virtual `user_progress` con module_id `${areaId}-lab`
 * para sincronizar entre dispositivos sin tabla nueva.
 */

export const LAB_MODULE_SUFFIX = '-lab';
export const LAB_ITEMS_PER_AREA = 2;
export const LAB_ITEM_IDS = ['taller', 'simulador'] as const;
export type LabItemId = (typeof LAB_ITEM_IDS)[number];

export const labModuleId = (areaId: string) => `${areaId}${LAB_MODULE_SUFFIX}`;
export const isLabModuleId = (moduleId?: string | null) =>
  typeof moduleId === 'string' && moduleId.endsWith(LAB_MODULE_SUFFIX);

export interface LabProgressInfo {
  areaId: string;
  doneItems: string[];
  completionPercentage: number;
}

/**
 * Registra la finalización de un item del laboratorio y sincroniza con Supabase.
 * `doneItems` debe ser la lista completa de items ya completados del área.
 */
export const syncLabProgress = async (
  userId: string,
  areaId: string,
  doneItems: string[]
): Promise<void> => {
  const valid = doneItems.filter((i) => (LAB_ITEM_IDS as readonly string[]).includes(i));
  const pct = Math.round((valid.length / LAB_ITEMS_PER_AREA) * 100);
  const now = new Date().toISOString();

  await safeCallSoft(async () => {
    const res = await supabase.from('user_progress').upsert(
      {
        user_id: userId,
        module_id: labModuleId(areaId),
        status: valid.length >= LAB_ITEMS_PER_AREA ? 'completed' : 'in_progress',
        completion_percentage: pct,
        lessons_completed: valid,
        last_accessed: now,
        updated_at: now
      },
      { onConflict: 'user_id,module_id' }
    );
    return res;
  }, { label: 'labProgress.sync', timeoutMs: 8000, retries: 0 });
};

/**
 * Registra la finalización de un item del Laboratorio desde cualquier contexto
 * (lección guiada o modo libre). Actualiza el store local, sincroniza con
 * Supabase si hay sesión registrada y emite el evento de analytics.
 */
export const completeLabItemUnified = (
  user: { id: string; email?: string } | null | undefined,
  areaId: string,
  item: LabItemId,
  label?: string,
  source: 'lesson' | 'laboratory' = 'laboratory'
): void => {
  useLearningStore.getState().completeLabItem(`${item}:${areaId}`, label);

  const doneItems = LAB_ITEM_IDS.filter(
    (i) => i === item || Boolean(useLearningStore.getState().labCompletions[`${i}:${areaId}`])
  );

  if (user?.email && !user.id.startsWith('guest_')) {
    void syncLabProgress(user.id, areaId, doneItems);
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user.id,
      eventName: 'lab_item_completed',
      eventProperties: { format: item === 'taller' ? 'taller' : 'simulador', areaId, source },
      pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
    });
  }
};

/** Extrae el progreso de laboratorio de filas de user_progress. */
export const extractLabProgress = (
  rows: Array<{ module_id?: string | null; lessons_completed?: unknown; completion_percentage?: unknown }>
): Record<string, LabProgressInfo> => {
  const result: Record<string, LabProgressInfo> = {};
  rows.forEach((row) => {
    if (!isLabModuleId(row.module_id)) return;
    const areaId = String(row.module_id).replace(LAB_MODULE_SUFFIX, '');
    const items = Array.isArray(row.lessons_completed)
      ? row.lessons_completed.filter((i): i is string => typeof i === 'string')
      : [];
    result[areaId] = {
      areaId,
      doneItems: items,
      completionPercentage: Number(row.completion_percentage) || 0
    };
  });
  return result;
};
