-- ═══════════════════════════════════════════════════
-- SPICE SENTRY — SUPABASE SQL SCHEMA
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════════════

-- USERS TABLE
create table if not exists public.users (
  id uuid default gen_random_uuid() primary key,
  phone text unique not null,
  name text not null,
  purpose text default 'Meeting',
  inside boolean default false,
  last_entry timestamptz,
  last_exit timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- VISITS TABLE
create table if not exists public.visits (
  id uuid default gen_random_uuid() primary key,
  phone text not null,
  name text not null,
  purpose text default 'Meeting',
  entry_time timestamptz default now(),
  exit_time timestamptz,
  duration_minutes integer,
  date date default current_date,
  created_at timestamptz default now()
);

-- INDEXES for fast queries
create index if not exists idx_users_phone on public.users(phone);
create index if not exists idx_users_inside on public.users(inside);
create index if not exists idx_visits_phone on public.visits(phone);
create index if not exists idx_visits_date on public.visits(date);
create index if not exists idx_visits_exit on public.visits(exit_time);

-- ROW LEVEL SECURITY
alter table public.users enable row level security;
alter table public.visits enable row level security;

-- POLICIES — allow all for anon key (demo purposes)
-- For production, restrict these to authenticated users only

create policy "Allow all on users" on public.users
  for all using (true) with check (true);

create policy "Allow all on visits" on public.visits
  for all using (true) with check (true);

-- REALTIME — enable for live updates
alter publication supabase_realtime add table public.users;
alter publication supabase_realtime add table public.visits;
