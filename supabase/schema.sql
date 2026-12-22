-- Run this in the Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.datasets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 180),
  original_file_path text not null,
  mime_type text,
  row_count integer not null default 0 check (row_count >= 0),
  columns text[] not null default '{}',
  preview jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.datasets enable row level security;
create policy "Users can view their datasets" on public.datasets for select to authenticated using (auth.uid() = user_id);
create policy "Users can insert their datasets" on public.datasets for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can update their datasets" on public.datasets for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete their datasets" on public.datasets for delete to authenticated using (auth.uid() = user_id);

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('user-datasets','user-datasets',false,52428800,
  array['text/csv','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
on conflict (id) do nothing;
create policy "Users upload to own dataset folder" on storage.objects for insert to authenticated
with check (bucket_id='user-datasets' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "Users read own dataset files" on storage.objects for select to authenticated
using (bucket_id='user-datasets' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "Users delete own dataset files" on storage.objects for delete to authenticated
using (bucket_id='user-datasets' and (storage.foldername(name))[1]=auth.uid()::text);