-- YAKIN : données de compte et données privées (Supabase / PostgreSQL)
-- À exécuter dans l’éditeur SQL de ton projet Supabase.
-- Chaque table est protégée par Row Level Security : un utilisateur ne voit que ses propres lignes.
-- Non testé sur une base réelle : à valider avant mise en production.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  language text not null default 'fr' check (language in ('fr', 'en')),
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users (id) on delete cascade,
  reminder_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, reminder_id)
);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mood text,
  body text not null check (char_length(body) between 1 and 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.journey_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  journey_id text not null,
  step_index int not null check (step_index >= 0),
  done_at timestamptz not null default now(),
  primary key (user_id, journey_id, step_index)
);

create table if not exists public.morning_settings (
  user_id uuid primary key references auth.users (id) on delete cascade,
  enabled boolean not null default false,
  time_of_day time not null default '07:00',
  updated_at timestamptz not null default now()
);

-- Création automatique du profil à l’inscription
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.favorites enable row level security;
alter table public.journal_entries enable row level security;
alter table public.journey_progress enable row level security;
alter table public.morning_settings enable row level security;

create policy "profil : accès propriétaire" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "favoris : accès propriétaire" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "journal : accès propriétaire" on public.journal_entries
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "parcours : accès propriétaire" on public.journey_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "rappel du matin : accès propriétaire" on public.morning_settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
