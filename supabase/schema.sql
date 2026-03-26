create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  username text not null unique,
  role text not null default 'user' check (role in ('user', 'admin')),
  status text not null default 'draft' check (status in ('draft', 'active', 'expired')),
  template_id text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  user_id uuid primary key references public.users (id) on delete cascade,
  full_name text not null,
  profession text not null,
  bio text not null,
  photo_url text,
  contact_email text not null,
  contact_whatsapp text,
  contact_linkedin text,
  contact_github text,
  contact_instagram text,
  updated_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id text primary key,
  user_id uuid not null references public.users (id) on delete cascade,
  company text not null,
  position text not null,
  duration text not null,
  description text not null,
  sort_order int not null default 0
);

create table if not exists public.projects (
  id text primary key,
  user_id uuid not null references public.users (id) on delete cascade,
  name text not null,
  description text not null,
  tech_stack text[] not null default '{}',
  link text,
  image_url text,
  sort_order int not null default 0
);

create table if not exists public.skills (
  id text primary key,
  user_id uuid not null references public.users (id) on delete cascade,
  name text not null,
  sort_order int not null default 0
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  provider text not null,
  order_id text not null unique,
  amount int not null,
  status text not null,
  raw_payload jsonb,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.profiles enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;

create policy "users read own data"
on public.users
for select
using (auth.uid() = id);

create policy "users update own data"
on public.users
for update
using (auth.uid() = id);

create policy "users insert own data"
on public.users
for insert
with check (auth.uid() = id);

create policy "profiles manage own data"
on public.profiles
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "experiences manage own data"
on public.experiences
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "projects manage own data"
on public.projects
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "skills manage own data"
on public.skills
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;
