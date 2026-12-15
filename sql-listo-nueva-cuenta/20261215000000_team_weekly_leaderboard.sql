-- Liga semanal del equipo: XP agregado de los últimos 7 días por miembro.
-- Solo lectura agregada; guard owner/admin igual que get_company_member_progress.
-- Pesos por tipo de evento (misma escala que el XP local del store).

CREATE OR REPLACE FUNCTION public.get_company_weekly_leaderboard(p_company_id UUID)
RETURNS TABLE (
  user_id UUID,
  display_name TEXT,
  email TEXT,
  weekly_xp BIGINT,
  lessons_week BIGINT,
  quizzes_week BIGINT,
  last_activity_at TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    u.id,
    COALESCE(u.display_name, u.email),
    u.email,
    COALESCE(SUM(
      CASE le.event_type
        WHEN 'diagnostic_completed' THEN 20
        WHEN 'quiz_completed' THEN 15
        WHEN 'lesson_completed' THEN 10
        WHEN 'action_completed' THEN 5
        ELSE 2
      END
    ), 0)::BIGINT AS weekly_xp,
    COUNT(*) FILTER (WHERE le.event_type = 'lesson_completed')::BIGINT AS lessons_week,
    COUNT(*) FILTER (WHERE le.event_type = 'quiz_completed')::BIGINT AS quizzes_week,
    MAX(le.occurred_at) AS last_activity_at
  FROM public.company_members cm
  JOIN public.users u ON u.id = cm.user_id
  LEFT JOIN public.learning_events le
    ON le.user_id = u.id
    AND le.company_id = p_company_id
    AND le.occurred_at >= NOW() - INTERVAL '7 days'
  WHERE cm.company_id = p_company_id
    AND EXISTS (
      SELECT 1 FROM public.company_members viewer
      WHERE viewer.company_id = p_company_id
        AND viewer.user_id = auth.uid()
        AND viewer.role IN ('owner', 'admin')
    )
  GROUP BY u.id, u.display_name, u.email
  ORDER BY weekly_xp DESC, last_activity_at DESC NULLS LAST;
$$;

REVOKE ALL ON FUNCTION public.get_company_weekly_leaderboard(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_company_weekly_leaderboard(UUID) TO authenticated;
