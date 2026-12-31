-- ══════════════════════════════════════════════════════════════
-- 010 — «Experiencias»: games played by talking (the first, «The Last Toast»)
--
-- experiences: the secret script of each game (who did it, what each clue
-- is, the ending). This repo is public, so it only lives here. RLS is on with
-- no policies: only the server can read it.
--
-- experience_games: one row per game a learner plays. Each interrogation is
-- a row in practice_sessions with its game_id, like any other call: same
-- transcript, same minutes.
--
-- gifted: the first game of an account is on the house. Its calls don't use
-- up trial calls or plan minutes.
--
-- All writes go through the API with the service role.
-- INCREMENTAL and non-destructive; safe to re-run.
-- ══════════════════════════════════════════════════════════════

create table if not exists public.experiences (
  slug text primary key,
  script jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.experiences enable row level security;
revoke all on public.experiences from anon, authenticated;

create table if not exists public.experience_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  experience_slug text not null,
  status text not null default 'playing' check (status in ('playing', 'closed')),
  gifted boolean not null default false,
  -- Ids of the clues found so far.
  clues text[] not null default '{}',
  -- { culprit, motive, proof } as the learner accused.
  accusation jsonb,
  stars smallint check (stars between 0 and 3),
  -- Shape: GameReport in src/lib/experiences/types.ts
  report jsonb,
  -- Lock: when the report started to be written.
  report_started_at timestamptz,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

alter table public.experience_games enable row level security;
revoke all on public.experience_games from anon, authenticated;

-- One free game per account, and one open game at a time, however many tabs.
create unique index if not exists experience_games_gifted_idx
  on public.experience_games (user_id, experience_slug) where gifted;
create unique index if not exists experience_games_playing_idx
  on public.experience_games (user_id, experience_slug) where status = 'playing';
create index if not exists experience_games_started_idx
  on public.experience_games (started_at desc) where gifted;

alter table public.practice_sessions
  add column if not exists game_id uuid references public.experience_games (id) on delete set null,
  add column if not exists gifted boolean not null default false,
  -- The ElevenLabs agent of the call; null = the one of the lessons.
  add column if not exists agent_id text;

create index if not exists practice_sessions_game_idx
  on public.practice_sessions (game_id) where game_id is not null;

-- Adds clues to an open game without losing the ones another request adds.
create or replace function public.add_game_clues(game uuid, found text[])
returns text[]
language sql
set search_path = ''
as $$
  update public.experience_games g
  set clues = (select coalesce(array_agg(distinct c), '{}') from unnest(g.clues || found) as c)
  where g.id = game
  returning g.clues;
$$;
revoke execute on function public.add_game_clues(uuid, text[]) from public, anon, authenticated;
grant execute on function public.add_game_clues(uuid, text[]) to service_role;
