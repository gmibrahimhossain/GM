create table if not exists public.cases (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, court text not null, parties text, case_number text not null, case_type text, hearing_date date not null, note text, created_at timestamptz not null default now());
alter table public.cases enable row level security;
grant select, insert, update, delete on table public.cases to authenticated;
create policy "Users view own cases" on public.cases for select using (auth.uid()=user_id);
create policy "Users create own cases" on public.cases for insert with check (auth.uid()=user_id);
create policy "Users update own cases" on public.cases for update using (auth.uid()=user_id);
create policy "Users delete own cases" on public.cases for delete using (auth.uid()=user_id);
