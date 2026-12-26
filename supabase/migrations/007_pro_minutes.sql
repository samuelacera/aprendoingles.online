-- ══════════════════════════════════════════════════════════════
-- 007 — Pro plan: practice minutes
--
-- practice_credits: extra practice time a learner owns on top of the
-- monthly minutes of Pro (a top-up bought in Stripe, or time given with a
-- course on demand). It doesn't expire while it isn't used.
--
-- practice_sessions.topup_seconds: how many seconds of a call were paid
-- with that extra time because the monthly minutes had run out.
--
-- All writes go through the API / webhook / scripts with the service role.
-- INCREMENTAL and non-destructive; safe to re-run.
-- ══════════════════════════════════════════════════════════════

create table if not exists public.practice_credits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  seconds integer not null check (seconds > 0),
  source text not null check (source in ('topup', 'course', 'gift')),
  -- Stripe Checkout session (or order) it comes from: one credit per payment,
  -- however many times the webhook is repeated.
  reference text unique,
  created_at timestamptz not null default now()
);

alter table public.practice_credits enable row level security;

drop policy if exists "own practice credits" on public.practice_credits;
create policy "own practice credits" on public.practice_credits
  for select using (auth.uid() = user_id);

create index if not exists practice_credits_user_idx on public.practice_credits (user_id);

alter table public.practice_sessions
  add column if not exists topup_seconds integer not null default 0 check (topup_seconds >= 0);

create index if not exists subscriptions_stripe_subscription_idx
  on public.subscriptions (stripe_subscription_id);
