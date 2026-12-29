-- YAKIN : rotation des messages de rappel (évite de répéter le même texte)
-- À exécuter une seule fois dans SQL Editor, après migration-push.sql.
alter table public.push_subscriptions add column if not exists last_msg int not null default -1;
