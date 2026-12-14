-- ============================================================
-- RESET TOTAL DE DATOS DE USUARIO — lanzamiento "app nueva"
-- ============================================================
-- Vacía TODO el progreso/actividad de aprendizaje de todos los
-- usuarios para que la app arranque como nueva y estable.
--
-- SE CONSERVA (no se toca):
--   · auth.users / public.users / public.profiles  → identidad y login
--   · companies / company_members / company_profiles → equipos
--   · platform_admins                            → accesos de admin
--   · ai_knowledge_repository / learning_content → el "cerebro" y el contenido
--   · user_settings                              → preferencias de cuenta
--
-- Ejecutar UNA sola vez en Supabase → SQL Editor.
-- ============================================================

BEGIN;

TRUNCATE TABLE
  public.user_progress,
  public.user_lessons,
  public.user_quizzes,
  public.user_diagnostics,
  public.saved_lessons,
  public.analytics_events,
  public.tool_clicks,
  public.learning_events,
  public.module_feedback,
  public.business_processes,
  public.business_actions,
  public.user_ai_content,
  public.process_academy_plans
RESTART IDENTITY CASCADE;

COMMIT;

-- Verificación rápida (debe devolver 0 en todas):
-- SELECT 'user_progress' t, count(*) FROM public.user_progress
-- UNION ALL SELECT 'learning_events', count(*) FROM public.learning_events
-- UNION ALL SELECT 'user_diagnostics', count(*) FROM public.user_diagnostics;
