// Fonctionnalités v11 : accueil, prières, Ramadan, adhkar, suivi, duas, aide, confidentialité.
const K11 = { place: "yakin.place.v1", method: "yakin.method.v1", ramadan: "yakin.ramadan.v1", ramDone: "yakin.ramadan.done.v1",
  adhkar: "yakin.adhkar.v1", tasbih: "yakin.tasbih.v1", track: "yakin.tracker.v1", duas: "yakin.duas.v1" };
const tr = (fr, en) => (S.lang === "en" ? en : fr);
const localDay = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const Y = { adhkarTime: null, counter: "subhanallah" };
const pageHead = (eyebrow, title, sub) => '<div class="eyebrow">' + eyebrow + '</div><h1 class="heading">' + title + '</h1>' + (sub ? '<p class="subhead">' + sub + '</p>' : "");

// ---------- Heures de prière (calcul sur l’appareil, bibliothèque adhan) ----------
const METHODS = { MuslimWorldLeague: "Ligue islamique mondiale", Egyptian: "Égypte", UmmAlQura: "Umm al-Qura", Karachi: "Karachi",
  Dubai: "Dubaï", MoonsightingCommittee: "Moonsighting", NorthAmerica: "ISNA", France12: "12° (France)" };
const PRAYERS = [["fajr", "Fajr"], ["sunrise", "Lever du soleil", "Sunrise"], ["dhuhr", "Dhuhr"], ["asr", "Asr"], ["maghrib", "Maghrib"], ["isha", "Isha"]];
const place = () => load(K11.place, { name: "Dakar", lat: 14.6928, lng: -17.4467, tz: "Africa/Dakar" });
function timesFor(offsetDays) {
  const p = place(), now = new Date();
  let parts;
  try { parts = new Intl.DateTimeFormat("en-CA", { timeZone: p.tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number); }
  catch (e) { parts = [now.getFullYear(), now.getMonth() + 1, now.getDate()]; }
  const date = new Date(parts[0], parts[1] - 1, parts[2] + offsetDays);
  const m = load(K11.method, "MuslimWorldLeague");
  let params;
  if (m === "France12") { params = adhan.CalculationMethod.Other(); params.fajrAngle = 12; params.ishaAngle = 12; }
  else params = (adhan.CalculationMethod[m] || adhan.CalculationMethod.MuslimWorldLeague)();
  return new adhan.PrayerTimes(new adhan.Coordinates(p.lat, p.lng), date, params);
}
const hhmm = d => new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: place().tz }).format(d);
function nextPrayer() {
  const now = new Date();
  for (const off of [0, 1]) {
    const x = timesFor(off);
    for (const p of PRAYERS) if (p[0] !== "sunrise" && x[p[0]] > now) return { key: p[0], name: p[1], at: x[p[0]] };
  }
  return null;
}
function until(d) {
  const m = Math.max(0, Math.ceil((d - Date.now()) / 60000));
  return (m >= 60 ? Math.floor(m / 60) + " h " : "") + String(m % 60).padStart(m >= 60 ? 2 : 1, "0") + " min";
}
function prayerCard() {
  const n = nextPrayer();
  if (!n) return "";
  return '<button class="next-prayer" data-go="prayer"><span class="np-icon">' + icon("clock") + '</span><span class="np-copy"><small>' +
    tr("Prochaine prière", "Next prayer") + " · " + esc(place().name) + '</small><strong>' + n.name + " · " + hhmm(n.at) + '</strong></span>' +
    '<span class="np-left" data-until="' + n.at.getTime() + '">' + until(n.at) + '</span></button>';
}
function prayer() {
  const x = timesFor(0), n = nextPrayer(), p = place(), m = load(K11.method, "MuslimWorldLeague");
  return pageHead(tr("Aujourd’hui", "Today"), tr("Heures de prière", "Prayer times"), "") + prayerCard() +
    '<div class="time-list">' + PRAYERS.map(q => '<div class="time-row ' + (n && n.key === q[0] && n.at.getTime() === x[q[0]].getTime() ? "next" : "") + (q[0] === "sunrise" ? " dim" : "") + '"><span>' +
      tr(q[1], q[2] || q[1]) + '</span><b>' + hhmm(x[q[0]]) + '</b></div>').join("") + '</div>' +
    '<div class="setting-card"><label class="field-label" for="city">' + tr("Ville", "City") + '</label><select id="city" class="input">' +
    (CITIES.some(c => c[0] === p.name) ? "" : '<option selected>' + esc(p.name) + '</option>') +
    CITIES.map(c => '<option' + (c[0] === p.name ? " selected" : "") + '>' + c[0] + '</option>').join("") + '</select>' +
    '<div class="actions" style="margin-top:10px"><button class="btn" data-act="y-geo">' + tr("Utiliser ma position", "Use my location") + '</button></div>' +
    '<label class="field-label" for="method">' + tr("Méthode de calcul", "Calculation method") + '</label><select id="method" class="input">' +
    Object.keys(METHODS).map(k => '<option value="' + k + '"' + (k === m ? " selected" : "") + '>' + METHODS[k] + '</option>').join("") + '</select>' +
    '<p class="muted-note">' + tr("Heures calculées sur ton appareil. Ta position n’est envoyée nulle part. Compare avec ta mosquée et suis ses horaires en cas d’écart.",
      "Times are calculated on your device. Your location is not sent anywhere. Compare with your mosque and follow its times if they differ.") + '</p></div>' + footer();
}

// ---------- Ramadan ----------
const ramStart = () => load(K11.ramadan, "2027-02-08");
function ramState() {
  const a = new Date(ramStart() + "T12:00:00"), b = new Date(localDay() + "T12:00:00");
  const diff = Math.round((b - a) / 86400000);
  return { before: diff < 0 ? -diff : 0, day: diff >= 0 && diff < 30 ? diff + 1 : 0, after: diff >= 30 };
}
function ramadanCard() {
  const r = ramState();
  if (r.after) return "";
  return '<button class="ramadan-card" data-go="ramadan"><span>' + icon("moon") + '</span><span class="np-copy"><small>Ramadan</small><strong>' +
    (r.day ? tr("Jour " + r.day + " : ", "Day " + r.day + ": ") + esc(tr(RAMADAN_DAYS[r.day - 1][0], RAMADAN_DAYS[r.day - 1][3]))
      : tr("Dans " + r.before + " jour" + (r.before > 1 ? "s" : "") + " · Préparer", r.before + " day" + (r.before > 1 ? "s" : "") + " to go · Prepare")) +
    '</strong></span><span class="arrow">↗</span></button>';
}
function ramadan() {
  const r = ramState(), done = load(K11.ramDone, {}), year = ramStart().slice(0, 4);
  const doneDays = done[year] || [];
  const card = (i, today) => {
    const d = RAMADAN_DAYS[i], ok = doneDays.includes(i);
    const v = VERSES[i % VERSES.length];
    return '<article class="card ram-day ' + (today ? "today" : "") + '"><p class="kind">' + tr("Jour ", "Day ") + (i + 1) + '</p><h2>' + esc(tr(d[0], d[3])) + '</h2><p>' + esc(tr(d[1], d[4])) + '</p>' +
      (today ? '<blockquote class="step-verse"><p class="verse-ar" dir="rtl" lang="ar">' + esc(v.ar) + '</p><p class="verse-tr">' + esc(tr(v.tr.fr, v.tr.en)) + '</p><p class="verse-ref">' + esc(v.ref) + '</p></blockquote>' : "") +
      '<div class="action"><p class="label">' + tr("Action du jour", "Today’s action") + '</p><p>' + esc(tr(d[2], d[5])) + '</p></div>' +
      '<button class="btn ' + (ok ? "primary" : "") + '" data-act="y-ramdone" data-i="' + i + '" aria-pressed="' + ok + '">' + (ok ? "✓ " + tr("Fait", "Done") : tr("Marquer comme fait", "Mark as done")) + '</button></article>';
  };
  let body;
  if (r.day) {
    const x = timesFor(0), now = new Date();
    const target = now < x.fajr ? [tr("Fin du suhoor (Fajr)", "Suhoor ends (Fajr)"), x.fajr] : now < x.maghrib ? [tr("Rupture du jeûne (Maghrib)", "Iftar (Maghrib)"), x.maghrib]
      : [tr("Prochain Fajr", "Next Fajr"), timesFor(1).fajr];
    body = '<div class="countdown"><small>' + target[0] + " · " + esc(place().name) + '</small><strong data-until="' + target[1].getTime() + '">' + until(target[1]) + '</strong><span>' + hhmm(target[1]) + '</span></div>' +
      card(r.day - 1, true) + (r.day > 1 ? '<h2 class="sub-title">' + tr("Les jours précédents", "Previous days") + '</h2>' + Array.from({ length: r.day - 1 }, (_, i) => card(r.day - 2 - i, false)).join("") : "");
  } else if (r.before) {
    body = '<div class="countdown"><small>' + tr("Début estimé du Ramadan", "Estimated start of Ramadan") + '</small><strong>' + tr("J-", "D-") + r.before + '</strong></div>' +
      '<div class="setting-card"><h3>' + tr("Te préparer dès maintenant", "Start preparing") + '</h3><ul class="plain-list">' +
      tr(["Rattraper les jours de jeûne que tu dois encore", "Retrouver le rythme des cinq prières", "Lire un peu de Coran chaque jour", "Régler les rancunes qui peuvent l’être", "En cas de traitement ou de grossesse, demander conseil à un médecin avant de jeûner"],
         ["Make up any fasts you still owe", "Get back into the rhythm of the five prayers", "Read a little Qur’an every day", "Settle the grudges that can be settled", "If you are on medication or pregnant, ask a doctor before fasting"]).map(s => "<li>" + s + "</li>").join("") +
      '</ul><div class="actions"><button class="btn" data-go="tracker">' + tr("Suivre mes prières", "Track my prayers") + '</button></div></div>';
  } else body = '<div class="empty">' + tr("Ce Ramadan est terminé. Mets à jour la date pour le prochain.", "This Ramadan is over. Update the date for the next one.") + '</div>';
  return pageHead("Ramadan", tr("Trente jours, un pas à la fois.", "Thirty days, one step at a time."), tr("Chaque jour : une pensée, une action, les heures du jeûne.", "Each day: a thought, an action, the fasting times.")) + body +
    '<div class="setting-card"><label class="field-label" for="ramStart">' + tr("Premier jour du jeûne", "First day of fasting") + '</label><input id="ramStart" type="date" class="input" value="' + ramStart() + '">' +
    '<p class="muted-note">' + tr("La date dépend de l’observation de la lune. Ajuste-la selon l’annonce officielle de ton pays.", "The date depends on the moon sighting. Adjust it to your country’s official announcement.") + '</p></div>' + footer();
}

// ---------- Adhkar et tasbih ----------
const dayStore = (key) => { const x = load(key, {}); return x.day === localDay() ? x : { day: localDay(), v: {} }; };
function adhkar() {
  const time = Y.adhkarTime || (new Date().getHours() < 14 ? "am" : "pm");
  const st = dayStore(K11.adhkar);
  const done = ADHKAR.filter(a => (st.v[time + a.id] || 0) >= a.n).length;
  const c = TASBIH.find(x => x.id === Y.counter), tot = dayStore(K11.tasbih).v[c.id] || 0;
  return pageHead(tr("Invocations", "Remembrance"), tr("Adhkar du jour", "Daily adhkar"), tr("Touche une carte pour compter.", "Tap a card to count.")) +
    '<div class="seg"><button data-act="y-time" data-v="am" aria-pressed="' + (time === "am") + '">' + icon("sun") + tr("Matin", "Morning") + '</button><button data-act="y-time" data-v="pm" aria-pressed="' + (time === "pm") + '">' + icon("moon") + tr("Soir", "Evening") + '</button></div>' +
    '<p class="muted-note">' + done + " / " + ADHKAR.length + tr(" terminés", " completed") + '</p><div class="dhikr-list">' + ADHKAR.map(a => {
      const k = st.v[time + a.id] || 0, ok = k >= a.n;
      return '<button class="dhikr ' + (ok ? "done" : "") + '" data-act="y-dhikr" data-id="' + a.id + '" data-time="' + time + '"><span class="arabic" lang="ar" dir="rtl">' + esc(a.ar) + '</span>' +
        '<span class="dhikr-tr">' + esc(tr(a.fr, a.en)) + '</span><span class="dhikr-foot"><small>' + a.ref + '</small><b>' + (ok ? "✓" : k + " / " + a.n) + '</b></span></button>';
    }).join("") + '</div><h2 class="sub-title">Tasbih</h2><div class="chips">' +
    TASBIH.map(x => '<button class="chip ' + (x.id === Y.counter ? "on" : "") + '" data-act="y-counter" data-v="' + x.id + '">' + x.name + '</button>').join("") + '</div>' +
    '<div class="tasbih"><p class="arabic" lang="ar" dir="rtl">' + c.ar + '</p><button class="tasbih-btn" data-act="y-count" aria-label="' + tr("Compter", "Count") + '"><strong id="tasbihNum">' + tot + '</strong><small id="tasbihGoal">' + (tot % c.goal) + " / " + c.goal + '</small></button>' +
    '<button class="quiet-btn" data-act="y-reset">' + tr("Remettre à zéro", "Reset") + '</button></div>' + footer();
}

// ---------- Suivi des prières et habitudes ----------
const HABITS = [["fajr", "Fajr", "Fajr"], ["dhuhr", "Dhuhr", "Dhuhr"], ["asr", "Asr", "Asr"], ["maghrib", "Maghrib", "Maghrib"], ["isha", "Isha", "Isha"],
  ["quran", "Lire du Coran", "Read Qur’an"], ["dhikr", "Adhkar", "Adhkar"], ["kind", "Un bien envers quelqu’un", "A kindness to someone"]];
function tracker() {
  const all = load(K11.track, {}), today = all[localDay()] || [];
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  return pageHead(tr("Mon rythme", "My rhythm"), tr("Un jour à la fois.", "One day at a time."), tr("Ce suivi est pour toi seul. Une journée manquée n’efface rien.", "This is for you alone. A missed day erases nothing.")) +
    '<div class="week">' + week.map(d => { const n = (all[localDay(d)] || []).length; return '<div><span class="bar"><i style="height:' + Math.round(n / HABITS.length * 100) + '%"></i></span><small>' + d.toLocaleDateString(tr("fr-FR", "en-GB"), { weekday: "narrow" }) + '</small></div>'; }).join("") + '</div>' +
    '<div class="habit-list">' + HABITS.map(h => { const ok = today.includes(h[0]); return '<button class="habit ' + (ok ? "on" : "") + '" data-act="y-habit" data-id="' + h[0] + '" aria-pressed="' + ok + '"><span class="tick">' + (ok ? "✓" : "") + '</span>' + tr(h[1], h[2]) + '</button>'; }).join("") + '</div>' +
    '<p class="muted-note">' + tr("Gardé sur cet appareil uniquement.", "Kept on this device only.") + '</p>' + footer();
}

// ---------- Mes duas ----------
function duas() {
  const list = load(K11.duas, []);
  const item = d => '<article class="saved-item ' + (d.answered ? "answered" : "") + '"><div class="saved-ref">' + new Date(d.date).toLocaleDateString(tr("fr-FR", "en-GB"), { dateStyle: "long" }) + (d.answered ? " · " + tr("Exaucée, alhamdulillah", "Answered, alhamdulillah") : "") + '</div><p>' + esc(d.text) + '</p>' +
    '<div class="saved-actions"><button data-act="y-answered" data-id="' + d.id + '">' + (d.answered ? tr("Remettre en attente", "Mark as waiting") : tr("Marquer exaucée", "Mark as answered")) + '</button> <button data-act="y-deldua" data-id="' + d.id + '">' + t("del") + '</button></div></article>';
  return pageHead(tr("Entre toi et Allah", "Between you and Allah"), tr("Mes duas", "My duas"), tr("Note ce que tu demandes. Reviens voir le chemin parcouru.", "Write what you ask for. Come back to see the road travelled.")) +
    '<div class="journal-box"><label class="field-label" for="duaText">' + tr("Ma demande", "My request") + '</label><textarea id="duaText" maxlength="1000" placeholder="' + tr("Ô Allah…", "O Allah…") + '"></textarea>' +
    '<div class="journal-footer"><small>' + tr("Gardé sur cet appareil uniquement.", "Kept on this device only.") + '</small><button class="primary-btn" data-act="y-adddua">' + tr("Ajouter", "Add") + '</button></div></div>' +
    '<div class="saved-list">' + (list.length ? list.map(item).join("") : '<div class="empty">' + tr("Aucune dua notée pour le moment.", "No dua written yet.") + '</div>') + '</div>' + footer();
}

// ---------- Aide ----------
const tel = (n, label) => '<a class="tel" href="tel:' + n + '"><span>' + label + '</span><b>' + n + '</b></a>';
function help() {
  return pageHead(tr("Tu n’as pas à rester seul", "You do not have to be alone"), tr("J’ai besoin d’aide", "I need help"),
    tr("Si tu es en danger, ou si tu penses à te faire du mal, appelle les secours maintenant et demande à quelqu’un de rester avec toi.",
       "If you are in danger, or thinking of hurting yourself, call emergency services now and ask someone to stay with you.")) +
    '<div class="setting-card"><h3>Sénégal</h3>' + tel("1515", tr("SAMU (urgence médicale)", "SAMU (medical emergency)")) + tel("18", tr("Sapeurs-pompiers", "Fire brigade")) + tel("17", "Police") + '</div>' +
    '<div class="setting-card"><h3>France</h3>' + tel("3114", tr("Prévention du suicide, jour et nuit", "Suicide prevention, day and night")) + tel("15", "SAMU") + tel("112", tr("Urgences", "Emergency")) + '</div>' +
    '<div class="setting-card"><h3>' + tr("Ailleurs", "Elsewhere") + '</h3><p>' + tr("Appelle le numéro d’urgence de ton pays ou va à l’hôpital le plus proche.", "Call your country’s emergency number or go to the nearest hospital.") + '</p></div>' +
    '<div class="setting-card"><h3>' + tr("Parler à quelqu’un", "Talk to someone") + '</h3><p>' + tr("Tu peux envoyer ce message tel quel à une personne de confiance.", "You can send this message as it is to someone you trust.") + '</p>' +
    '<p class="quote-msg">' + tr("« Je ne vais pas bien et j’ai besoin de parler. Peux-tu m’appeler ? »", "“I am not doing well and I need to talk. Can you call me?”") + '</p>' +
    '<a class="btn primary" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(tr("Je ne vais pas bien et j’ai besoin de parler. Peux-tu m’appeler ?", "I am not doing well and I need to talk. Can you call me?")) + '">' + tr("Envoyer sur WhatsApp", "Send on WhatsApp") + '</a></div>' + footer();
}

// ---------- Confidentialité ----------
function privacy() {
  const sec = (h, p) => '<div class="setting-card"><h3>' + h + '</h3><p>' + p + '</p></div>';
  const mail = CFG.contactEmail ? ' <a href="mailto:' + esc(CFG.contactEmail) + '">' + esc(CFG.contactEmail) + '</a>' : "";
  return pageHead("YAKIN", tr("Confidentialité", "Privacy"), "") +
    sec(tr("Sans compte", "Without an account"), tr("Favoris, journal, duas, suivi et réglages restent sur cet appareil.", "Favourites, journal, duas, tracker and settings stay on this device.")) +
    sec(tr("Avec un compte", "With an account"), tr("Ton e-mail, ton prénom, tes favoris, ton journal, ta progression et ton rappel du matin sont enregistrés chez Supabase, notre hébergeur de données. Les règles d’accès réservent tes lignes à ton compte. Le journal n’est pas chiffré de bout en bout : la personne qui administre la base peut techniquement le lire. Les duas et le suivi restent sur l’appareil.",
      "Your email, first name, favourites, journal, progress and morning reminder are stored with Supabase, our data host. Access rules reserve your rows for your account. The journal is not end-to-end encrypted: whoever administers the database can technically read it. Duas and tracker stay on the device.")) +
    sec(tr("Position et notifications", "Location and notifications"), tr("Ta position sert au calcul des prières sur l’appareil et n’est pas envoyée. Si tu actives les notifications à distance, nous enregistrons l’abonnement de ton navigateur, l’heure, le fuseau et la langue.", "Your location is used to calculate prayer times on the device and is not sent. If you turn on remote notifications, we store your browser subscription, time, time zone and language.")) +
    sec(tr("Publicité et suivi", "Ads and tracking"), tr("Pas de publicité ni d’outil de mesure d’audience. La bibliothèque de connexion est chargée depuis esm.sh, qui voit l’adresse IP comme tout serveur web.", "No ads and no analytics. The sign-in library is loaded from esm.sh, which sees the IP address like any web server.")) +
    sec(tr("Tes droits", "Your rights"), tr("Tu peux exporter et effacer tes données locales depuis « Compte ». Pour supprimer ton compte et les données en ligne, écris à l’équipe YAKIN.", "You can export and erase local data from “Account”. To delete your account and online data, write to the YAKIN team.") + mail) + footer();
}

// ---------- Accueil ----------
function hijri() {
  try { return new Intl.DateTimeFormat(tr("fr-FR", "en-GB") + "-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(new Date()); }
  catch (e) { return ""; }
}
const tile = (page, ic, fr, en) => '<button class="tile" data-go="' + page + '">' + icon(ic) + '<span>' + tr(fr, en) + '</span></button>';
function homeV11() {
  const d = dailyReminder(), p = dailyPause();
  return morningBannerHTML() + installCard(true) +
    '<section class="greet"><p class="eyebrow">Assalamou alaykoum · ' + esc(hijri()) + '</p><h1 class="heading">' + tr("Comment va ton cœur aujourd’hui\u00a0?", "How is your heart today?") + '</h1></section>' +
    '<div class="chips moods">' + TOPICS.map(x => '<button class="chip" data-act="topic" data-id="' + x.id + '">' + x.icon + esc(tr(SHORT[x.id][0], SHORT[x.id][1])) + '</button>').join("") + '</div>' +
    prayerCard() + ramadanCard() +
    (d ? '<section class="daily-card"><div class="daily-top"><span class="pill">' + t("dailyLabel") + '</span><button class="icon-btn" data-act="fav" data-id="' + d.id + '" aria-label="' + (S.favs.includes(d.id) ? t("unsave") : t("save")) + '">' + (S.favs.includes(d.id) ? "♥" : "♡") + '</button></div>' +
      '<h3 class="daily-title">' + esc(L(d.title)) + '</h3><div class="daily-passage">' + passageBlock(d) + '</div><div class="daily-bottom"><p>' + esc(L(d.text)) + '</p><div class="btn-row">' + imgBtn("reminder", d.id) +
      '<button class="btn" data-act="share" data-id="' + d.id + '">' + t("share") + '</button></div></div></section>' : "") +
    '<div class="tiles">' + tile("adhkar", "beads", "Adhkar", "Adhkar") + tile("tracker", "check", "Mon rythme", "My rhythm") + tile("duas", "hands", "Mes duas", "My duas") +
      tile("journal", "pen", "Journal", "Journal") + tile("journeys", "path", "Parcours", "Journeys") + tile("pauses", "leaf", "Pauses", "Pauses") + '</div>' +
    '<section class="pause-strip"><p class="kind">' + t("pauseOfDay") + '</p><p class="pause-text">' + esc(S.lang === "en" ? p.en : p.fr) + '</p><button class="quiet-btn" data-go="pauses">' + t("seeAllPauses") + '</button></section>' +
    verseCarousel() +
    '<button class="help-link" data-go="help">' + icon("help") + tr("Ça ne va vraiment pas ? Trouver de l’aide", "Really not okay? Find help") + '</button>' + footer();
}
const SHORT = { work: ["Travail", "Work"], finance: ["Argent", "Money"], destiny: ["Destin", "Destiny"], future: ["Anxiété", "Anxiety"], prayer: ["Prière", "Prayer"],
  loss: ["Perte", "Loss"], lonely: ["Solitude", "Lonely"], mistake: ["Regret", "Regret"], tired: ["Fatigue", "Tired"], grateful: ["Gratitude", "Gratitude"] };

function moreV11() {
  const items = [
    ["feel", "heart", "Émotions", "Feelings", "Un rappel pour ce que tu traverses", "A reminder for what you are going through"],
    ["ramadan", "moon", "Ramadan", "Ramadan", "30 jours et les heures du jeûne", "30 days and the fasting times"],
    ["adhkar", "beads", "Adhkar et tasbih", "Adhkar and tasbih", "Matin, soir et compteur", "Morning, evening and counter"],
    ["tracker", "check", "Mon rythme", "My rhythm", "Prières et habitudes", "Prayers and habits"],
    ["duas", "hands", "Mes duas", "My duas", "Ce que tu demandes à Allah", "What you ask Allah for"],
    ["journal", "pen", "Mon journal", "My journal", "Un espace pour tes pensées", "A space for your thoughts"],
    ["journeys", "path", "Parcours", "Journeys", "Avancer à ton rythme", "Move at your own pace"],
    ["pauses", "leaf", "Pauses", "Pauses", "Des mots courts pour respirer", "Short words to breathe"],
    ["favorites", "heart", "Mes favoris", "My favourites", "Ce que tu as gardé", "What you kept"],
    ["help", "help", "J’ai besoin d’aide", "I need help", "Numéros d’urgence", "Emergency numbers"],
    ["privacy", "shield", "Confidentialité", "Privacy", "Ce que devient ce que tu écris", "What happens to what you write"]
  ];
  return pageHead("YAKIN", t("moreTitle"), t("moreSub")) + '<div class="more-grid">' + items.map(x => '<button class="more-item" data-go="' + x[0] + '"><span class="more-icon">' + icon(x[1]) + '</span><span class="more-copy"><strong>' + tr(x[2], x[3]) + '</strong><small>' + tr(x[4], x[5]) + '</small></span><span class="more-arrow">↗</span></button>').join("") + '</div>' + footer();
}
Object.assign(VIEWS, { home: homeV11, more: moreV11, prayer, ramadan, adhkar, tracker, duas, help, privacy });

// ---------- Événements ----------
document.addEventListener("click", (e) => {
  const el = e.target.closest('[data-act^="y-"]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  const keep = () => { const y = window.scrollY; render(); window.scrollTo({ top: y, behavior: "instant" }); };
  if (act === "y-time") { Y.adhkarTime = el.dataset.v; keep(); }
  if (act === "y-counter") { Y.counter = el.dataset.v; keep(); }
  if (act === "y-dhikr") {
    const a = ADHKAR.find(x => x.id === id), st = dayStore(K11.adhkar), k = el.dataset.time + id;
    if ((st.v[k] || 0) < a.n) { st.v[k] = (st.v[k] || 0) + 1; save(K11.adhkar, st); if (navigator.vibrate) navigator.vibrate(st.v[k] === a.n ? 60 : 12); keep(); }
  }
  if (act === "y-count" || act === "y-reset") {
    const st = dayStore(K11.tasbih), c = TASBIH.find(x => x.id === Y.counter);
    st.v[c.id] = act === "y-reset" ? 0 : (st.v[c.id] || 0) + 1; save(K11.tasbih, st);
    if (navigator.vibrate) navigator.vibrate(st.v[c.id] && st.v[c.id] % c.goal === 0 ? 80 : 10);
    $("tasbihNum").textContent = st.v[c.id]; $("tasbihGoal").textContent = (st.v[c.id] % c.goal) + " / " + c.goal;
  }
  if (act === "y-habit") {
    const all = load(K11.track, {}), d = localDay(), cur = all[d] || [];
    all[d] = cur.includes(id) ? cur.filter(x => x !== id) : cur.concat(id); save(K11.track, all); keep();
  }
  if (act === "y-ramdone") {
    const all = load(K11.ramDone, {}), y = ramStart().slice(0, 4), i = Number(el.dataset.i), cur = all[y] || [];
    all[y] = cur.includes(i) ? cur.filter(x => x !== i) : cur.concat(i); save(K11.ramDone, all); keep();
  }
  if (act === "y-adddua") {
    const text = $("duaText").value.trim();
    if (!text) { toast(tr("Écris ta demande avant d’ajouter.", "Write your request first.")); return; }
    save(K11.duas, [{ id: String(Date.now()), text, date: new Date().toISOString(), answered: false }].concat(load(K11.duas, []))); keep();
  }
  if (act === "y-answered") { save(K11.duas, load(K11.duas, []).map(d => d.id === id ? Object.assign(d, { answered: !d.answered }) : d)); keep(); }
  if (act === "y-deldua" && confirm(tr("Supprimer cette dua ?", "Delete this dua?"))) { save(K11.duas, load(K11.duas, []).filter(d => d.id !== id)); keep(); }
  if (act === "y-geo") {
    if (!navigator.geolocation) { toast(tr("Position indisponible ici. Choisis une ville.", "Location unavailable. Choose a city.")); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      save(K11.place, { name: tr("Ma position", "My location"), lat: pos.coords.latitude, lng: pos.coords.longitude, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }); render();
    }, () => toast(tr("Position refusée. Choisis une ville.", "Location denied. Choose a city.")), { timeout: 10000 });
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "city") { const c = CITIES.find(x => x[0] === e.target.value); if (c) { save(K11.place, { name: c[0], lat: c[1], lng: c[2], tz: c[3] }); render(); } }
  if (e.target.id === "method") { save(K11.method, e.target.value); render(); }
  if (e.target.id === "ramStart" && e.target.value) { save(K11.ramadan, e.target.value); render(); }
});
// Comptes à rebours ; l’écran est recalculé quand l’échéance est passée.
setInterval(() => {
  const els = document.querySelectorAll("[data-until]");
  let over = false;
  els.forEach(el => { const at = new Date(Number(el.dataset.until)); if (at <= new Date()) over = true; el.textContent = until(at); });
  if (over) render();
}, 20000);
