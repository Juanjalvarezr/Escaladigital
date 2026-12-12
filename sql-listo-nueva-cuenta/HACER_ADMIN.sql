-- ============================================================
-- HACER ADMIN DE PLATAFORMA
-- Otorga acceso a /platform-admin y /contenido-admin
-- ============================================================
-- Uso: cambia el email abajo y ejecuta en Supabase → SQL Editor.
-- Es idempotente: se puede correr varias veces sin duplicar.
-- ============================================================

DO $$
DECLARE
  v_email TEXT := 'jujoalri@hotmail.com';  -- ← CAMBIA AQUI EL EMAIL
  v_user_id UUID;
BEGIN
  SELECT id INTO v_user_id
  FROM auth.users
  WHERE email = v_email
  LIMIT 1;

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'No existe un usuario con email %', v_email;
  END IF;

  INSERT INTO public.platform_admins (user_id)
  VALUES (v_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  RAISE NOTICE 'Admin otorgado a % (%)', v_email, v_user_id;
END $$;

-- Verificar:
-- SELECT u.email, pa.created_at
-- FROM public.platform_admins pa
-- JOIN auth.users u ON u.id = pa.user_id;
