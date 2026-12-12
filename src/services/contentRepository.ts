/**
 * Repositorio de contenido con dos fuentes y fallback garantizado.
 *
 * Orden de resolución: caché fresca → remoto (Supabase) → caché vieja → local.
 * Si Supabase no existe o falla, los 8 pilares embebidos siguen disponibles.
 * Nada de esto reescribe el flujo de lección existente.
 */

import { isSupabaseConfigured, supabase } from '../supabase';
import { getModuleContent } from '../data/moduleLoader';
import { safeCall } from '../utils/safeCall';
import { logger } from '../utils/logger';
import { readPublishedWeeklyTopics } from './weeklyTopicAdmin';
import {
  AppliedExercise,
  ContentCacheState,
  ContentLoadResult,
  ContentSource,
  WeeklyTopic
} from '../types/content';

export const EMBEDDED_AREA_IDS = [
  'sales',
  'finance',
  'marketing',
  'management',
  'operations',
  'talent',
  'technology',
  'customer'
] as const;

const CACHE_KEY = 'escala:content-cache:v1';
const VERSION_KEY = 'escala:content_version:v1';
const DEFAULT_TTL_MS = 12 * 60 * 60 * 1000; // 12 horas

let memoryCache: ContentCacheState | null = null;
let ttlMs = DEFAULT_TTL_MS;

const toNumber = (value: unknown, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

/** Convierte un registro de `learning_content` al contrato interno. */
export const normalizeRemoteTopic = (row: any): WeeklyTopic => {
  const exercise: AppliedExercise = {
    id: String(row.exercise_id || `${row.id}-exercise`),
    prompt: String(row.exercise_prompt || row.summary || 'Aplica este tema a tu negocio'),
    metric: row.metric ? String(row.metric) : undefined,
    unit: row.unit ? String(row.unit) : undefined,
    target: row.target != null ? toNumber(row.target, 0) : undefined,
    alternative: row.alternative ? String(row.alternative) : undefined
  };

  return {
    id: String(row.id),
    areaId: String(row.area_id || 'management'),
    week: toNumber(row.week, 1),
    title: String(row.title || 'Tema semanal'),
    summary: String(row.summary || ''),
    concept: String(row.concept || row.content || ''),
    keyPoints: asStringArray(row.key_points),
    exercise,
    source: 'remote',
    version: toNumber(row.version, 1),
    updatedAt: String(row.updated_at || new Date().toISOString())
  };
};

/** Los 8 módulos embebidos convertidos a temas semanales. Nunca fallan. */
export const localContentRepository = {
  async getWeeklyTopics(): Promise<WeeklyTopic[]> {
    const embedded = EMBEDDED_AREA_IDS.map((areaId, index) => {
      const module = getModuleContent(areaId);
      const firstLesson = module.lessons[0];
      const firstAction = firstLesson?.actionItems?.[0] || module.successMetrics[0] || 'Aplica este aprendizaje a tu empresa';

      return {
        id: `embedded-${areaId}`,
        areaId,
        week: index + 1,
        title: module.title,
        summary: module.description,
        concept: module.objective,
        keyPoints: (firstLesson?.keyPoints || module.successMetrics).slice(0, 5),
        exercise: {
          id: `embedded-${areaId}-exercise`,
          prompt: firstAction,
          metric: module.successMetrics[0],
          alternative: `Si ${areaId} no aplica a tu operación, elige el área vecina con el mismo principio y registra por qué no aplica.`
        },
        source: 'embedded' as const,
        version: 1,
        updatedAt: new Date(0).toISOString()
      };
    });

    const custom = readPublishedWeeklyTopics();
    if (custom.length === 0) return embedded;

    const merged = new Map<string, WeeklyTopic>();
    embedded.forEach(topic => merged.set(topic.id, topic));
    custom.forEach(topic => merged.set(topic.id, topic));
    return Array.from(merged.values());
  }
};

/** Fuente opcional; activa solo cuando hay cuenta Supabase configurada. */
export const remoteContentRepository = {
  isAvailable: () => isSupabaseConfigured,

  async getWeeklyTopics(): Promise<WeeklyTopic[]> {
    if (!isSupabaseConfigured) throw new Error('Supabase no está configurado');

    const result = await safeCall(
      async () => supabase
        .from('learning_content')
        .select('id, area_id, week, title, summary, concept, key_points, exercise_id, exercise_prompt, metric, unit, target, alternative, version, updated_at')
        .eq('published', true)
        .order('week', { ascending: true })
        .limit(200),
      { label: 'content.learning_content', timeoutMs: 10000, retries: 1 }
    );

    if (result.error) throw result.error;
    return (result.data ?? []).map(normalizeRemoteTopic);
  }
};

const readPersistedCache = (): ContentCacheState | null => {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ContentCacheState;
    if (!Array.isArray(parsed.topics) || typeof parsed.fetchedAt !== 'number') return null;
    return parsed;
  } catch (error) {
    logger.warn('No se pudo leer la caché de contenido', error);
    return null;
  }
};

const persistCache = (topics: WeeklyTopic[], fetchedAt: number): ContentCacheState => {
  const version = topics.reduce((max, topic) => Math.max(max, topic.version), 1);
  const state: ContentCacheState = { version, fetchedAt, topics };
  memoryCache = state;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(state));
    window.localStorage.setItem(VERSION_KEY, String(version));
  } catch (error) {
    logger.warn('No se pudo persistir la caché de contenido', error);
  }
  return state;
};

const currentCache = (): ContentCacheState | null => memoryCache ?? readPersistedCache();

const isFresh = (cache: ContentCacheState | null, now: number): boolean =>
  Boolean(cache && now - cache.fetchedAt < ttlMs);

export const setContentTtl = (ms: number): void => {
  if (ms > 0) ttlMs = ms;
};

export const clearContentCache = (): void => {
  memoryCache = null;
  try {
    window.localStorage.removeItem(CACHE_KEY);
    window.localStorage.removeItem(VERSION_KEY);
  } catch (error) {
    logger.warn('No se pudo limpiar la caché de contenido', error);
  }
};

export const getContentCacheStatus = () => {
  const cache = currentCache();
  return {
    cached: Boolean(cache),
    count: cache?.topics.length ?? 0,
    version: cache?.version ?? 0,
    fetchedAt: cache?.fetchedAt ?? null,
    ttlMs
  };
};

export interface LoadWeeklyTopicsOptions {
  forceRefresh?: boolean;
  ttlMs?: number;
}

/**
 * Resolución principal. Nunca lanza: la demo debe responder siempre.
 */
export const loadWeeklyTopics = async (
  options: LoadWeeklyTopicsOptions = {}
): Promise<ContentLoadResult> => {
  const now = Date.now();
  if (options.ttlMs) setContentTtl(options.ttlMs);

  const cache = currentCache();
  if (!options.forceRefresh && isFresh(cache, now)) {
    return {
      topics: cache!.topics,
      source: 'cache',
      stale: false,
      version: cache!.version
    };
  }

  try {
    const topics = await remoteContentRepository.getWeeklyTopics();
    if (topics.length === 0) throw new Error('learning_content sin registros publicados');
    const persisted = persistCache(topics, now);
    return { topics, source: 'remote', stale: false, version: persisted.version };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.warn('Contenido remoto no disponible; se usa respaldo local', message);

    if (cache) {
      return {
        topics: cache.topics,
        source: 'cache',
        stale: true,
        version: cache.version,
        error: message
      };
    }

    const topics = await localContentRepository.getWeeklyTopics();
    return { topics, source: 'local', stale: true, version: 1, error: message };
  }
};

/** Compatibilidad con el loader actual: expone los 8 pilares sin await. */
export const getEmbeddedTopicsSync = (): WeeklyTopic[] => {
  return EMBEDDED_AREA_IDS.map((areaId, index) => {
    const module = getModuleContent(areaId);
    return {
      id: `embedded-${areaId}`,
      areaId,
      week: index + 1,
      title: module.title,
      summary: module.description,
      concept: module.objective,
      keyPoints: (module.lessons[0]?.keyPoints || module.successMetrics).slice(0, 5),
      exercise: {
        id: `embedded-${areaId}-exercise`,
        prompt: module.lessons[0]?.actionItems?.[0] || 'Aplica este aprendizaje a tu empresa',
        alternative: 'Elige un área vecina y registra por qué esta no aplica.'
      },
      source: 'embedded' as const,
      version: 1,
      updatedAt: new Date(0).toISOString()
    };
  });
};

export const resolveSourceLabel = (source: ContentSource): string => ({
  remote: 'Contenido actualizado',
  cache: 'Contenido en caché',
  local: 'Modo offline: 8 pilares disponibles'
}[source]);
