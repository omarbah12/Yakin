// Enregistre ou supprime l’abonnement aux notifications du rappel du matin.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  const body = await req.json().catch(() => null);
  if (!body) return json({ error: "invalid" }, 400);

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } },
  );

  if (body.action === "unsubscribe") {
    if (typeof body.endpoint !== "string") return json({ error: "endpoint" }, 400);
    await admin.from("push_subscriptions").delete().eq("endpoint", body.endpoint);
    return json({ ok: true });
  }

  const sub = body.subscription;
  if (!sub || typeof sub.endpoint !== "string" || !sub.keys?.p256dh || !sub.keys?.auth) {
    return json({ error: "subscription" }, 400);
  }
  const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(body.time) ? body.time : "07:00";
  const timezone = typeof body.timezone === "string" && body.timezone.length < 64 ? body.timezone : "UTC";
  const lang = body.lang === "en" ? "en" : "fr";

  const { error } = await admin.from("push_subscriptions").upsert(
    {
      endpoint: sub.endpoint,
      p256dh: sub.keys.p256dh,
      auth: sub.keys.auth,
      time_of_day: time,
      timezone,
      lang,
      enabled: body.enabled !== false,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "endpoint" },
  );
  if (error) return json({ error: "db" }, 500);
  return json({ ok: true });
});
