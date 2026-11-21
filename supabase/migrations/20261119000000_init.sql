-- French Academy: initial schema
-- Run with `supabase db push`, or paste into the Supabase SQL editor.

-- =========================================================
-- 1. Profiles (one row per auth user, filled from signup metadata)
-- =========================================================
create table if not exists public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  full_name     text,
  gender        text check (gender in ('male', 'female', 'other', 'prefer_not_to_say')),
  date_of_birth date,
  phone         text,
  current_level text not null default 'A1' check (current_level in ('A1', 'A2', 'B1', 'B2')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Create the profile automatically when a user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, gender, date_of_birth, phone)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    nullif(new.raw_user_meta_data ->> 'gender', ''),
    nullif(new.raw_user_meta_data ->> 'date_of_birth', '')::date,
    new.raw_user_meta_data ->> 'phone'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill profiles for users who signed up before this migration.
insert into public.profiles (id, full_name, gender, date_of_birth, phone)
select
  u.id,
  u.raw_user_meta_data ->> 'full_name',
  nullif(u.raw_user_meta_data ->> 'gender', ''),
  nullif(u.raw_user_meta_data ->> 'date_of_birth', '')::date,
  u.raw_user_meta_data ->> 'phone'
from auth.users u
on conflict (id) do nothing;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- =========================================================
-- 2. Lesson progress (one row per user per completed lesson)
-- =========================================================
create table if not exists public.lesson_progress (
  user_id      uuid not null references auth.users (id) on delete cascade,
  level        text not null check (level in ('A1', 'A2', 'B1', 'B2')),
  lesson_id    integer not null check (lesson_id > 0),
  score        integer not null check (score >= 0),
  total        integer not null check (total > 0 and score <= total),
  completed_at timestamptz not null default now(),
  primary key (user_id, level, lesson_id)
);

alter table public.lesson_progress enable row level security;

drop policy if exists "progress_select_own" on public.lesson_progress;
create policy "progress_select_own" on public.lesson_progress
  for select using (auth.uid() = user_id);

drop policy if exists "progress_insert_own" on public.lesson_progress;
create policy "progress_insert_own" on public.lesson_progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "progress_update_own" on public.lesson_progress;
create policy "progress_update_own" on public.lesson_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "progress_delete_own" on public.lesson_progress;
create policy "progress_delete_own" on public.lesson_progress
  for delete using (auth.uid() = user_id);

-- =========================================================
-- 3. AI tutor daily usage cap (protects the Anthropic API key)
-- =========================================================
create table if not exists public.tutor_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null default current_date,
  count   integer not null default 0,
  primary key (user_id, day)
);

alter table public.tutor_usage enable row level security;

drop policy if exists "tutor_usage_select_own" on public.tutor_usage;
create policy "tutor_usage_select_own" on public.tutor_usage
  for select using (auth.uid() = user_id);

-- Atomically increments today's counter for the calling user and returns it.
-- Writes go only through this function (no insert/update policies).
create or replace function public.increment_tutor_usage()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_count integer;
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;

  insert into public.tutor_usage (user_id, day, count)
  values (auth.uid(), current_date, 1)
  on conflict (user_id, day)
  do update set count = public.tutor_usage.count + 1
  returning count into new_count;

  return new_count;
end;
$$;

revoke all on function public.increment_tutor_usage() from public, anon;
grant execute on function public.increment_tutor_usage() to authenticated;
