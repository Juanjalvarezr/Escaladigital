import { supabase } from '../supabase';
import { LessonContent, QuizQuestion } from './gemini';
import { safeCall } from '../utils/safeCall';
import { embedText, topicEmbeddingText } from './embeddings';

export interface RepositoryTopic {
  id: string;
  title: string;
  niche: string;
  areaId: string;
  summary: string;
  content: LessonContent;
  quizzes?: QuizQuestion[];
  timesGenerated: number;
  timesCompleted: number;
  ratingScore: number;
  ratingCount?: number;
  createdAt: string;
  source: 'ai_generated' | 'curated_standard';
}

const LOCAL_REPO_KEY = 'escala:ai_knowledge_repo:v1';

/* ── Similitud de temas (dedup y reutilización) ─────────────────────────── */

const normalizeKey = (s: string): string =>
  s.toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const topicTokens = (s: string): Set<string> =>
  new Set(normalizeKey(s).split(' ').filter((w) => w.length > 2));

/** Similitud de Jaccard entre dos conjuntos de tokens (0..1). */
const jaccard = (a: Set<string>, b: Set<string>): number => {
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  a.forEach((t) => { if (b.has(t)) intersection += 1; });
  return intersection / (a.size + b.size - intersection);
};

const topicText = (t: RepositoryTopic) => `${t.title} ${t.summary || ''}`;

export interface SimilarTopic extends RepositoryTopic {
  similarity: number;
}

/**
 * Busca temas del repositorio parecidos a `topic` dentro del área.
 * La similitud se calcula en cliente sobre título+resumen (el repo es pequeño).
 */
export const findSimilarRepositoryTopics = async (
  areaId: string,
  topic: string,
  options?: { niche?: string; limit?: number; minScore?: number }
): Promise<SimilarTopic[]> => {
  const all = await getKnowledgeRepositoryTopics(undefined, areaId || undefined);
  const queryTokens = topicTokens(`${topic} ${options?.niche || ''}`);
  if (!queryTokens.size) return [];

  return all
    .map((t) => ({ ...t, similarity: jaccard(queryTokens, topicTokens(topicText(t))) }))
    .filter((t) => t.similarity >= (options?.minScore ?? 0.2))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, options?.limit ?? 5);
};

/**
 * Tema curado por un admin que coincide con área+tema. Si existe, la app lo
 * sirve en vez de generar contenido nuevo con IA.
 */
export const findCuratedTopicFor = async (
  areaId: string,
  topic: string
): Promise<RepositoryTopic | null> => {
  const curated = (await getKnowledgeRepositoryTopics(undefined, areaId || undefined))
    .filter((t) => t.source === 'curated_standard');
  if (!curated.length) return null;

  const queryTokens = topicTokens(topic);
  let best: RepositoryTopic | null = null;
  let bestScore = 0;
  for (const t of curated) {
    const score = jaccard(queryTokens, topicTokens(topicText(t)));
    if (score > bestScore) { bestScore = score; best = t; }
  }
  return bestScore >= 0.35 ? best : null;
};

/**
 * Obtener todos los temas guardados en la Librería Mayor de Conocimientos (Híbrido: LocalStorage + Supabase)
 */
export const getKnowledgeRepositoryTopics = async (
  nicheFilter?: string,
  areaFilter?: string
): Promise<RepositoryTopic[]> => {
  let localTopics: RepositoryTopic[] = [];
  try {
    const raw = window.localStorage.getItem(LOCAL_REPO_KEY);
    if (raw) localTopics = JSON.parse(raw);
  } catch (e) {
    console.warn('Error al leer librería local de conocimientos', e);
  }

  try {
    let query = supabase.from('ai_knowledge_repository').select('*').order('created_at', { ascending: false }).limit(200);

    if (nicheFilter && nicheFilter !== 'all') {
      query = query.ilike('niche', `%${nicheFilter}%`);
    }
    if (areaFilter && areaFilter !== 'all') {
      query = query.eq('area_id', areaFilter);
    }

    const remote = await safeCall(async () => query, { label: 'knowledge.list', timeoutMs: 12000, retries: 1 });
    const { data, error } = remote ?? { data: null, error: null };

    if (!error && data && data.length > 0) {
      const remoteTopics: RepositoryTopic[] = data.map(mapRowToTopic);

      // Fusionar topics locales y remotos evitando duplicados
      const mergedMap = new Map<string, RepositoryTopic>();
      localTopics.forEach(t => mergedMap.set(t.id, t));
      remoteTopics.forEach(t => mergedMap.set(t.id, t));
      const result = Array.from(mergedMap.values());

      // Actualizar caché local
      try {
        window.localStorage.setItem(LOCAL_REPO_KEY, JSON.stringify(result));
      } catch (e) {
        // ignore storage limits
      }

      return result;
    }
  } catch (e) {
    console.warn('Operando en modo offline para la Librería de Conocimientos.', e);
  }

  // Filtrar localmente si no hubo respuesta de red
  return localTopics.filter(t => {
    const matchesNiche = !nicheFilter || nicheFilter === 'all' || t.niche.toLowerCase().includes(nicheFilter.toLowerCase());
    const matchesArea = !areaFilter || areaFilter === 'all' || t.areaId === areaFilter;
    return matchesNiche && matchesArea;
  });
};

const mapRowToTopic = (item: any): RepositoryTopic => ({
  id: item.id,
  title: item.title,
  niche: item.niche || 'General',
  areaId: item.area_id || 'management',
  summary: item.summary || '',
  content: item.content || {},
  quizzes: item.quizzes || [],
  timesGenerated: item.times_generated || 1,
  timesCompleted: item.times_completed || 0,
  ratingScore: item.rating_score || 4.9,
  ratingCount: item.rating_count ?? 0,
  createdAt: item.created_at,
  source: item.source || 'ai_generated'
});

const readLocalTopics = (): RepositoryTopic[] => {
  try {
    const raw = window.localStorage.getItem(LOCAL_REPO_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeLocalTopics = (topics: RepositoryTopic[]) => {
  try {
    window.localStorage.setItem(LOCAL_REPO_KEY, JSON.stringify(topics.slice(0, 100)));
  } catch {
    // ignore storage limits
  }
};

const bumpCounter = async (id: string, column: 'times_generated' | 'times_completed') => {
  try {
    const { data } = await supabase
      .from('ai_knowledge_repository')
      .select(column)
      .eq('id', id)
      .maybeSingle();
    const current = Number((data as any)?.[column]) || 0;
    const update = column === 'times_generated'
      ? { times_generated: current + 1 }
      : { times_completed: current + 1 };
    await supabase
      .from('ai_knowledge_repository')
      .update(update)
      .eq('id', id);
  } catch (e) {
    console.warn('No se pudo actualizar contador del tema', e);
  }
};

/** Registra que un tema del repositorio fue servido/usado (métrica de demanda real). */
export const registerRepositoryUsage = (topicId: string): void => {
  void bumpCounter(topicId, 'times_completed');
};

/**
 * Registra la valoración de un usuario (1-5) y recalcula el promedio real.
 * Best-effort: nunca lanza, el feedback también queda en analytics_events.
 */
export const rateRepositoryTopic = async (topicId: string, rating: number): Promise<void> => {
  const clamped = Math.min(5, Math.max(1, Math.round(rating)));
  try {
    const { data } = await supabase
      .from('ai_knowledge_repository')
      .select('rating_score, rating_count')
      .eq('id', topicId)
      .maybeSingle();
    if (!data) return;
    const row = data as any;
    const count = Number(row.rating_count) || 0;
    const avg = Number(row.rating_score) || 0;
    const nextAvg = count === 0 ? clamped : (avg * count + clamped) / (count + 1);
    await supabase
      .from('ai_knowledge_repository')
      .update({ rating_score: Number(nextAvg.toFixed(2)), rating_count: count + 1 } as any)
      .eq('id', topicId);
  } catch (e) {
    console.warn('No se pudo registrar valoración del tema', e);
  }
};

/**
 * Marca un tema como curado ('curated_standard') o lo devuelve a generado por IA.
 * El contenido curado tiene prioridad al servir masterclasses (ver findCuratedTopicFor).
 */
export const setRepositoryTopicCurated = async (
  topicId: string,
  curated: boolean
): Promise<boolean> => {
  const source: RepositoryTopic['source'] = curated ? 'curated_standard' : 'ai_generated';
  try {
    const { error } = await supabase
      .from('ai_knowledge_repository')
      .update({ source })
      .eq('id', topicId);
    if (error) {
      console.warn('No se pudo actualizar la curación del tema', error);
      return false;
    }
    // Reflejar en la caché local
    const local = readLocalTopics().map((t) => (t.id === topicId ? { ...t, source } : t));
    writeLocalTopics(local);
    return true;
  } catch (e) {
    console.warn('Error al curar tema del repositorio', e);
    return false;
  }
};

/**
 * Publicar automáticamente un tema generado por IA en la Librería Mayor.
 * Si ya existe un tema casi idéntico en el área, no duplica: incrementa
 * times_generated del existente (el "cerebro" consolida en vez de inflarse).
 */
export const publishToKnowledgeRepository = async (topic: {
  title: string;
  niche: string;
  areaId: string;
  summary: string;
  content: LessonContent;
  quizzes?: QuizQuestion[];
}): Promise<RepositoryTopic> => {
  const areaId = topic.areaId || 'management';

  // 0. Dedup: tema casi idéntico en la misma área → consolidar, no duplicar
  try {
    const similar = await findSimilarRepositoryTopics(areaId, topic.title, {
      niche: topic.niche,
      limit: 1,
      minScore: 0.6
    });
    const dup = similar[0];
    if (dup) {
      const merged: RepositoryTopic = { ...dup, timesGenerated: dup.timesGenerated + 1 };
      const local = readLocalTopics().map((t) => (t.id === dup.id ? merged : t));
      writeLocalTopics(local);
      void bumpCounter(dup.id, 'times_generated');
      return merged;
    }
  } catch (e) {
    console.warn('Dedup del repositorio no disponible; se publica igual', e);
  }

  const newTopic: RepositoryTopic = {
    id: `topic-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: topic.title,
    niche: topic.niche || 'General',
    areaId,
    summary: topic.summary || topic.content.summary || '',
    content: topic.content,
    quizzes: topic.quizzes || [],
    timesGenerated: 1,
    timesCompleted: 0,
    ratingScore: 5.0,
    createdAt: new Date().toISOString(),
    source: 'ai_generated'
  };

  // 1. Guardado Inmediato Local (UX Ultra Rápida)
  const local = readLocalTopics();
  local.unshift(newTopic);
  writeLocalTopics(local);

  // 2. Sincronización Automática en Segundo Plano a Supabase
  try {
    await supabase.from('ai_knowledge_repository').insert({
      id: newTopic.id,
      title: newTopic.title,
      niche: newTopic.niche,
      area_id: newTopic.areaId,
      summary: newTopic.summary,
      content: newTopic.content,
      quizzes: newTopic.quizzes,
      times_generated: 1,
      times_completed: 0,
      rating_score: 5.0,
      source: 'ai_generated',
      created_at: newTopic.createdAt
    });

    // 3. Indexación semántica (fire-and-forget): embedding para búsqueda vectorial (RAG)
    const embedding = await embedText(
      topicEmbeddingText({
        title: newTopic.title,
        niche: newTopic.niche,
        summary: newTopic.summary,
        content: newTopic.content
      }),
      'RETRIEVAL_DOCUMENT'
    );
    if (embedding) {
      await supabase
        .from('ai_knowledge_repository')
        .update({ embedding } as any)
        .eq('id', newTopic.id);
    }
  } catch (e) {
    console.warn('No se pudo guardar remotamente en Supabase (se mantiene local)', e);
  }

  return newTopic;
};
