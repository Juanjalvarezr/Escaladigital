-- SQL FINAL CONSOLIDADO — Escala Digital (cuenta Supabase nueva)
-- Orden canónico: sql-listo-nueva-cuenta/LEEME.md
-- Archivos incluidos: 20


-- ===== 20260908000000_data_architecture_normalization.sql =====

-- Escala Digital - normalizacion aditiva de arquitectura de datos.
-- Esta migracion no elimina ni renombra columnas existentes.

-- users.id ya es el identificador de negocio usado por la app. Esta columna
-- permite vincularlo explicitamente con auth.users sin cambiar el ID existente.
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS auth_user_id UUID;

UPDATE public.users AS u
SET auth_user_id = u.id
WHERE u.auth_user_id IS NULL
  AND EXISTS (
    SELECT 1
    FROM auth.users AS au
    WHERE au.id = u.id
  );

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_auth_user_id
  ON public.users(auth_user_id)
  WHERE auth_user_id IS NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'users_auth_user_id_fkey'
      AND conrelid = 'public.users'::regclass
  ) THEN
    ALTER TABLE public.users
      ADD CONSTRAINT users_auth_user_id_fkey
      FOREIGN KEY (auth_user_id) REFERENCES auth.users(id) ON DELETE SET NULL;
  END IF;
END
$$;

-- Perfil empresarial estructurado. profile_json se mantiene como respaldo de
-- atributos que aun no tienen una columna normalizada.
CREATE TABLE IF NOT EXISTS public.company_profiles (
  company_id UUID PRIMARY KEY REFERENCES public.companies(id) ON DELETE CASCADE,
  legal_name TEXT,
  industry TEXT,
  company_size TEXT,
  country_code TEXT,
  city TEXT,
  website TEXT,
  business_model TEXT,
  description TEXT,
  primary_challenge TEXT,
  goals JSONB NOT NULL DEFAULT '[]'::jsonb,
  profile_version INTEGER NOT NULL DEFAULT 1 CHECK (profile_version > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Eventos de aprendizaje: los IDs de contenido siguen siendo las claves
-- estables actuales (por ejemplo, management-module-1); el evento tiene UUID.
CREATE TABLE IF NOT EXISTS public.learning_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL,
  module_key TEXT,
  lesson_key TEXT,
  quiz_key TEXT,
  session_id TEXT,
  event_properties JSONB NOT NULL DEFAULT '{}'::jsonb,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (module_key IS NOT NULL OR lesson_key IS NOT NULL OR quiz_key IS NOT NULL)
);

-- Procesos de negocio normalizados por empresa. process_key permite importar
-- o sincronizar procesos sin depender de nombres visibles.
CREATE TABLE IF NOT EXISTS public.business_processes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  process_key TEXT NOT NULL,
  name TEXT NOT NULL,
  area_key TEXT,
  description TEXT,
  owner_user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('draft', 'active', 'paused', 'archived')),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (company_id, process_key)
);

-- Acciones de ejecucion asociadas a un proceso y a un horizonte 30/60/90.
CREATE TABLE IF NOT EXISTS public.business_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  process_id UUID REFERENCES public.business_processes(id) ON DELETE SET NULL,
  owner_user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  horizon_days INTEGER NOT NULL CHECK (horizon_days IN (30, 60, 90)),
  action_key TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'planned'
    CHECK (status IN ('planned', 'in_progress', 'done', 'cancelled')),
  due_on DATE,
  completed_at TIMESTAMPTZ,
  sort_order INTEGER NOT NULL DEFAULT 0,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (company_id, action_key)
);

CREATE INDEX IF NOT EXISTS idx_learning_events_company_occurred
  ON public.learning_events(company_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_learning_events_user_occurred
  ON public.learning_events(user_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_business_processes_company_status
  ON public.business_processes(company_id, status);
CREATE INDEX IF NOT EXISTS idx_business_actions_company_horizon
  ON public.business_actions(company_id, horizon_days, sort_order);
CREATE INDEX IF NOT EXISTS idx_business_actions_process
  ON public.business_actions(process_id);

ALTER TABLE public.company_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_processes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_actions ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'company_profiles' AND policyname = 'Members can view company profile') THEN
    CREATE POLICY "Members can view company profile" ON public.company_profiles
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = company_profiles.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'company_profiles' AND policyname = 'Owners/admins can manage company profile') THEN
    CREATE POLICY "Owners/admins can manage company profile" ON public.company_profiles
      FOR ALL USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = company_profiles.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      ) WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = company_profiles.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'learning_events' AND policyname = 'Members can insert learning events') THEN
    CREATE POLICY "Members can insert learning events" ON public.learning_events
      FOR INSERT WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = learning_events.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'learning_events' AND policyname = 'Owners/admins can view learning events') THEN
    CREATE POLICY "Owners/admins can view learning events" ON public.learning_events
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = learning_events.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'business_processes' AND policyname = 'Members can view business processes') THEN
    CREATE POLICY "Members can view business processes" ON public.business_processes
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = business_processes.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'business_processes' AND policyname = 'Owners/admins can manage business processes') THEN
    CREATE POLICY "Owners/admins can manage business processes" ON public.business_processes
      FOR ALL USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = business_processes.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      ) WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = business_processes.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'business_actions' AND policyname = 'Members can view business actions') THEN
    CREATE POLICY "Members can view business actions" ON public.business_actions
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = business_actions.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'business_actions' AND policyname = 'Owners/admins can manage business actions') THEN
    CREATE POLICY "Owners/admins can manage business actions" ON public.business_actions
      FOR ALL USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = business_actions.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      ) WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = business_actions.company_id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      );
  END IF;
END
$$;


-- ===== 20260908005000_v1_core_foundation.sql =====

-- V1 core foundation. Safe to run after either historical schema script.
-- It creates the company model required by the normalized migrations.

CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  industry TEXT,
  profile_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  profile_version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  display_name TEXT,
  company TEXT,
  industry TEXT,
  interests TEXT[],
  default_company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.company_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'member')),
  areas TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (company_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_users_default_company
  ON public.users(default_company_id);
CREATE INDEX IF NOT EXISTS idx_company_members_company_user
  ON public.company_members(company_id, user_id);

ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_members ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can view own account') THEN
    CREATE POLICY "Users can view own account" ON public.users
      FOR SELECT USING (id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can create own account') THEN
    CREATE POLICY "Users can create own account" ON public.users
      FOR INSERT WITH CHECK (id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can update own account') THEN
    CREATE POLICY "Users can update own account" ON public.users
      FOR UPDATE USING (id = auth.uid()) WITH CHECK (id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'companies' AND policyname = 'Authenticated users can create companies') THEN
    CREATE POLICY "Authenticated users can create companies" ON public.companies
      FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'companies' AND policyname = 'Members can view companies') THEN
    CREATE POLICY "Members can view companies" ON public.companies
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = companies.id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'companies' AND policyname = 'Owners can update companies') THEN
    CREATE POLICY "Owners can update companies" ON public.companies
      FOR UPDATE USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = companies.id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      ) WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = companies.id
            AND cm.user_id = auth.uid()
            AND cm.role IN ('owner', 'admin')
        )
      );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'company_members' AND policyname = 'Members can view memberships') THEN
    CREATE POLICY "Members can view memberships" ON public.company_members
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members own_membership
          WHERE own_membership.company_id = company_members.company_id
            AND own_membership.user_id = auth.uid()
        )
      );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'company_members' AND policyname = 'Users can create own owner membership') THEN
    CREATE POLICY "Users can create own owner membership" ON public.company_members
      FOR INSERT WITH CHECK (user_id = auth.uid() AND role = 'owner');
  END IF;
END
$$;


-- ===== 20260908010000_process_academy_company_plan.sql =====

-- Canonical company-level persistence for the process academy.
CREATE TABLE IF NOT EXISTS public.process_academy_plans (
  company_id UUID PRIMARY KEY REFERENCES public.companies(id) ON DELETE CASCADE,
  plan JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.process_academy_plans ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'process_academy_plans'
      AND policyname = 'Members can view company academy plan'
  ) THEN
    CREATE POLICY "Members can view company academy plan"
      ON public.process_academy_plans
      FOR SELECT USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = process_academy_plans.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'process_academy_plans'
      AND policyname = 'Members can manage company academy plan'
  ) THEN
    CREATE POLICY "Members can manage company academy plan"
      ON public.process_academy_plans
      FOR ALL USING (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = process_academy_plans.company_id
            AND cm.user_id = auth.uid()
        )
      ) WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = process_academy_plans.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;
END
$$;


-- ===== 20260908020000_learning_events_hardening.sql =====

-- Hardening for additive learning-event instrumentation.
-- Existing event columns and rows remain unchanged.

CREATE INDEX IF NOT EXISTS idx_learning_events_type_occurred
  ON public.learning_events(event_type, occurred_at DESC);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'learning_events_event_type_not_blank'
      AND conrelid = 'public.learning_events'::regclass
  ) THEN
    ALTER TABLE public.learning_events
      ADD CONSTRAINT learning_events_event_type_not_blank
      CHECK (length(btrim(event_type)) > 0) NOT VALID;
  END IF;
END
$$;

ALTER TABLE public.learning_events ENABLE ROW LEVEL SECURITY;

-- Diagnostic and action events do not always have a content key. Replace the
-- original content-only check so the events emitted by the app are persistable.
DO $$
DECLARE
  constraint_name TEXT;
BEGIN
  FOR constraint_name IN
    SELECT c.conname
    FROM pg_constraint c
    WHERE c.conrelid = 'public.learning_events'::regclass
      AND c.contype = 'c'
      AND pg_get_constraintdef(c.oid) LIKE '%module_key IS NOT NULL%'
  LOOP
    EXECUTE format(
      'ALTER TABLE public.learning_events DROP CONSTRAINT %I',
      constraint_name
    );
  END LOOP;
END
$$;

ALTER TABLE public.learning_events
  ADD CONSTRAINT learning_events_content_key_check
  CHECK (
    event_type IN ('diagnostic_completed', 'action_completed')
    OR module_key IS NOT NULL
    OR lesson_key IS NOT NULL
    OR quiz_key IS NOT NULL
  ) NOT VALID;

-- Keep the existing membership boundary and prevent a member from attributing
-- an event to another authenticated user. NULL remains valid for anonymous
-- event producers that have no user profile yet.
DROP POLICY IF EXISTS "Members can insert learning events" ON public.learning_events;
CREATE POLICY "Members can insert learning events"
  ON public.learning_events
  FOR INSERT
  WITH CHECK (
    (user_id IS NULL OR user_id = auth.uid())
    AND EXISTS (
      SELECT 1
      FROM public.company_members cm
      WHERE cm.company_id = learning_events.company_id
        AND cm.user_id = auth.uid()
    )
  );


-- ===== 20260908030000_v1_legacy_compatibility.sql =====

-- V1 compatibility layer for tables still used by the React application.
-- Run after database-complete.sql and before the numbered architecture migrations.

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  company TEXT,
  industry TEXT,
  role TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
  language TEXT NOT NULL DEFAULT 'es',
  theme TEXT NOT NULL DEFAULT 'light',
  daily_goal_minutes INTEGER NOT NULL DEFAULT 30,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  module_id TEXT,
  lesson_id TEXT,
  quiz_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  session_duration_minutes INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.module_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module TEXT NOT NULL,
  checked JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.business_areas (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.modules (
  id TEXT PRIMARY KEY,
  area_id TEXT REFERENCES public.business_areas(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  difficulty TEXT NOT NULL DEFAULT 'beginner',
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.lessons (
  id TEXT PRIMARY KEY,
  module_id TEXT REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  type TEXT NOT NULL DEFAULT 'lesson',
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_required BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.quizzes (
  id TEXT PRIMARY KEY,
  module_id TEXT REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  passing_score INTEGER NOT NULL DEFAULT 70,
  time_limit_minutes INTEGER NOT NULL DEFAULT 30,
  attempts_allowed INTEGER NOT NULL DEFAULT 3,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users manage own profile') THEN
    CREATE POLICY "Users manage own profile" ON public.profiles
      FOR ALL USING (id = auth.uid()) WITH CHECK (id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_settings' AND policyname = 'Users manage own settings') THEN
    CREATE POLICY "Users manage own settings" ON public.user_settings
      FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_analytics' AND policyname = 'Users manage own analytics') THEN
    CREATE POLICY "Users manage own analytics" ON public.user_analytics
      FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'module_feedback' AND policyname = 'Users manage own module feedback') THEN
    CREATE POLICY "Users manage own module feedback" ON public.module_feedback
      FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'business_areas' AND policyname = 'Authenticated users view business areas') THEN
    CREATE POLICY "Authenticated users view business areas" ON public.business_areas
      FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'modules' AND policyname = 'Authenticated users view modules') THEN
    CREATE POLICY "Authenticated users view modules" ON public.modules
      FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'lessons' AND policyname = 'Authenticated users view lessons') THEN
    CREATE POLICY "Authenticated users view lessons" ON public.lessons
      FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'quizzes' AND policyname = 'Authenticated users view quizzes') THEN
    CREATE POLICY "Authenticated users view quizzes" ON public.quizzes
      FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS idx_user_analytics_user_created
  ON public.user_analytics(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_module_feedback_module_created
  ON public.module_feedback(module, created_at DESC);


-- ===== 20260908040000_auth_profile_trigger.sql =====

-- Create the application profile when an auth user is created.
-- This also works when email confirmation delays the client session.

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.users (
    id,
    email,
    display_name,
    company,
    industry,
    interests
  )
  VALUES (
    NEW.id,
    NEW.email,
    NULLIF(NEW.raw_user_meta_data ->> 'display_name', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'company', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'industry', ''),
    CASE
      WHEN jsonb_typeof(NEW.raw_user_meta_data -> 'interests') = 'array'
      THEN ARRAY(
        SELECT jsonb_array_elements_text(NEW.raw_user_meta_data -> 'interests')
      )
      ELSE '{}'
    END
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    display_name = COALESCE(EXCLUDED.display_name, public.users.display_name),
    company = COALESCE(EXCLUDED.company, public.users.company),
    industry = COALESCE(EXCLUDED.industry, public.users.industry),
    interests = CASE
      WHEN cardinality(EXCLUDED.interests) > 0 THEN EXCLUDED.interests
      ELSE public.users.interests
    END;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();


-- ===== 20260908050000_company_invitations.sql =====

-- Company invitations and membership onboarding for the V1 multi-company flow.

CREATE TABLE IF NOT EXISTS public.company_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'member')),
  areas TEXT[] NOT NULL DEFAULT '{}',
  token UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  invited_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'revoked')),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '7 days'),
  accepted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_company_invitations_company_status
  ON public.company_invitations(company_id, status);
CREATE INDEX IF NOT EXISTS idx_company_invitations_token
  ON public.company_invitations(token);

ALTER TABLE public.company_invitations ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.create_company_invitation(
  p_company_id UUID,
  p_email TEXT,
  p_role TEXT DEFAULT 'member',
  p_areas TEXT[] DEFAULT '{}'
)
RETURNS TABLE (invitation_id UUID, invitation_token UUID, expires_at TIMESTAMPTZ)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  normalized_email TEXT := lower(trim(p_email));
  new_invitation public.company_invitations;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.company_members
    WHERE company_id = p_company_id
      AND user_id = auth.uid()
      AND role IN ('owner', 'admin')
  ) THEN
    RAISE EXCEPTION 'No tienes permisos para invitar miembros a esta empresa';
  END IF;

  IF normalized_email = '' OR position('@' IN normalized_email) < 2 THEN
    RAISE EXCEPTION 'El correo de invitación no es válido';
  END IF;

  IF p_role NOT IN ('admin', 'member') THEN
    RAISE EXCEPTION 'El rol de invitación no es válido';
  END IF;

  UPDATE public.company_invitations
  SET status = 'revoked'
  WHERE company_id = p_company_id
    AND lower(email) = normalized_email
    AND status = 'pending';

  INSERT INTO public.company_invitations (company_id, email, role, areas, invited_by)
  VALUES (p_company_id, normalized_email, p_role, COALESCE(p_areas, '{}'), auth.uid())
  RETURNING * INTO new_invitation;

  RETURN QUERY SELECT new_invitation.id, new_invitation.token, new_invitation.expires_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.claim_company_invitation(p_token UUID)
RETURNS TABLE (company_id UUID, company_name TEXT, role TEXT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  invitation public.company_invitations;
  current_email TEXT := lower(COALESCE(auth.jwt() ->> 'email', ''));
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Debes iniciar sesión para aceptar una invitación';
  END IF;

  SELECT * INTO invitation
  FROM public.company_invitations
  WHERE token = p_token
    AND status = 'pending'
    AND expires_at > NOW()
  FOR UPDATE;

  IF invitation.id IS NULL THEN
    RAISE EXCEPTION 'La invitación no existe, expiró o ya fue utilizada';
  END IF;

  IF invitation.email <> current_email THEN
    RAISE EXCEPTION 'La invitación fue creada para otro correo electrónico';
  END IF;

  INSERT INTO public.company_members (company_id, user_id, role, areas)
  VALUES (invitation.company_id, auth.uid(), invitation.role, invitation.areas)
  ON CONFLICT (company_id, user_id) DO NOTHING;

  UPDATE public.users
  SET default_company_id = COALESCE(default_company_id, invitation.company_id)
  WHERE id = auth.uid();

  UPDATE public.company_invitations
  SET status = 'accepted', accepted_at = NOW()
  WHERE id = invitation.id;

  RETURN QUERY
  SELECT c.id, c.name, invitation.role
  FROM public.companies c
  WHERE c.id = invitation.company_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.list_company_members(p_company_id UUID)
RETURNS TABLE (
  user_id UUID,
  display_name TEXT,
  email TEXT,
  role TEXT,
  areas TEXT[],
  joined_at TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT u.id, COALESCE(u.display_name, u.email), u.email, cm.role, cm.areas, cm.created_at
  FROM public.company_members cm
  JOIN public.users u ON u.id = cm.user_id
  WHERE cm.company_id = p_company_id
    AND EXISTS (
      SELECT 1 FROM public.company_members viewer
      WHERE viewer.company_id = p_company_id AND viewer.user_id = auth.uid()
    )
  ORDER BY cm.created_at;
$$;

REVOKE ALL ON FUNCTION public.create_company_invitation(UUID, TEXT, TEXT, TEXT[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_company_invitation(UUID, TEXT, TEXT, TEXT[]) TO authenticated;
REVOKE ALL ON FUNCTION public.claim_company_invitation(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_company_invitation(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.list_company_members(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.list_company_members(UUID) TO authenticated;


-- ===== 20260908060000_product_hardening.sql =====

-- Product hardening: plans, seat limits, member management and auditability.
-- Additive migration; it does not remove or rename existing V1 objects.

ALTER TABLE public.companies
  ADD COLUMN IF NOT EXISTS plan_key TEXT NOT NULL DEFAULT 'starter'
    CHECK (plan_key IN ('starter', 'team', 'business', 'custom')),
  ADD COLUMN IF NOT EXISTS seat_limit INTEGER NOT NULL DEFAULT 5
    CHECK (seat_limit > 0),
  ADD COLUMN IF NOT EXISTS subscription_status TEXT NOT NULL DEFAULT 'active'
    CHECK (subscription_status IN ('trialing', 'active', 'paused', 'canceled'));

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
  actor_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.platform_admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.platform_admins ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.get_platform_summary()
RETURNS TABLE (
  company_count BIGINT,
  user_count BIGINT,
  active_company_count BIGINT,
  event_count_30d BIGINT
)
LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$
  SELECT
    (SELECT COUNT(*) FROM public.companies),
    (SELECT COUNT(*) FROM public.users),
    (SELECT COUNT(*) FROM public.companies WHERE subscription_status IN ('trialing', 'active')),
    (SELECT COUNT(*) FROM public.learning_events WHERE occurred_at >= NOW() - INTERVAL '30 days')
  WHERE EXISTS (SELECT 1 FROM public.platform_admins WHERE user_id = auth.uid());
$$;

CREATE INDEX IF NOT EXISTS idx_audit_logs_company_created
  ON public.audit_logs(company_id, created_at DESC);
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.write_company_audit(
  p_company_id UUID,
  p_action TEXT,
  p_target_user_id UUID DEFAULT NULL,
  p_metadata JSONB DEFAULT '{}'::jsonb
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.company_members
    WHERE company_id = p_company_id AND user_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'No tienes acceso a esta empresa';
  END IF;
  INSERT INTO public.audit_logs(company_id, actor_user_id, action, target_user_id, metadata)
  VALUES (p_company_id, auth.uid(), p_action, p_target_user_id, COALESCE(p_metadata, '{}'::jsonb));
END;
$$;

CREATE OR REPLACE FUNCTION public.create_company_invitation(
  p_company_id UUID,
  p_email TEXT,
  p_role TEXT DEFAULT 'member',
  p_areas TEXT[] DEFAULT '{}'
)
RETURNS TABLE (invitation_id UUID, invitation_token UUID, expires_at TIMESTAMPTZ)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  normalized_email TEXT := lower(trim(p_email));
  new_invitation public.company_invitations;
  current_seats INTEGER;
  max_seats INTEGER;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.company_members
    WHERE company_id = p_company_id AND user_id = auth.uid() AND role IN ('owner', 'admin')
  ) THEN
    RAISE EXCEPTION 'No tienes permisos para invitar miembros a esta empresa';
  END IF;
  IF normalized_email = '' OR position('@' IN normalized_email) < 2 THEN
    RAISE EXCEPTION 'El correo de invitación no es válido';
  END IF;
  IF p_role NOT IN ('admin', 'member') THEN
    RAISE EXCEPTION 'El rol de invitación no es válido';
  END IF;

  SELECT seat_limit INTO max_seats FROM public.companies WHERE id = p_company_id;
  SELECT COUNT(*)::INTEGER INTO current_seats FROM public.company_members WHERE company_id = p_company_id;
  current_seats := current_seats + (
    SELECT COUNT(*)::INTEGER FROM public.company_invitations
    WHERE company_id = p_company_id AND status = 'pending' AND expires_at > NOW()
  );
  IF current_seats >= COALESCE(max_seats, 5) THEN
    RAISE EXCEPTION 'Has alcanzado el límite de personas de tu plan';
  END IF;

  UPDATE public.company_invitations
  SET status = 'revoked'
  WHERE company_id = p_company_id AND lower(email) = normalized_email AND status = 'pending';

  INSERT INTO public.company_invitations (company_id, email, role, areas, invited_by)
  VALUES (p_company_id, normalized_email, p_role, COALESCE(p_areas, '{}'), auth.uid())
  RETURNING * INTO new_invitation;

  INSERT INTO public.audit_logs(company_id, actor_user_id, action, metadata)
  VALUES (p_company_id, auth.uid(), 'invitation.created',
    jsonb_build_object('email', normalized_email, 'role', p_role));
  RETURN QUERY SELECT new_invitation.id, new_invitation.token, new_invitation.expires_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.list_company_invitations(p_company_id UUID)
RETURNS TABLE (invitation_id UUID, email TEXT, role TEXT, status TEXT, expires_at TIMESTAMPTZ, created_at TIMESTAMPTZ)
LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$
  SELECT i.id, i.email, i.role, i.status, i.expires_at, i.created_at
  FROM public.company_invitations i
  WHERE i.company_id = p_company_id
    AND EXISTS (SELECT 1 FROM public.company_members m
                WHERE m.company_id = p_company_id AND m.user_id = auth.uid() AND m.role IN ('owner', 'admin'))
  ORDER BY i.created_at DESC;
$$;

CREATE OR REPLACE FUNCTION public.revoke_company_invitation(p_invitation_id UUID)
RETURNS VOID
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE invitation public.company_invitations;
BEGIN
  SELECT * INTO invitation FROM public.company_invitations WHERE id = p_invitation_id FOR UPDATE;
  IF invitation.id IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.company_members WHERE company_id = invitation.company_id
      AND user_id = auth.uid() AND role IN ('owner', 'admin')
  ) THEN
    RAISE EXCEPTION 'No tienes permisos para revocar esta invitación';
  END IF;
  UPDATE public.company_invitations SET status = 'revoked' WHERE id = p_invitation_id AND status = 'pending';
  INSERT INTO public.audit_logs(company_id, actor_user_id, action, metadata)
  VALUES (invitation.company_id, auth.uid(), 'invitation.revoked', jsonb_build_object('invitation_id', p_invitation_id));
END;
$$;

CREATE OR REPLACE FUNCTION public.update_company_member_role(p_company_id UUID, p_user_id UUID, p_role TEXT)
RETURNS VOID
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF p_role NOT IN ('admin', 'member') OR NOT EXISTS (
    SELECT 1 FROM public.company_members WHERE company_id = p_company_id AND user_id = auth.uid() AND role = 'owner'
  ) THEN
    RAISE EXCEPTION 'Solo el propietario puede cambiar roles a este nivel';
  END IF;
  IF p_user_id = auth.uid() OR NOT EXISTS (
    SELECT 1 FROM public.company_members WHERE company_id = p_company_id AND user_id = p_user_id
  ) THEN
    RAISE EXCEPTION 'El miembro no es válido para esta operación';
  END IF;
  UPDATE public.company_members SET role = p_role WHERE company_id = p_company_id AND user_id = p_user_id AND role <> 'owner';
  INSERT INTO public.audit_logs(company_id, actor_user_id, action, target_user_id, metadata)
  VALUES (p_company_id, auth.uid(), 'member.role_updated', p_user_id, jsonb_build_object('role', p_role));
END;
$$;

CREATE OR REPLACE FUNCTION public.remove_company_member(p_company_id UUID, p_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF p_user_id = auth.uid() OR NOT EXISTS (
    SELECT 1 FROM public.company_members WHERE company_id = p_company_id AND user_id = auth.uid() AND role = 'owner'
  ) OR NOT EXISTS (
    SELECT 1 FROM public.company_members WHERE company_id = p_company_id AND user_id = p_user_id AND role <> 'owner'
  ) THEN
    RAISE EXCEPTION 'No tienes permisos para retirar este miembro';
  END IF;
  DELETE FROM public.company_members WHERE company_id = p_company_id AND user_id = p_user_id;
  INSERT INTO public.audit_logs(company_id, actor_user_id, action, target_user_id)
  VALUES (p_company_id, auth.uid(), 'member.removed', p_user_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.get_company_team_metrics(p_company_id UUID)
RETURNS TABLE (
  member_count BIGINT,
  active_members BIGINT,
  pending_invitations BIGINT,
  completed_events BIGINT,
  completed_actions BIGINT
)
LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$
  SELECT
    (SELECT COUNT(*) FROM public.company_members WHERE company_id = p_company_id),
    (SELECT COUNT(DISTINCT user_id) FROM public.learning_events
      WHERE company_id = p_company_id AND occurred_at >= NOW() - INTERVAL '30 days'),
    (SELECT COUNT(*) FROM public.company_invitations
      WHERE company_id = p_company_id AND status = 'pending' AND expires_at > NOW()),
    (SELECT COUNT(*) FROM public.learning_events
      WHERE company_id = p_company_id AND event_type IN ('lesson_completed', 'quiz_completed')),
    (SELECT COUNT(*) FROM public.learning_events
      WHERE company_id = p_company_id AND event_type = 'action_completed')
  WHERE EXISTS (SELECT 1 FROM public.company_members WHERE company_id = p_company_id AND user_id = auth.uid() AND role IN ('owner', 'admin'));
$$;

REVOKE ALL ON FUNCTION public.list_company_invitations(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.list_company_invitations(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.revoke_company_invitation(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.revoke_company_invitation(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.update_company_member_role(UUID, UUID, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_company_member_role(UUID, UUID, TEXT) TO authenticated;
REVOKE ALL ON FUNCTION public.remove_company_member(UUID, UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.remove_company_member(UUID, UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.get_company_team_metrics(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_company_team_metrics(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.get_platform_summary() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_platform_summary() TO authenticated;


-- ===== 20260908070000_platform_admin_insights.sql =====

-- Read-only platform insights for users explicitly listed in platform_admins.

CREATE OR REPLACE FUNCTION public.get_platform_companies()
RETURNS TABLE (
  company_id UUID,
  company_name TEXT,
  plan_key TEXT,
  seat_limit INTEGER,
  subscription_status TEXT,
  member_count BIGINT,
  pending_invitations BIGINT,
  active_members_30d BIGINT,
  last_activity TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    c.id,
    c.name,
    c.plan_key,
    c.seat_limit,
    c.subscription_status,
    (SELECT COUNT(*) FROM public.company_members cm WHERE cm.company_id = c.id),
    (SELECT COUNT(*) FROM public.company_invitations ci
      WHERE ci.company_id = c.id AND ci.status = 'pending' AND ci.expires_at > NOW()),
    (SELECT COUNT(DISTINCT le.user_id) FROM public.learning_events le
      WHERE le.company_id = c.id AND le.occurred_at >= NOW() - INTERVAL '30 days'),
    (SELECT MAX(le.occurred_at) FROM public.learning_events le WHERE le.company_id = c.id)
  FROM public.companies c
  WHERE EXISTS (SELECT 1 FROM public.platform_admins pa WHERE pa.user_id = auth.uid())
  ORDER BY c.created_at DESC;
$$;

CREATE OR REPLACE FUNCTION public.get_platform_activity()
RETURNS TABLE (
  action TEXT,
  company_id UUID,
  actor_user_id UUID,
  created_at TIMESTAMPTZ,
  metadata JSONB
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT al.action, al.company_id, al.actor_user_id, al.created_at, al.metadata
  FROM public.audit_logs al
  WHERE EXISTS (SELECT 1 FROM public.platform_admins pa WHERE pa.user_id = auth.uid())
  ORDER BY al.created_at DESC
  LIMIT 25;
$$;

REVOKE ALL ON FUNCTION public.get_platform_companies() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_platform_companies() TO authenticated;
REVOKE ALL ON FUNCTION public.get_platform_activity() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_platform_activity() TO authenticated;

CREATE OR REPLACE FUNCTION public.get_platform_content_metrics()
RETURNS TABLE (
  modules_count BIGINT,
  lessons_count BIGINT,
  quizzes_count BIGINT,
  processes_count BIGINT,
  actions_completed_count BIGINT,
  diagnostics_count BIGINT
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    (SELECT COUNT(*) FROM public.modules),
    (SELECT COUNT(*) FROM public.lessons),
    (SELECT COUNT(*) FROM public.quizzes),
    (SELECT COUNT(*) FROM public.business_processes),
    (SELECT COUNT(*) FROM public.learning_events WHERE event_type = 'action_completed'),
    (SELECT COUNT(*) FROM public.user_diagnostics)
  WHERE EXISTS (SELECT 1 FROM public.platform_admins pa WHERE pa.user_id = auth.uid());
$$;

DROP FUNCTION IF EXISTS public.get_platform_companies();

CREATE OR REPLACE FUNCTION public.get_platform_companies()
RETURNS TABLE (
  company_id UUID,
  company_name TEXT,
  plan_key TEXT,
  seat_limit INTEGER,
  subscription_status TEXT,
  member_count BIGINT,
  pending_invitations BIGINT,
  active_members_30d BIGINT,
  progress_percent NUMERIC,
  completed_lessons BIGINT,
  completed_actions BIGINT,
  last_activity TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    c.id,
    c.name,
    c.plan_key,
    c.seat_limit,
    c.subscription_status,
    (SELECT COUNT(*) FROM public.company_members cm WHERE cm.company_id = c.id),
    (SELECT COUNT(*) FROM public.company_invitations ci
      WHERE ci.company_id = c.id AND ci.status = 'pending' AND ci.expires_at > NOW()),
    (SELECT COUNT(DISTINCT le.user_id) FROM public.learning_events le
      WHERE le.company_id = c.id AND le.occurred_at >= NOW() - INTERVAL '30 days'),
    COALESCE((SELECT ROUND(AVG(up.completion_percentage), 0)
      FROM public.user_progress up
      JOIN public.company_members cm ON cm.user_id = up.user_id
      WHERE cm.company_id = c.id), 0),
    (SELECT COUNT(*) FROM public.learning_events le
      WHERE le.company_id = c.id AND le.event_type = 'lesson_completed'),
    (SELECT COUNT(*) FROM public.learning_events le
      WHERE le.company_id = c.id AND le.event_type = 'action_completed'),
    (SELECT MAX(le.occurred_at) FROM public.learning_events le WHERE le.company_id = c.id)
  FROM public.companies c
  WHERE EXISTS (SELECT 1 FROM public.platform_admins pa WHERE pa.user_id = auth.uid())
  ORDER BY c.created_at DESC;
$$;

REVOKE ALL ON FUNCTION public.get_platform_content_metrics() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_platform_content_metrics() TO authenticated;


-- ===== 20260925_ai_knowledge_repository.sql =====

-- Tabla para la Librería Mayor de Conocimientos IA
CREATE TABLE IF NOT EXISTS public.ai_knowledge_repository (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  niche TEXT NOT NULL DEFAULT 'General',
  area_id TEXT NOT NULL DEFAULT 'management',
  summary TEXT,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  quizzes JSONB DEFAULT '[]'::jsonb,
  times_generated INT DEFAULT 1,
  times_completed INT DEFAULT 0,
  rating_score NUMERIC(3,2) DEFAULT 5.0,
  source TEXT DEFAULT 'ai_generated',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Políticas RLS para lectura pública y escritura autenticada
ALTER TABLE public.ai_knowledge_repository ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir lectura publica de la libreria de conocimientos"
  ON public.ai_knowledge_repository FOR SELECT
  USING (true);

CREATE POLICY "Permitir insercion autenticada en la libreria"
  ON public.ai_knowledge_repository FOR INSERT
  WITH CHECK (true);

-- Indices para búsqueda rápida por nicho y área
CREATE INDEX IF NOT EXISTS idx_ai_knowledge_niche ON public.ai_knowledge_repository(niche);
CREATE INDEX IF NOT EXISTS idx_ai_knowledge_area ON public.ai_knowledge_repository(area_id);


-- ===== 20261007000000_guest_journey_persistence.sql =====

CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  completion_percentage INTEGER NOT NULL DEFAULT 0 CHECK (completion_percentage BETWEEN 0 AND 100),
  quiz_score INTEGER,
  lessons_completed TEXT[] NOT NULL DEFAULT '{}',
  last_accessed TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, module_id)
);

CREATE TABLE IF NOT EXISTS public.user_diagnostics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  business_type TEXT NOT NULL,
  main_challenge TEXT NOT NULL,
  business_description TEXT NOT NULL,
  scalability_roadmap JSONB NOT NULL DEFAULT '[]'::jsonb,
  recommended_modules TEXT[] NOT NULL DEFAULT '{}',
  executive_summary TEXT,
  generation_source TEXT NOT NULL DEFAULT 'ai' CHECK (generation_source IN ('ai', 'fallback')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS employees_count TEXT,
  ADD COLUMN IF NOT EXISTS business_description TEXT,
  ADD COLUMN IF NOT EXISTS goals TEXT,
  ADD COLUMN IF NOT EXISTS main_challenge TEXT;

ALTER TABLE public.user_diagnostics
  ADD COLUMN IF NOT EXISTS executive_summary TEXT,
  ADD COLUMN IF NOT EXISTS generation_source TEXT NOT NULL DEFAULT 'ai';

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_diagnostics ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_user_diagnostics_latest
  ON public.user_diagnostics(user_id, created_at DESC);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'user_progress' AND policyname = 'Users manage own learning progress'
  ) THEN
    CREATE POLICY "Users manage own learning progress" ON public.user_progress
      FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'user_diagnostics' AND policyname = 'Users manage own diagnostics v2'
  ) THEN
    CREATE POLICY "Users manage own diagnostics v2" ON public.user_diagnostics
      FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;
END;
$$;


-- ===== 20261008000000_platform_admin_feedback.sql =====

CREATE OR REPLACE FUNCTION public.get_platform_feedback()
RETURNS TABLE (
  id UUID,
  user_id UUID,
  module TEXT,
  checked JSONB,
  created_at TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT mf.id, mf.user_id, mf.module, mf.checked, mf.created_at
  FROM public.module_feedback mf
  WHERE EXISTS (
    SELECT 1 FROM public.platform_admins pa WHERE pa.user_id = auth.uid()
  )
  ORDER BY mf.created_at DESC
  LIMIT 500;
$$;

REVOKE ALL ON FUNCTION public.get_platform_feedback() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_platform_feedback() TO authenticated;


-- ===== 20261008010000_guest_workshop_response.sql =====

ALTER TABLE public.user_progress
  ADD COLUMN IF NOT EXISTS action_response TEXT;


-- ===== 20261017000000_fix_rls_recursion_and_user_settings.sql =====

-- Migration: Fix RLS Infinite Recursion on company_members and create user_settings
-- Date: 2026-10-17

-- 1. Eliminar políticas recursivas previas en company_members y companies
DROP POLICY IF EXISTS "Members can view memberships" ON public.company_members;
DROP POLICY IF EXISTS "Members can view companies" ON public.companies;
DROP POLICY IF EXISTS "Owners can update companies" ON public.companies;

-- 2. Política limpia en company_members:
-- Cada usuario consulta directamente sus registros de membresía sin subqueries circulares.
-- (Para listar compañeros de equipo se usa la función RPC list_company_members existente)
CREATE POLICY "Members can view memberships" ON public.company_members
  FOR SELECT USING (user_id = auth.uid());

-- 3. Política en companies:
-- Permite ver las empresas a las cuales pertenece el usuario actual.
CREATE POLICY "Members can view companies" ON public.companies
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.company_members cm
      WHERE cm.company_id = companies.id
        AND cm.user_id = auth.uid()
    )
  );

-- 4. Política de actualización en companies para owners y admins
CREATE POLICY "Owners can update companies" ON public.companies
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.company_members cm
      WHERE cm.company_id = companies.id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('owner', 'admin')
    )
  ) WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.company_members cm
      WHERE cm.company_id = companies.id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('owner', 'admin')
    )
  );

-- 5. Tabla user_settings (si no fue creada previamente)
CREATE TABLE IF NOT EXISTS public.user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
  language TEXT NOT NULL DEFAULT 'es',
  theme TEXT NOT NULL DEFAULT 'dark',
  daily_goal_minutes INTEGER NOT NULL DEFAULT 30,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own settings" ON public.user_settings;
CREATE POLICY "Users manage own settings" ON public.user_settings
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);


-- ===== 20261028000000_platform_admin_rls_policies.sql =====

-- Admin panel direct queries fix
-- Ejecutar en SQL Editor de Supabase (xymfoqajotosdepudonh.supabase.co)

-- 1) Helper para verificar si el usuario autenticado es admin de plataforma
CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins pa WHERE pa.user_id = auth.uid()
  );
$$;

REVOKE ALL ON FUNCTION public.is_platform_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_platform_admin() TO authenticated;

-- 2) Políticas RLS para que el panel de admin pueda leer métricas
-- Si ya existen, se reemplazan.

-- users: recuento de usuarios
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'users' AND policyname = 'Platform admins can view users'
  ) THEN
    ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Platform admins can view users" ON public.users;
    ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

CREATE POLICY "Platform admins can view users"
ON public.users
FOR SELECT
TO authenticated
USING (public.is_platform_admin());

-- companies: listado de empresas para admin
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'companies' AND policyname = 'Platform admins can view companies'
  ) THEN
    ALTER TABLE public.companies DISABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Platform admins can view companies" ON public.companies;
    ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

CREATE POLICY "Platform admins can view companies"
ON public.companies
FOR SELECT
TO authenticated
USING (public.is_platform_admin());

-- analytics_events: actividad reciente
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'analytics_events' AND policyname = 'Platform admins can view analytics_events'
  ) THEN
    ALTER TABLE public.analytics_events DISABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Platform admins can view analytics_events" ON public.analytics_events;
    ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

CREATE POLICY "Platform admins can view analytics_events"
ON public.analytics_events
FOR SELECT
TO authenticated
USING (public.is_platform_admin());

-- user_diagnostics: recuento de diagnósticos
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'user_diagnostics' AND policyname = 'Platform admins can view user_diagnostics'
  ) THEN
    ALTER TABLE public.user_diagnostics DISABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Platform admins can view user_diagnostics" ON public.user_diagnostics;
    ALTER TABLE public.user_diagnostics ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

CREATE POLICY "Platform admins can view user_diagnostics"
ON public.user_diagnostics
FOR SELECT
TO authenticated
USING (public.is_platform_admin());

-- user_progress: recuento de progreso
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'user_progress' AND policyname = 'Platform admins can view user_progress'
  ) THEN
    ALTER TABLE public.user_progress DISABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Platform admins can view user_progress" ON public.user_progress;
    ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

CREATE POLICY "Platform admins can view user_progress"
ON public.user_progress
FOR SELECT
TO authenticated
USING (public.is_platform_admin());

-- platform_admins: permitir que el admin vea su propio registro
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'platform_admins' AND policyname = 'Admins can view own admin record'
  ) THEN
    ALTER TABLE public.platform_admins DISABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Admins can view own admin record" ON public.platform_admins;
    ALTER TABLE public.platform_admins ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

CREATE POLICY "Admins can view own admin record"
ON public.platform_admins
FOR SELECT
TO authenticated
USING (user_id = auth.uid());


-- ===== 20261028010000_analytics_and_tool_clicks.sql =====

-- Analytics events and tool clicks tracking for Escala Digital.
-- Safe to run multiple times.

CREATE TABLE IF NOT EXISTS public.analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  session_id TEXT,
  event_name TEXT NOT NULL,
  event_properties JSONB NOT NULL DEFAULT '{}'::jsonb,
  page_path TEXT,
  referrer TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.tool_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  tool_key TEXT NOT NULL,
  tool_url TEXT,
  source_type TEXT,
  source_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_analytics_events_company_created
  ON public.analytics_events(company_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tool_clicks_company_created
  ON public.tool_clicks(company_id, created_at DESC);

ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_clicks ENABLE ROW LEVEL SECURITY;

-- analytics_events: admin can view for platform insights; members can insert their own events
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'analytics_events' AND policyname = 'Platform admins can view analytics_events'
  ) THEN
    CREATE POLICY "Platform admins can view analytics_events"
      ON public.analytics_events FOR SELECT
      TO authenticated USING (public.is_platform_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'analytics_events' AND policyname = 'Members can insert analytics events'
  ) THEN
    CREATE POLICY "Members can insert analytics events"
      ON public.analytics_events FOR INSERT
      TO authenticated WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = analytics_events.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;
END
$$;

-- tool_clicks: admin can view for platform insights; members can insert their own clicks
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'tool_clicks' AND policyname = 'Platform admins can view tool_clicks'
  ) THEN
    CREATE POLICY "Platform admins can view tool_clicks"
      ON public.tool_clicks FOR SELECT
      TO authenticated USING (public.is_platform_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'tool_clicks' AND policyname = 'Members can insert tool clicks'
  ) THEN
    CREATE POLICY "Members can insert tool clicks"
      ON public.tool_clicks FOR INSERT
      TO authenticated WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.company_members cm
          WHERE cm.company_id = tool_clicks.company_id
            AND cm.user_id = auth.uid()
        )
      );
  END IF;
END
$$;


-- ===== 20261028020000_user_quizzes.sql =====

-- User quizzes persistence for Escala Digital.
CREATE TABLE IF NOT EXISTS public.user_quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, module_id)
);

CREATE INDEX IF NOT EXISTS idx_user_quizzes_user_module
  ON public.user_quizzes(user_id, module_id);

ALTER TABLE public.user_quizzes ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'user_quizzes' AND policyname = 'Users manage own quizzes'
  ) THEN
    CREATE POLICY "Users manage own quizzes"
      ON public.user_quizzes FOR ALL
      USING (auth.uid() = user_id)
      WITH CHECK (auth.uid() = user_id);
  END IF;
END
$$;


-- ===== 98_indexes.sql =====

-- Indices para escalabilidad (Escala Digital)
CREATE INDEX IF NOT EXISTS idx_company_members_company_user ON public.company_members(company_id, user_id);
CREATE INDEX IF NOT EXISTS idx_company_members_user ON public.company_members(user_id);
CREATE INDEX IF NOT EXISTS idx_user_diagnostics_user_created ON public.user_diagnostics(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_module ON public.user_progress(user_id, module_id);
EOF


-- ===== 99_verificacion.sql =====

-- V1 health check: execute in Supabase SQL Editor.

SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN (
    'users', 'companies', 'company_members',
    'user_diagnostics', 'user_progress', 'user_lessons', 'user_quizzes',
    'profiles', 'user_settings', 'module_feedback',
    'learning_events', 'process_academy_plans', 'company_profiles',
    'business_processes', 'business_actions'
  )
ORDER BY table_name;

SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN (
    'users', 'companies', 'company_members',
    'user_diagnostics', 'user_progress', 'user_lessons', 'user_quizzes',
    'profiles', 'user_settings', 'module_feedback',
    'learning_events', 'process_academy_plans', 'company_profiles',
    'business_processes', 'business_actions'
  )
ORDER BY tablename;

SELECT tablename, policyname, cmd
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN (
    'users', 'companies', 'company_members',
    'user_diagnostics', 'user_progress', 'user_lessons', 'user_quizzes',
    'profiles', 'user_settings', 'module_feedback',
    'learning_events', 'process_academy_plans', 'company_profiles',
    'business_processes', 'business_actions'
  )
ORDER BY tablename, policyname;

SELECT
  'auth_users' AS source,
  COUNT(*)::INTEGER AS total
FROM auth.users
UNION ALL
SELECT 'app_users', COUNT(*)::INTEGER FROM public.users
UNION ALL
SELECT 'companies', COUNT(*)::INTEGER FROM public.companies
UNION ALL
SELECT 'memberships', COUNT(*)::INTEGER FROM public.company_members
UNION ALL
SELECT 'learning_events', COUNT(*)::INTEGER FROM public.learning_events;


-- ===== 20261125000000_learning_content.sql =====

-- =====================================================================
-- 20) learning_content — contenido semanal desacoplado (Fase B)
-- Aplicable a cuenta Supabase nueva. Prefijo de versión único.
-- La app funciona SIN esta tabla: los 8 módulos embebidos son el fallback.
-- =====================================================================

create table if not exists public.learning_content (
  id text primary key,
  area_id text not null,
  week integer not null check (week between 1 and 520),
  title text not null,
  summary text,
  concept text,
  key_points jsonb not null default '[]'::jsonb,
  exercise_id text,
  exercise_prompt text,
  metric text,
  unit text,
  target numeric,
  alternative text,
  version integer not null default 1,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint learning_content_area_week_uq unique (area_id, week)
);

alter table public.learning_content enable row level security;

-- Lectura pública SOLO de temas publicados.
drop policy if exists learning_content_read_published on public.learning_content;
create policy learning_content_read_published
  on public.learning_content for select
  to anon, authenticated
  using (published = true);

-- Escritura restringida a administradores de plataforma (sin recursión:
-- se consulta platform_admins por user_id, política ya corregida en migración 14).
drop policy if exists learning_content_admin_all on public.learning_content;
create policy learning_content_admin_all
  on public.learning_content for all
  to authenticated
  using (
    exists (
      select 1 from public.platform_admins pa
      where pa.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.platform_admins pa
      where pa.user_id = auth.uid()
    )
  );

grant select on public.learning_content to anon;
grant all on public.learning_content to authenticated;

-- Índices de escala
create index if not exists learning_content_published_week_idx
  on public.learning_content (published, week);
create index if not exists learning_content_area_idx
  on public.learning_content (area_id);
create index if not exists learning_content_updated_idx
  on public.learning_content (updated_at desc);

-- updated_at automático
create or replace function public.touch_learning_content_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists learning_content_touch_updated on public.learning_content;
create trigger learning_content_touch_updated
  before update on public.learning_content
  for each row execute function public.touch_learning_content_updated_at();

-- Verificación (RLS se comprueba LEYENDO el dato, nunca por status code):
-- select count(*) from public.learning_content;
-- select id, area_id, week from public.learning_content where published = true order by week limit 10;
