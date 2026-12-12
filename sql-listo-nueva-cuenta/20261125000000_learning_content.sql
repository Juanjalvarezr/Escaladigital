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
