-- ══════════════════════════════════════════════════════════════
-- 009 — User tests: answers to /tu-opinion
--
-- answers: [{ id, question, answer }], with the wording each person saw
-- (questions in src/lib/user-test.ts). No link to any account.
--
-- RLS on and no policies: only the service role reads and writes.
-- INCREMENTAL and non-destructive; safe to re-run.
-- ══════════════════════════════════════════════════════════════

create table if not exists public.user_feedback (
  id uuid primary key,
  answers jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.user_feedback enable row level security;
