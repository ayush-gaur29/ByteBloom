-- ByteBloom Studio — Supabase Database Schema
-- Run this in your Supabase Dashboard -> SQL Editor

create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service text not null,
  details text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.project_inquiries enable row level security;

-- Grant insert privileges to anon and authenticated roles
grant usage on schema public to anon, authenticated;
grant insert on table public.project_inquiries to anon, authenticated;

-- Allow public visitors to submit inquiries (INSERT only)
drop policy if exists "Allow public inquiry submissions" on public.project_inquiries;
create policy "Allow public inquiry submissions"
  on public.project_inquiries
  for insert
  to anon, authenticated
  with check (true);
