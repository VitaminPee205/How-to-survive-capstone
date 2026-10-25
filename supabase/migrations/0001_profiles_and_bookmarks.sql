-- Profiles and saved guides for Supabase Auth.
-- Run this in the Supabase SQL Editor (or apply it with the Supabase CLI).
-- Every table is protected by Row Level Security: users can only see and change
-- their own profile and bookmarks.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  school_name text,
  school_place text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on public.profiles from anon, authenticated;

drop policy if exists "Profiles are viewable by their owner" on public.profiles;
create policy "Profiles are viewable by their owner"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Profiles are insertable by their owner" on public.profiles;
create policy "Profiles are insertable by their owner"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "Profiles are updatable by their owner" on public.profiles;
create policy "Profiles are updatable by their owner"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

grant select, insert, update on public.profiles to authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'display_name', ''),
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill users who signed up before this migration.
insert into public.profiles (id, display_name)
select
  id,
  coalesce(
    nullif(raw_user_meta_data ->> 'display_name', ''),
    split_part(email, '@', 1)
  )
from auth.users
on conflict (id) do nothing;

create table if not exists public.bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  guide_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, guide_slug)
);

alter table public.bookmarks enable row level security;

revoke all on public.bookmarks from anon, authenticated;

drop policy if exists "Bookmarks are viewable by their owner" on public.bookmarks;
create policy "Bookmarks are viewable by their owner"
  on public.bookmarks for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Bookmarks are insertable by their owner" on public.bookmarks;
create policy "Bookmarks are insertable by their owner"
  on public.bookmarks for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Bookmarks are updatable by their owner" on public.bookmarks;
create policy "Bookmarks are updatable by their owner"
  on public.bookmarks for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Bookmarks are deletable by their owner" on public.bookmarks;
create policy "Bookmarks are deletable by their owner"
  on public.bookmarks for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.bookmarks to authenticated;

create index if not exists bookmarks_user_id_created_at_idx
  on public.bookmarks (user_id, created_at desc);
