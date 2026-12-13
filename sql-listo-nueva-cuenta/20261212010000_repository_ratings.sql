-- ============================================================
-- FASE C: Feedback de usuarios sobre temas del repositorio
-- Ejecutar en: Supabase Dashboard → SQL Editor
-- ============================================================
-- rating_score existía pero sin contador: no se podía promediar.
-- Con rating_count el score es un promedio real (score*count + nueva)/(count+1).

alter table public.ai_knowledge_repository
  add column if not exists rating_count int not null default 0;

-- Los temas existentes arrancan con count=0; el primer rating sienta la base.
update public.ai_knowledge_repository
  set rating_count = greatest(coalesce(times_completed, 0), 1)
  where rating_count = 0;
