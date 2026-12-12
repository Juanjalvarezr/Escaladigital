-- ============================================================
-- SEED: Usuario demo "avanzado" para pruebas end-to-end
-- Email:    demo@escala.digital
-- Password: DemoEscala2026!
-- Ejecutar en: Supabase Dashboard → SQL Editor
-- (Requiere las migraciones base ya aplicadas: auth, profiles,
--  user_diagnostics, user_progress)
-- ============================================================

DO $$
DECLARE
  v_uid uuid := '7a3e9c21-5f4d-4e8a-9b2c-1d6f8a3b5c7d';
  v_now timestamptz := now();
BEGIN

  -- 1) Usuario de autenticación ---------------------------------
  INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password,
    email_confirmed_at, recovery_sent_at,
    last_sign_in_at, raw_app_meta_data, raw_user_meta_data,
    created_at, updated_at, confirmation_token,
    email_change, email_change_token_new, recovery_token
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    v_uid,
    'authenticated',
    'authenticated',
    'demo@escala.digital',
    crypt('DemoEscala2026!', gen_salt('bf')),
    v_now,
    NULL,
    v_now,
    '{"provider":"email","providers":["email"]}',
    jsonb_build_object(
      'display_name', 'María Fernanda Ríos',
      'full_name',   'María Fernanda Ríos',
      'name',        'María Fernanda Ríos'
    ),
    v_now,
    v_now,
    '', '', '', ''
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO auth.identities (
    id, user_id, identity_data, provider, provider_id,
    last_sign_in_at, created_at, updated_at
  ) VALUES (
    gen_random_uuid(),
    v_uid,
    jsonb_build_object(
      'sub',           v_uid::text,
      'email',         'demo@escala.digital',
      'email_verified', true
    ),
    'email',
    v_uid::text,
    v_now,
    v_now,
    v_now
  )
  ON CONFLICT DO NOTHING;

  -- 2) Perfil de empresa "avanzado" ------------------------------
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

  -- 3) Diagnóstico IA completo -----------------------------------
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

  -- 4) Progreso "avanzado" (usuario a mitad de camino) ------------
  INSERT INTO public.user_progress (
    user_id, module_id, status, completion_percentage,
    lessons_completed, action_response, last_accessed, updated_at
  ) VALUES
    -- finance-1: curso completo
    (v_uid, 'finance-1', 'completed', 100,
     ARRAY['lesson-1','lesson-2','lesson-3','lesson-4','lesson-5']::text[],
     '{"cashFlow":"Separé caja y utilidad en cuentas distintas y proyecté 13 semanas","budget":"Presupuesto mensual por categoría creado","margin":"Margen por producto calculado: café tostado 68%, bebidas 74%"}',
     v_now - interval '12 days', v_now - interval '12 days'),
    -- sales-1: curso en curso (60%)
    (v_uid, 'sales-1', 'in_progress', 60,
     ARRAY['lesson-1','lesson-2','lesson-3']::text[],
     NULL,
     v_now - interval '2 days', v_now - interval '2 days'),
    -- marketing-1: curso completo
    (v_uid, 'marketing-1', 'completed', 100,
     ARRAY['lesson-1','lesson-2','lesson-3','lesson-4','lesson-5']::text[],
     '{"channels":"Instagram orgánico + Google Maps, CAC medido en $8.400 por cliente nuevo","loyalty":"Programa de sellos digital con WhatsApp Business"}',
     v_now - interval '9 days', v_now - interval '9 days'),
    -- operations-1: apenas iniciado
    (v_uid, 'operations-1', 'in_progress', 20,
     ARRAY['lesson-1']::text[],
     NULL,
     v_now - interval '1 day', v_now - interval '1 day'),
    -- finance-lab: taller + simulador completados
    (v_uid, 'finance-lab', 'completed', 100,
     ARRAY['taller','simulador']::text[],
     NULL,
     v_now - interval '11 days', v_now - interval '11 days'),
    -- sales-lab: solo taller hecho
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

END $$;
