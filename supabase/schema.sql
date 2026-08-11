-- Nomatic AI — Supabase schema
-- Run in the Supabase SQL editor (or `supabase db push`) after creating a project.
-- RLS: public read on published content; writes restricted to the service role.

create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- leads
-- ─────────────────────────────────────────────────────────────
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service_interested text,
  message text,
  source_page text,
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- newsletter_subscribers
-- ─────────────────────────────────────────────────────────────
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  subscribed_at timestamptz not null default now(),
  source text
);

-- ─────────────────────────────────────────────────────────────
-- tool_usage
-- ─────────────────────────────────────────────────────────────
create table if not exists public.tool_usage (
  id uuid primary key default gen_random_uuid(),
  tool_slug text not null,
  session_id text not null,
  email text,
  input_summary text,
  created_at timestamptz not null default now()
);
create index if not exists tool_usage_session_idx on public.tool_usage (session_id);
create index if not exists tool_usage_tool_idx on public.tool_usage (tool_slug);

-- ─────────────────────────────────────────────────────────────
-- case_studies
-- ─────────────────────────────────────────────────────────────
create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  client_name text not null,
  industry text not null,
  headline_metric text not null,
  challenge text not null,
  what_we_did text not null,
  results_data jsonb,
  quote text,
  quote_author text,
  quote_role text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- blog_posts
-- ─────────────────────────────────────────────────────────────
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  category text not null,
  cover_image_url text,
  author_name text not null,
  author_avatar_url text,
  content text not null,
  read_time_minutes int not null default 5,
  published boolean not null default false,
  published_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- meetings
-- ─────────────────────────────────────────────────────────────
create table if not exists public.meetings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  selected_slot text not null,
  status text not null default 'requested',
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────────────────────────
alter table public.leads enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.tool_usage enable row level security;
alter table public.case_studies enable row level security;
alter table public.blog_posts enable row level security;
alter table public.meetings enable row level security;

-- Public (anon) can read only published content.
drop policy if exists "public read published case studies" on public.case_studies;
create policy "public read published case studies"
  on public.case_studies for select
  using (published = true);

drop policy if exists "public read published blog posts" on public.blog_posts;
create policy "public read published blog posts"
  on public.blog_posts for select
  using (published = true);

-- No anon policies are defined for leads / newsletter / tool_usage / meetings,
-- so anon cannot read or write them. The service role bypasses RLS and is the
-- only writer for those tables (used from server-side API routes).
