/**
 * Micro-reto diario atado al contenido semanal (Fase C).
 * Determininista por día: sin red, sin Supabase y sin cambiar entre recargas.
 */

import { getEmbeddedTopicsSync } from '../services/contentRepository';
import { applyBusinessContext, resolveBusinessContext, BusinessContext } from '../utils/businessContext';
import { readPublishedWeeklyTopics } from './weeklyTopicAdmin';

export interface DailyChallenge {
  id: string;
  topicId: string;
  areaId: string;
  week: number;
  title: string;
  prompt: string;
  metric?: string;
  unit?: string;
  target?: number;
  dayKey: string;
}

export const getDailyChallenge = (
  areaId?: string | null,
  contextInput?: Partial<Pick<BusinessContext, 'businessName' | 'sector' | 'mainChallenge'>> | null
): DailyChallenge => {
  const context = resolveBusinessContext(contextInput);
  const published = readPublishedWeeklyTopics();
  const topics = published.length > 0 ? published : getEmbeddedTopicsSync();
  const scoped = areaId ? topics.filter(topic => topic.areaId === areaId) : topics;
  const pool = scoped.length > 0 ? scoped : topics;

  const dayKey = new Date().toISOString().slice(0, 10);
  const dayNumber = Math.floor(Date.now() / 86400000);
  const topic = pool[dayNumber % pool.length];

  return {
    id: `daily-${dayKey}-${topic.areaId}`,
    topicId: topic.id,
    areaId: topic.areaId,
    week: topic.week,
    title: `Reto del día · Semana ${topic.week}`,
    prompt: applyBusinessContext(topic.exercise.prompt, context),
    metric: topic.exercise.metric,
    unit: topic.exercise.unit,
    target: topic.exercise.target,
    dayKey
  };
};
