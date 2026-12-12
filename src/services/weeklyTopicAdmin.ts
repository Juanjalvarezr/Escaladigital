/**
 * CRUD local de temas semanales para la demo (Fase D).
 * Persiste en localStorage y exporta JSON para migrar después a Supabase.
 * Un tema publicado aparece en la app tras recargar, sin rebuild.
 */

import { WeeklyTopic } from '../types/content';

export const CUSTOM_TOPICS_KEY = 'escala:weekly-topics-admin:v1';

export interface CustomWeeklyTopic extends WeeklyTopic {
  published: boolean;
}

const isWeeklyTopic = (value: unknown): value is CustomWeeklyTopic => {
  if (!value || typeof value !== 'object') return false;
  const topic = value as Partial<CustomWeeklyTopic>;
  return typeof topic.id === 'string'
    && typeof topic.areaId === 'string'
    && typeof topic.title === 'string'
    && typeof topic.week === 'number';
};

export const listCustomTopics = (): CustomWeeklyTopic[] => {
  try {
    const raw = window.localStorage.getItem(CUSTOM_TOPICS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isWeeklyTopic);
  } catch {
    return [];
  }
};

/** Temas publicados que consume el repositorio de contenido. */
export const readPublishedWeeklyTopics = (): WeeklyTopic[] =>
  listCustomTopics()
    .filter(topic => topic.published)
    .map(({ published: _published, ...topic }) => topic);

export const saveCustomTopic = (topic: Omit<CustomWeeklyTopic, 'updatedAt'> & { updatedAt?: string }): CustomWeeklyTopic[] => {
  const normalized: CustomWeeklyTopic = {
    ...topic,
    id: topic.id || `custom-${Date.now()}`,
    version: topic.version || 1,
    updatedAt: topic.updatedAt || new Date().toISOString(),
    published: topic.published !== false
  };
  const current = listCustomTopics().filter(item => item.id !== normalized.id);
  const next = [normalized, ...current];
  try {
    window.localStorage.setItem(CUSTOM_TOPICS_KEY, JSON.stringify(next));
  } catch {
    // La demo sigue funcionando en memoria aunque el storage esté lleno.
  }
  return next;
};

export const removeCustomTopic = (id: string): CustomWeeklyTopic[] => {
  const next = listCustomTopics().filter(topic => topic.id !== id);
  try {
    window.localStorage.setItem(CUSTOM_TOPICS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
};

export const exportTopicsJSON = (): string => JSON.stringify(listCustomTopics(), null, 2);

export const importTopicsJSON = (json: string): CustomWeeklyTopic[] => {
  const parsed = JSON.parse(json);
  const incoming = Array.isArray(parsed) ? parsed.filter(isWeeklyTopic) : [parsed].filter(isWeeklyTopic);
  const merged = new Map<string, CustomWeeklyTopic>();
  listCustomTopics().forEach(topic => merged.set(topic.id, topic));
  incoming.forEach(topic => merged.set(topic.id, topic));
  const next = Array.from(merged.values());
  try {
    window.localStorage.setItem(CUSTOM_TOPICS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
};

/** Plantilla vacía para el formulario del panel. */
export const createEmptyTopic = (areaId = 'sales', week = 1): Omit<CustomWeeklyTopic, 'updatedAt'> => ({
  id: `custom-${Date.now()}`,
  areaId,
  week,
  title: '',
  summary: '',
  concept: '',
  keyPoints: [],
  exercise: {
    id: `exercise-${Date.now()}`,
    prompt: '',
    metric: 'Resultado medible',
    unit: '',
    target: undefined,
    alternative: 'Aplica el mismo principio en un área vecina.'
  },
  source: 'remote',
  version: 1,
  published: true
});
