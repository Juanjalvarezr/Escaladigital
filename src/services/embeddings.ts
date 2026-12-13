import { supabase } from '../supabase';
import { safeCallSoft } from '../utils/safeCall';

/**
 * Embeddings semánticos para el cerebro de conocimiento (Fase B / RAG).
 *
 * - embedText(): llama a /api/embed (serverless; la GEMINI_API_KEY nunca sale del servidor).
 * - matchKnowledgeTopics(): RPC match_ai_knowledge_topics (pgvector, coseno).
 *
 * Todo es tolerante a fallos: si el endpoint o la extensión no existen,
 * devuelve null y el flujo sigue con el comportamiento anterior (Jaccard/IA).
 */

const EMBED_PROXY = (process.env.REACT_APP_GEMINI_PROXY_URL || '/api/gemini')
  .replace(/\/gemini\/?$/, '/embed');

export type EmbedTaskType = 'RETRIEVAL_QUERY' | 'RETRIEVAL_DOCUMENT' | 'SEMANTIC_SIMILARITY';

export const embedText = async (
  text: string,
  taskType: EmbedTaskType = 'RETRIEVAL_QUERY'
): Promise<number[] | null> => {
  const result = await safeCallSoft(async () => {
    const res = await fetch(EMBED_PROXY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-escala-key': process.env.REACT_APP_GEMINI_PROXY_KEY || ''
      },
      body: JSON.stringify({ text: text.slice(0, 8000), taskType })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data?.embedding) ? (data.embedding as number[]) : null;
  }, { label: 'embeddings.embedText', timeoutMs: 15000, retries: 0 });

  return result.ok ? result.value : null;
};

export interface VectorMatchedTopic {
  id: string;
  title: string;
  niche: string;
  areaId: string;
  summary: string;
  content: unknown;
  timesGenerated: number;
  timesCompleted: number;
  ratingScore: number;
  source: string;
  similarity: number;
}

const toVectorTopic = (row: any): VectorMatchedTopic => ({
  id: row.id,
  title: row.title,
  niche: row.niche || 'General',
  areaId: row.area_id || 'management',
  summary: row.summary || '',
  content: row.content || {},
  timesGenerated: row.times_generated || 0,
  timesCompleted: row.times_completed || 0,
  ratingScore: row.rating_score || 0,
  source: row.source || 'ai_generated',
  similarity: row.similarity || 0
});

/**
 * Busca temas del repositorio por similitud semántica (pgvector).
 * Devuelve [] si el RPC/embedding no está disponible — nunca lanza.
 */
export const matchKnowledgeTopics = async (
  queryEmbedding: number[],
  options?: { areaId?: string; count?: number; minSimilarity?: number }
): Promise<VectorMatchedTopic[]> => {
  const result = await safeCallSoft(async () => {
    const res = await supabase.rpc('match_ai_knowledge_topics', {
      query_embedding: queryEmbedding,
      match_count: options?.count ?? 5,
      area_filter: options?.areaId || null
    });
    return res;
  }, { label: 'embeddings.matchKnowledgeTopics', timeoutMs: 10000, retries: 0 });

  if (!result.ok || result.value.error || !Array.isArray(result.value.data)) return [];

  return (result.value.data as any[])
    .map((row) => {
      const topic = row?.topic && typeof row.topic === 'object' ? row.topic : row;
      return { ...toVectorTopic(topic), similarity: row?.similarity ?? topic?.similarity ?? 0 };
    })
    .filter((t) => t.similarity >= (options?.minSimilarity ?? 0.55));
};

/**
 * Atajo: texto → embedding → temas similares. null si embeddings no disponibles.
 */
export const findSimilarByVector = async (
  queryText: string,
  options?: { areaId?: string; count?: number; minSimilarity?: number }
): Promise<VectorMatchedTopic[] | null> => {
  const embedding = await embedText(queryText, 'RETRIEVAL_QUERY');
  if (!embedding) return null;
  const matches = await matchKnowledgeTopics(embedding, options);
  return matches.length ? matches : [];
};

/** Texto canónico para embeber un tema del repositorio (indexación). */
export const topicEmbeddingText = (topic: {
  title: string;
  niche?: string;
  summary?: string;
  content?: { summary?: string; whatIs?: string; keyPoints?: string[] };
}): string =>
  [
    topic.title,
    topic.niche,
    topic.summary,
    topic.content?.summary,
    topic.content?.whatIs,
    ...(topic.content?.keyPoints || []).slice(0, 5)
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 7000);
