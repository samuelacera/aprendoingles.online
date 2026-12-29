-- ══════════════════════════════════════════════════════════════
-- 008 — «Tu inglés»: how a learner speaks across their practices
--
-- speaking_profiles: one row per analysis (Claude reads the learner's
-- latest voice practices together). The newest 'ready' row is the one shown
-- in /mi-cuenta/ingles; the older ones are kept as history.
--
-- The unique key is also the lock: one analysis per learner and latest
-- practice, however many tabs ask for it.
--
-- All writes go through the API with the service role.
-- INCREMENTAL and non-destructive; safe to re-run.
-- ══════════════════════════════════════════════════════════════

create table if not exists public.speaking_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  -- Newest practice the analysis takes into account.
  last_session_id uuid not null references public.practice_sessions (id) on delete cascade,
  sessions_count integer not null check (sessions_count > 0),
  status text not null default 'pending' check (status in ('pending', 'ready')),
  level text,
  -- Shape: Analysis in src/lib/speaking-report.ts
  analysis jsonb,
  model text,
  created_at timestamptz not null default now(),
  unique (user_id, last_session_id)
);

alter table public.speaking_profiles enable row level security;

drop policy if exists "own speaking profiles" on public.speaking_profiles;
create policy "own speaking profiles" on public.speaking_profiles
  for select using (auth.uid() = user_id);

create index if not exists speaking_profiles_user_idx
  on public.speaking_profiles (user_id, created_at desc);
