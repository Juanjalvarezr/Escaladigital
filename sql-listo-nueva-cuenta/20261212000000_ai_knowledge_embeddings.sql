-- ============================================================
-- FASE B: Cerebro de conocimiento con embeddings (pgvector + RAG)
-- Ejecutar en: Supabase Dashboard → SQL Editor
-- ============================================================

-- 1) Extensión vectorial (pgvector viene preinstalada en Supabase)
create extension if not exists vector;

-- 2) Columna de embedding (768 dims = salida de gemini-embedding-001 con MRL)
alter table public.ai_knowledge_repository
  add column if not exists embedding vector(768);

-- 3) Índice de similitud coseno (ivfflat; con pocos datos el scan es igual de rápido
--    y el índice acelera cuando el repo crezca)
create index if not exists ai_knowledge_repository_embedding_idx
  on public.ai_knowledge_repository
  using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);

-- 4) RPC de búsqueda semántica.
--    Devuelve la fila completa como jsonb (sin la columna embedding, que es pesada)
--    + score de similitud coseno (1 = idéntico, 0 = sin relación).
--    Hereda las políticas RLS de la tabla (security invoker por defecto).
create or replace function public.match_ai_knowledge_topics(
  query_embedding vector(768),
  match_count int default 5,
  area_filter text default null
)
returns table (topic jsonb, similarity float)
language sql
stable
as $$
  select
    (to_jsonb(r) - 'embedding') as topic,
    1 - (r.embedding <=> query_embedding) as similarity
  from public.ai_knowledge_repository r
  where r.embedding is not null
    and (area_filter is null or r.area_id = area_filter)
  order by r.embedding <=> query_embedding
  limit match_count;
$$;

-- 5) Verificación rápida (debe devolver 1 fila con la función)
-- select proname from pg_proc where proname = 'match_ai_knowledge_topics';
