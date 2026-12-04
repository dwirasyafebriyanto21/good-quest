create table if not exists public.user_library (
  user_id uuid not null references auth.users (id) on delete cascade,
  game_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, game_id)
);

comment on table public.user_library is
  'Demo library ownership only; rows are not proof of payment or download entitlement.';

alter table public.user_library enable row level security;

revoke all on table public.user_library from anon;
grant select, insert on table public.user_library to authenticated;

drop policy if exists "Users can read their own library"
  on public.user_library;
create policy "Users can read their own library"
  on public.user_library
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add to their own demo library"
  on public.user_library;
create policy "Users can add to their own demo library"
  on public.user_library
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);
