-- ==============================================================================
-- RUDRA PRAKASH PORTFOLIO & SOVEREIGN APP STORE
-- PHASE 4 DATABASE SCHEMA & ROW LEVEL SECURITY (RLS) SPECIFICATION
-- ==============================================================================
-- 
-- Run this script in your Supabase SQL Editor.
-- It establishes:
-- 1. admin_users table (Server-enforced role verification)
-- 2. projects table (Portfolio case studies with published/draft lifecycle)
-- 3. apps table (Personal app store catalog with published/draft lifecycle)
-- 4. Row Level Security policies (Public read for published items only; Admin full CRUD)
-- ==============================================================================

-- 1. ADMIN USERS TABLE (Server-Enforced Role Verification)
-- Do NOT use frontend email variables or public keys for authorization.
-- Only accounts linked here will pass the is_admin() check.
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'admin',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.admin_users enable row level security;

-- Policy: User can only read their own admin verification record
create policy "Allow user to check own admin status"
  on public.admin_users
  for select
  using (auth.uid() = id);

-- Helper Security Function: Check if currently authenticated caller is an admin
create or replace function public.is_admin()
returns boolean language sql security definer set search_path = public as $$
  select exists (
    select 1 from public.admin_users
    where id = auth.uid()
  );
$$;


-- 2. PROJECTS TABLE
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  category text not null default 'Software Development',
  status text not null default 'in_development', -- planning, in_development, available, archived
  published boolean not null default false, -- Drafts are false; only true is public
  featured boolean not null default false,
  tags text[] default array[]::text[],
  short_description text,
  full_description text,
  problem_statement text,
  solution_overview text,
  architecture text[] default array[]::text[],
  key_features text[] default array[]::text[],
  technologies jsonb default '[]'::jsonb,
  live_url text,
  repo_url text,
  release_date text,
  note text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.projects enable row level security;

-- Policy 2a: Anonymous and authenticated visitors can view PUBLISHED projects only
create policy "Public can read published projects"
  on public.projects
  for select
  using (published = true);

-- Policy 2b: Verified Admins have full access (Drafts, Create, Update, Delete)
create policy "Admins have full access to projects"
  on public.projects
  for all
  using (public.is_admin())
  with check (public.is_admin());


-- 3. APPS TABLE
create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  category text not null default 'Mobile Applications',
  platform text not null default 'Android',
  status text not null default 'in_development', -- in_development, available, archived
  published boolean not null default false, -- Drafts are false; only true is public
  badge_text text default 'IN DEVELOPMENT',
  current_version text default 'Unreleased',
  planned_release text,
  package_id text,
  short_description text,
  full_description text,
  features text[] default array[]::text[],
  technical_specs jsonb default '[]'::jsonb,
  download_url text, -- Strictly null until verified release artifact exists
  file_size text,
  sha256_checksum text,
  release_notes text,
  security_notice text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.apps enable row level security;

-- Policy 3a: Anonymous and authenticated visitors can view PUBLISHED apps only
create policy "Public can read published apps"
  on public.apps
  for select
  using (published = true);

-- Policy 3b: Verified Admins have full access (Drafts, Create, Update, Delete)
create policy "Admins have full access to apps"
  on public.apps
  for all
  using (public.is_admin())
  with check (public.is_admin());


-- 4. AUTO-UPDATE TIMESTAMP TRIGGER
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

create or replace trigger on_projects_updated
  before update on public.projects
  for each row execute procedure public.handle_updated_at();

create or replace trigger on_apps_updated
  before update on public.apps
  for each row execute procedure public.handle_updated_at();

-- ==============================================================================
-- INSTRUCTIONS TO CONFIGURE INITIAL ADMIN:
-- 1. Create your admin user in Supabase Authentication -> Users.
-- 2. Note your user UUID.
-- 3. Execute:
--    insert into public.admin_users (id, email)
--    values ('YOUR-USER-UUID', 'your-email@domain.com');
-- ==============================================================================
