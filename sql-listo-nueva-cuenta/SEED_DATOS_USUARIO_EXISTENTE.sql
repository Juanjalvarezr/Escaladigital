-- ============================================================
-- SEED DATOS: Perfil + diagnóstico + progreso para un usuario
-- YA EXISTENTE en auth.users (creado desde el dashboard o signup).
--
-- Uso:
--   1) Crea el usuario en Supabase → Authentication → Users → Add user
--      Email: demo@escala.digital  Password: DemoEscala2026!
--      (marca "Auto Confirm User")
--   2) Ejecuta este script completo en el SQL Editor.
--   Si quieres otro email, cambia v_email abajo.
-- ============================================================

DO $$
DECLARE
  v_email text := 'demo@escala.digital';
  v_uid   uuid;
  v_now   timestamptz := now();
BEGIN

  SELECT id INTO v_uid FROM auth.users WHERE email = v_email LIMIT 1;
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'No existe un usuario con email % en auth.users. Crealo primero en Authentication → Users.', v_email;
  END IF;

  RAISE NOTICE 'Sembrando datos para usuario % (%)', v_uid, v_email;

  -- 1) Perfil de empresa "avanzado" ------------------------------
  INSERT INTO public.profiles (
    id, full_name, company, industry, employees_count,
    business_description, goals, updated_at
  ) VALUES (
    v_uid,
    'María Fernanda Ríos',
    'Café Andino Especialidad',
    'Alimentos y bebidas / café de especialidad',
    12,
    'Tostadora y cadena de 2 tiendas de café de especialidad en Bogotá. Vende grano, bebidas y talleres de barismo. Objetivo: abrir 3 nuevas sedes en 18 meses sin perder calidad ni liquidez.',
    '1. Ordenar finanzas y flujo de caja semanal\n2. Estructurar ventas B2B para oficinas\n3. Formalizar equipo con roles y evaluación\n4. Escalar con procesos repetibles antes de abrir sedes',
    v_now
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name             = EXCLUDED.full_name,
    company               = EXCLUDED.company,
    industry              = EXCLUDED.industry,
    employees_count       = EXCLUDED.employees_count,
    business_description  = EXCLUDED.business_description,
    goals                 = EXCLUDED.goals,
    updated_at            = EXCLUDED.updated_at;

  -- 2) Diagnóstico IA completo -----------------------------------
  INSERT INTO public.user_diagnostics (
    user_id, business_type, main_challenge,
    business_description, executive_summary,
    generation_source, scalability_roadmap,
    recommended_modules, created_at
  ) VALUES (
    v_uid,
    'Café de especialidad con retail + servicios de barismo',
    'Liquidez y control financiero',
    'Pyme de alimentos y bebidas con 2 puntos de venta, 12 empleados, crecimiento orgánico estancado en caja.',
    'El negocio vende bien pero no sabe cuánto gana de verdad. Mezcla caja con utilidades, no tiene presupuesto ni proyección de flujo, y depende del dueño para cada decisión de compra. Con estructura financiera mínima y disciplina semanal puede abrir 3 sedes sin ahogarse en capital de trabajo.',
    'ai',
    jsonb_build_array(
      jsonb_build_object(
        'phase', 'Ordenar las finanzas del negocio',
        'description', '1. Separar caja de utilidades con cuentas distintas.\n2. Proyectar flujo de caja a 13 semanas.\n3. Definir presupuesto mensual por categoría.',
        'priority', 'high',
        'moduleId', 'finance-1',
        'topics', jsonb_build_array('Flujo de caja', 'Presupuesto', 'Separar caja y utilidad')
      ),
      jsonb_build_object(
        'phase', 'Vender más con método, no con esfuerzo',
        'description', '1. Definir el cliente ideal B2B (oficinas).\n2. Pipeline de prospección semanal.\n3. Guion de objeciones para cafetería.',
        'priority', 'high',
        'moduleId', 'sales-1',
        'topics', jsonb_build_array('Cliente ideal', 'Prospección', 'Manejo de objeciones')
      ),
      jsonb_build_object(
        'phase', 'Marketing que se mide',
        'description', '1. Elegir 2 canales y medir costo por cliente.\n2. Campaña de fidelización con datos reales.\n3. Contenido de autoridad en barismo.',
        'priority', 'medium',
        'moduleId', 'marketing-1',
        'topics', jsonb_build_array('Canales', 'CAC', 'Fidelización')
      ),
      jsonb_build_object(
        'phase', 'Operaciones repetibles',
        'description', '1. Checklists de apertura/cierre por sede.\n2. Control de inventario de insumos críticos.\n3. Manual básico de calidad de barismo.',
        'priority', 'medium',
        'moduleId', 'operations-1',
        'topics', jsonb_build_array('Checklists', 'Inventario', 'Calidad')
      ),
      jsonb_build_object(
        'phase', 'Equipo con roles claros',
        'description', '1. Definir responsabilidades por puesto.\n2. Reunión semanal de 30 min con tablero de indicadores.\n3. Evaluación trimestral de desempeño.',
        'priority', 'low',
        'moduleId', 'talent-1',
        'topics', jsonb_build_array('Roles', 'Indicadores', 'Evaluación')
      )
    ),
    ARRAY['finance-1', 'sales-1', 'marketing-1', 'operations-1', 'talent-1', 'management']::text[],
    v_now
  );

  -- 3) Progreso "avanzado" ----------------------------------------
  INSERT INTO public.user_progress (
    user_id, module_id, status, completion_percentage,
    lessons_completed, action_response, last_accessed, updated_at
  ) VALUES
    (v_uid, 'finance-1', 'completed', 100,
     ARRAY['lesson-1','lesson-2','lesson-3','lesson-4','lesson-5']::text[],
     '{"cashFlow":"Separé caja y utilidad en cuentas distintas y proyecté 13 semanas","budget":"Presupuesto mensual por categoría creado","margin":"Margen por producto calculado: café tostado 68%, bebidas 74%"}',
     v_now - interval '12 days', v_now - interval '12 days'),
    (v_uid, 'sales-1', 'in_progress', 60,
     ARRAY['lesson-1','lesson-2','lesson-3']::text[],
     NULL,
     v_now - interval '2 days', v_now - interval '2 days'),
    (v_uid, 'marketing-1', 'completed', 100,
     ARRAY['lesson-1','lesson-2','lesson-3','lesson-4','lesson-5']::text[],
     '{"channels":"Instagram orgánico + Google Maps, CAC medido en $8.400 por cliente nuevo","loyalty":"Programa de sellos digital con WhatsApp Business"}',
     v_now - interval '9 days', v_now - interval '9 days'),
    (v_uid, 'operations-1', 'in_progress', 20,
     ARRAY['lesson-1']::text[],
     NULL,
     v_now - interval '1 day', v_now - interval '1 day'),
    (v_uid, 'finance-lab', 'completed', 100,
     ARRAY['taller','simulador']::text[],
     NULL,
     v_now - interval '11 days', v_now - interval '11 days'),
    (v_uid, 'sales-lab', 'in_progress', 50,
     ARRAY['taller']::text[],
     NULL,
     v_now - interval '3 days', v_now - interval '3 days')
  ON CONFLICT (user_id, module_id) DO UPDATE SET
    status                = EXCLUDED.status,
    completion_percentage = EXCLUDED.completion_percentage,
    lessons_completed     = EXCLUDED.lessons_completed,
    action_response       = EXCLUDED.action_response,
    last_accessed         = EXCLUDED.last_accessed,
    updated_at            = EXCLUDED.updated_at;

  RAISE NOTICE 'Datos demo sembrados correctamente para %', v_email;
END $$;
