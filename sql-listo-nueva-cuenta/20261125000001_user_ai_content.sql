-- =====================================================================
-- user_ai_content — Masterclasses generadas por IA por usuario
-- Aplicable a cuenta Supabase nueva. Prefijo de versión único.
-- La app funciona SIN esta tabla: el contenido generado se cachea
-- en localStorage como respaldo.
-- =====================================================================

create table if not exists public.user_ai_content (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  area_id text not null,
  topic text not null,
  content jsonb not null,
  model text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_ai_content_user_topic_uq unique (user_id, area_id, topic)
);

alter table public.user_ai_content enable row level security;

-- Cada usuario solo ve y gestiona SU contenido generado.
drop policy if exists user_ai_content_owner_all on public.user_ai_content;
create policy user_ai_content_owner_all
  on public.user_ai_content for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

grant select, insert, update, delete on public.user_ai_content to authenticated;

create index if not exists user_ai_content_user_idx
  on public.user_ai_content (user_id, area_id);

-- updated_at automático
create or replace function public.touch_user_ai_content_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_ai_content_touch_updated on public.user_ai_content;
create trigger user_ai_content_touch_updated
  before update on public.user_ai_content
  for each row execute function public.touch_user_ai_content_updated_at();
