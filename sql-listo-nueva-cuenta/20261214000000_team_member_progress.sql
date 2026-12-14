-- Visibilidad de capacitación del equipo (Modelo A).
-- Devuelve progreso por miembro para owners/admins de la empresa.
-- Solo lectura agregada: no expone contenido de lecciones ni conversaciones IA.
-- Filtra module_id 'roadmap:%' (frases del roadmap que no son módulos reales).

CREATE OR REPLACE FUNCTION public.get_company_member_progress(p_company_id UUID)
RETURNS TABLE (
  user_id UUID,
  display_name TEXT,
  email TEXT,
  role TEXT,
  areas TEXT[],
  modules_started BIGINT,
  modules_completed BIGINT,
  lessons_completed BIGINT,
  quizzes_passed BIGINT,
  avg_completion INTEGER,
  events_30d BIGINT,
  has_diagnostic BOOLEAN,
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
    cm.role,
    cm.areas,
    COALESCE(p.mods_started, 0),
    COALESCE(p.mods_completed, 0),
    COALESCE(p.lessons_done, 0),
    COALESCE(p.quizzes_passed, 0),
    COALESCE(p.avg_completion, 0),
    COALESCE(e.events_30d, 0),
    d.user_id IS NOT NULL,
    GREATEST(p.last_up, e.last_ev) AS last_activity_at
  FROM public.company_members cm
  JOIN public.users u ON u.id = cm.user_id
  LEFT JOIN (
    SELECT
      up.user_id,
      COUNT(*) FILTER (WHERE up.status <> 'not_started') AS mods_started,
      COUNT(*) FILTER (WHERE up.status = 'completed') AS mods_completed,
      COALESCE(SUM(COALESCE(array_length(up.lessons_completed, 1), 0)), 0) AS lessons_done,
      COUNT(*) FILTER (WHERE up.quiz_score >= 70) AS quizzes_passed,
      ROUND(AVG(up.completion_percentage))::INTEGER AS avg_completion,
      MAX(up.last_accessed) AS last_up
    FROM public.user_progress up
    WHERE up.module_id NOT LIKE 'roadmap:%'
    GROUP BY up.user_id
  ) p ON p.user_id = u.id
  LEFT JOIN (
    SELECT
      le.user_id,
      COUNT(*) FILTER (WHERE le.occurred_at >= NOW() - INTERVAL '30 days') AS events_30d,
      MAX(le.occurred_at) AS last_ev
    FROM public.learning_events le
    WHERE le.company_id = p_company_id
      AND le.user_id IS NOT NULL
    GROUP BY le.user_id
  ) e ON e.user_id = u.id
  LEFT JOIN (
    SELECT DISTINCT ud.user_id
    FROM public.user_diagnostics ud
  ) d ON d.user_id = u.id
  WHERE cm.company_id = p_company_id
    AND EXISTS (
      SELECT 1 FROM public.company_members viewer
      WHERE viewer.company_id = p_company_id
        AND viewer.user_id = auth.uid()
        AND viewer.role IN ('owner', 'admin')
    )
  ORDER BY last_activity_at DESC NULLS LAST;
$$;

REVOKE ALL ON FUNCTION public.get_company_member_progress(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_company_member_progress(UUID) TO authenticated;
