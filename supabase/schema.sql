-- Benthunt Supabase Schema & Row Level Security (RLS)
-- Run this SQL in your Supabase Dashboard -> SQL Editor

-- 1. User Profiles Table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Hunter',
  display_name text not null default 'Hunter_01',
  email text,
  avatar_id text not null default 'cyber-fox',
  target_exam text not null default 'Campus Placement Drive',
  daily_goal_questions integer not null default 10,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. User Progress & Gamification State Table
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total_xp integer not null default 0,
  current_level integer not null default 1,
  level_name text not null default 'Rookie',
  coins integer not null default 50,
  streak integer not null default 0,
  best_streak integer not null default 0,
  last_quest_date text,
  daily_quest_history jsonb not null default '[]'::jsonb,
  total_attempted integer not null default 0,
  total_correct integer not null default 0,
  topic_stats jsonb not null default '{}'::jsonb,
  unlocked_achievements jsonb not null default '[]'::jsonb,
  unlocked_themes jsonb not null default '["cyber-hunt"]'::jsonb,
  equipped_theme text not null default 'cyber-hunt',
  unlocked_badges jsonb not null default '["hunter-recruit"]'::jsonb,
  equipped_badge text not null default 'hunter-recruit',
  preferences jsonb not null default '{"soundEffects":true,"timerEnabled":true,"showDifficultyBadge":true,"reduceMotion":false}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Quiz History Table (user-owned, deduplicated by client_run_id)
create table if not exists public.quiz_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_run_id text not null,
  mode text not null,
  mode_label text not null,
  topic_label text not null,
  correct_count integer not null default 0,
  answered_count integer not null default 0,
  total_questions integer not null default 0,
  accuracy integer not null default 0,
  xp_earned integer not null default 0,
  coins_earned integer not null default 0,
  best_quiz_streak integer not null default 0,
  lives_remaining integer not null default 3,
  failed_by_lives boolean not null default false,
  completed_at timestamptz not null default now(),
  date_key text not null,
  unique (user_id, client_run_id)
);

-- Indexes for fast per-user queries
create index if not exists idx_quiz_history_user_completed
  on public.quiz_history (user_id, completed_at desc);

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_history enable row level security;

-- Drop existing policies if re-running script
drop policy if exists "Users can view own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;

drop policy if exists "Users can view own progress" on public.user_progress;
drop policy if exists "Users can insert own progress" on public.user_progress;
drop policy if exists "Users can update own progress" on public.user_progress;
drop policy if exists "Users can delete own progress" on public.user_progress;

drop policy if exists "Users can view own quiz history" on public.quiz_history;
drop policy if exists "Users can insert own quiz history" on public.quiz_history;
drop policy if exists "Users can delete own quiz history" on public.quiz_history;

-- Strict RLS Policies: each authenticated user can ONLY read/write their own rows
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can view own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own progress"
  on public.user_progress for delete
  using (auth.uid() = user_id);

create policy "Users can view own quiz history"
  on public.quiz_history for select
  using (auth.uid() = user_id);

create policy "Users can insert own quiz history"
  on public.quiz_history for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own quiz history"
  on public.quiz_history for delete
  using (auth.uid() = user_id);

-- Automatic profile & progress creation when a new user registers
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  raw_name text;
begin
  raw_name := coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1), 'Hunter');

  insert into public.profiles (id, full_name, display_name, email)
  values (new.id, raw_name, raw_name, new.email)
  on conflict (id) do nothing;

  insert into public.user_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
