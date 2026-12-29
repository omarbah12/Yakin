-- YAKIN : déclenchement du rappel du matin chaque minute.
-- 1) Dans Supabase : Database → Extensions → activer « pg_cron » et « pg_net ».
-- 2) Remplace REMPLACE_PAR_TON_CRON_SECRET par la valeur que tu as donnée à CRON_SECRET.
-- 3) Exécute ce script dans SQL Editor.

select cron.schedule(
  'yakin-morning-reminders',
  '* * * * *',
  $$
  select net.http_post(
    url := 'https://vxganixofgodtuzawpzo.supabase.co/functions/v1/send-morning',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', 'REMPLACE_PAR_TON_CRON_SECRET'),
    body := '{}'::jsonb
  );
  $$
);
