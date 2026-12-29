-- YAKIN : abonnements aux notifications (rappel du matin même téléphone verrouillé)
-- À exécuter dans SQL Editor après schema.sql.

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  time_of_day text not null default '07:00',
  timezone text not null default 'UTC',
  lang text not null default 'fr' check (lang in ('fr', 'en')),
  enabled boolean not null default true,
  last_sent_on text,
  updated_at timestamptz not null default now()
);

-- Aucune politique : seules les fonctions (service role) lisent ou écrivent cette table.
alter table public.push_subscriptions enable row level security;
