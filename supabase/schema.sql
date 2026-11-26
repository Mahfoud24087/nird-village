-- NIRD Village community wall: Supabase schema.
-- 1. Create a Supabase project, open the SQL editor and run this file.
-- 2. Put the project URL and anon key in .env as VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
-- Public visitors can INSERT (always unapproved) and SELECT only approved rows.
-- Approve a row from the Supabase dashboard (set approved = true) after moderation.

create table if not exists public.contributions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('testimony', 'resource', 'idea')),
  name text check (name is null or char_length(name) <= 60),
  title text not null check (char_length(title) between 3 and 80),
  message text not null check (char_length(message) between 10 and 1000),
  link text check (link is null or link ~* '^https://[^ ]+$'),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.contributions enable row level security;

create policy "public can read approved contributions"
  on public.contributions for select
  to anon
  using (approved = true);

create policy "public can submit unapproved contributions"
  on public.contributions for insert
  to anon
  with check (approved = false);
