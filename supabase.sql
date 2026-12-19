create table if not exists public.files (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, name text not null, path text not null unique, size bigint not null, mime_type text, created_at timestamptz not null default now());
alter table public.files enable row level security;
create policy "Users view own records" on public.files for select using (auth.uid() = user_id);
create policy "Users create own records" on public.files for insert with check (auth.uid() = user_id);
create policy "Users delete own records" on public.files for delete using (auth.uid() = user_id);
insert into storage.buckets (id,name,public) values ('vault','vault',false) on conflict (id) do nothing;
create policy "Users read own vault" on storage.objects for select using (bucket_id='vault' and (storage.foldername(name))[1]=(select auth.uid()::text));
create policy "Users upload own vault" on storage.objects for insert with check (bucket_id='vault' and (storage.foldername(name))[1]=(select auth.uid()::text));
create policy "Users delete own vault" on storage.objects for delete using (bucket_id='vault' and (storage.foldername(name))[1]=(select auth.uid()::text));
