// Compte et synchronisation (Supabase). Chargé uniquement si config.js est renseigné.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const cfg = window.YAKIN_CONFIG || {};
const sb = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export async function currentUser() {
  // Lire la session persistée localement évite un état « déconnecté » pendant le rechargement.
  const { data, error } = await sb.auth.getSession();
  if (error) throw error;
  return data.session?.user || null;
}

export function onAuth(callback) {
  sb.auth.onAuthStateChange((_event, session) => callback(session ? session.user : null));
}

export function signUp(email, password, displayName) {
  return sb.auth.signUp({ email, password, options: { data: { display_name: displayName || "" } } });
}

export function signIn(email, password) {
  return sb.auth.signInWithPassword({ email, password });
}

export function signOut() {
  return sb.auth.signOut();
}

export function resetPassword(email) {
  return sb.auth.resetPasswordForEmail(email, { redirectTo: location.href.split("#")[0] });
}

export async function loadRemote() {
  const [fav, journal, morning, steps] = await Promise.all([
    sb.from("favorites").select("reminder_id").order("created_at", { ascending: false }),
    sb.from("journal_entries").select("id, mood, body, created_at").order("created_at", { ascending: false }),
    sb.from("morning_settings").select("enabled, time_of_day").maybeSingle(),
    sb.from("journey_progress").select("journey_id, step_index")
  ]);
  if (fav.error || journal.error || morning.error || steps.error) throw new Error("sync-read");
  const progress = {};
  for (const s of steps.data) (progress[s.journey_id] = progress[s.journey_id] || []).push(s.step_index);
  return {
    progress,
    favorites: fav.data.map((r) => r.reminder_id),
    journal: journal.data.map((e) => ({ id: e.id, mood: e.mood, text: e.body, date: e.created_at })),
    morning: morning.data ? { enabled: morning.data.enabled, time: String(morning.data.time_of_day).slice(0, 5) } : null
  };
}

// Supabase renvoie les erreurs sans les lancer : on les lance pour pouvoir réessayer.
async function ok(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export const addFavorite = (userId, reminderId) => ok(sb.from("favorites").upsert({ user_id: userId, reminder_id: reminderId }));
export const removeFavorite = (userId, reminderId) => ok(sb.from("favorites").delete().eq("user_id", userId).eq("reminder_id", reminderId));
export const addStep = (userId, journeyId, i) => ok(sb.from("journey_progress").upsert({ user_id: userId, journey_id: journeyId, step_index: i }));
export const removeStep = (userId, journeyId, i) => ok(sb.from("journey_progress").delete().eq("user_id", userId).eq("journey_id", journeyId).eq("step_index", i));
export const addJournal = (userId, entry) => ok(sb.from("journal_entries").insert({ user_id: userId, mood: entry.mood, body: entry.text }).select("id, created_at").single());
export const removeJournal = (entryId) => ok(sb.from("journal_entries").delete().eq("id", entryId));
export const saveMorning = (userId, morning) => ok(sb.from("morning_settings").upsert({
  user_id: userId, enabled: morning.enabled, time_of_day: morning.time, updated_at: new Date().toISOString()
}));
