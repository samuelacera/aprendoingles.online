-- ══════════════════════════════════════════════════════════════
-- 006 — Courses on demand
--
-- course_requests: a learner orders a course that isn't built yet. The
-- card is authorized (not charged) in Stripe Checkout; the money is
-- captured when the course is delivered (scripts/pedidos.mjs). If we
-- miss the deadline the hold is released and nobody pays.
--
-- All writes go through the API / webhook / script with the service
-- role. Learners can read their own requests.
--
-- INCREMENTAL and non-destructive; safe to re-run.
-- ══════════════════════════════════════════════════════════════

create table if not exists public.course_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  level text not null check (level in ('A2', 'B1', 'B2', 'C1')),
  role text not null,
  needs text not null,
  price_cents integer not null check (price_cents > 0),
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'authorized', 'in_production', 'delivered', 'canceled', 'expired')),
  stripe_session_id text unique,
  stripe_payment_intent text unique,
  due_at timestamptz,
  created_at timestamptz not null default now(),
  authorized_at timestamptz,
  delivered_at timestamptz
);

alter table public.course_requests enable row level security;

drop policy if exists "own course requests" on public.course_requests;
create policy "own course requests" on public.course_requests
  for select using (auth.uid() = user_id);

create index if not exists course_requests_status_idx on public.course_requests (status, due_at);
create index if not exists course_requests_user_idx on public.course_requests (user_id, created_at desc);
