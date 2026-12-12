/**
 * Tipos del contenido desacoplado (Fase B).
 * El contenido embebido sigue siendo la fuente garantizada; la tabla
 * `learning_content` es una fuente opcional que se activa cuando exista
 * cuenta Supabase definitiva.
 */

export type ContentSource = 'remote' | 'cache' | 'local';

export interface AppliedExercise {
  id: string;
  prompt: string;
  metric?: string;
  unit?: string;
  target?: number;
  /** Alternativa sugerida cuando el usuario marca "No aplica a mi negocio". */
  alternative?: string;
}

export interface WeeklyTopic {
  id: string;
  areaId: string;
  week: number;
  title: string;
  summary: string;
  concept: string;
  keyPoints: string[];
  exercise: AppliedExercise;
  source: 'embedded' | 'remote';
  version: number;
  updatedAt: string;
}

export interface ContentLoadResult {
  topics: WeeklyTopic[];
  source: ContentSource;
  stale: boolean;
  version: number;
  error?: string;
}

export interface ContentCacheState {
  version: number;
  fetchedAt: number;
  topics: WeeklyTopic[];
}
