// YAKIN — application du site. Fichier chargé après config.js et js/content.js.
// Les textes d’interface (UI) sont en français et en anglais.

const UI = {
  fr: {
    navPrayer: "Prières", navRamadan: "Ramadan", navAdhkar: "Adhkar", navDuas: "Mes duas", navHelp: "J’ai besoin d’aide", saveBtn: "Enregistrer", savedBtn: "Enregistré", tagline: "TRUST BEYOND WHAT YOU SEE", mySpace: "Mon espace", findReminder: "Trouver un rappel",
    navHome: "Accueil", navPauses: "Pauses", navFeel: "Émotions", navJourneys: "Parcours", navJournal: "Journal", navFav: "Favoris", navMore: "Explorer", moreTitle: "Explorer YAKIN", moreSub: "Retrouve tes espaces et tes outils.", morePauses: "Pauses spirituelles", moreJourneys: "Parcours", moreJournal: "Mon journal", moreFavorites: "Mes favoris", moreAccount: "Compte et réglages",
    menu: "Menu principal", sideQuote: "Tu n’as pas besoin de tout comprendre pour avancer avec confiance.",
    heroEyebrow: "YAKIN · Trust Beyond What You See",
    heroTitle: "La vie ne se déroule pas toujours comme on l’espère.",
    heroSub: "YAKIN est un espace pour retrouver la confiance en Allah, prendre du recul dans les moments difficiles et garder en tête les repères qui permettent d’avancer.",
    heroCta: "Ce que je traverse", heroCta2: "Explorer les parcours",
    dailyLabel: "✦ Rappel du jour", dailyLink: "Un rappel adapté à ce que je vis ↗",
    pauseOfDay: "Pause du jour", seeAllPauses: "Toutes les pauses ↗",
    weighsEyebrow: "Commencer ici", weighsTitle: "Qu’est-ce qui pèse sur ton cœur ?", weighsSub: "Choisis ce qui se rapproche le plus de ce que tu ressens.",
    moreTopics: "Voir tous les thèmes ↗",
    quote: "Tu peux ne pas connaître la suite, et avancer quand même.", quoteCap: "Une pensée pour aujourd’hui : réflexion YAKIN, pas une citation religieuse.",
    journeysEyebrow: "Aller plus loin", journeysTitle: "Des parcours pour grandir", seeAll: "Tout voir ↗",
    feelEyebrow: "Mes émotions", feelTitle: "Qu’est-ce que tu traverses ?",
    feelSub: "Il n’y a pas de bonne ou de mauvaise réponse. Choisis simplement ce qui ressemble à ton moment présent.",
    reflectionNote: "Réflexion rédigée par YAKIN, qui n’est pas un texte révélé.", actionLabel: "Action à envisager",
    save: "♡ Enregistrer", unsave: "♥ Retirer des favoris", share: "↗ Partager", toJournal: "✎ Dans mon journal",
    another: "Voir un autre rappel sur ce sujet ↻", noReminder: "Aucun rappel disponible pour ce thème pour le moment. Explore un autre thème.",
    draft: "",
    pausesEyebrow: "Une pause", pausesTitle: "Quelques mots pour respirer.", pausesSub: "Des rappels courts, à lire quand tu en as besoin.",
    pausesNote: "Ces phrases sont des rappels rédigés par YAKIN. Les références coraniques sont indiquées lorsqu’elles existent.",
    journeysSub: "Des étapes simples pour approfondir ta relation à Allah, sans pression ni course à la perfection.",
    backJourneys: "← Retour aux parcours", stepsDone: "étapes faites", resume: "Reprendre", start: "Commencer",
    keepJourney: "Garder cette réflexion dans mon journal", journeyFr: "Ce parcours est disponible en français pour l’instant.",
    journalEyebrow: "Mon espace privé", journalTitle: "Dépose ce que tu portes.",
    journalSub: "Quelques mots suffisent. Tu n’as pas besoin de tout organiser ni de trouver immédiatement une solution.",
    localNote: "Ces notes restent sur cet appareil. Elles ne sont ni envoyées en ligne, ni synchronisées, ni visibles par d’autres personnes.",
    moodQ: "Comment te sens-tu aujourd’hui ?", nextPrompt: "Autre question ↻", placeholder: "Écris librement…",
    saveNote: "Enregistrer la note", storedHere: "Stocké sur cet appareil uniquement.",
    entriesEyebrow: "Ton chemin", entriesTitle: "Tes dernières entrées", allMoods: "Toutes les humeurs",
    emptyJournal: "Aucune note pour le moment. Écrire quelques lignes peut aider à voir plus clair.",
    del: "Supprimer", confirmDel: "Supprimer cette note ? Cette action est définitive.",
    errEmpty: "Écris au moins quelques mots avant d’enregistrer.", noteSaved: "Note enregistrée.",
    ideaPrefix: "Ce rappel me parle : ", reflexion: "Réflexion",
    favEyebrow: "À retrouver plus tard", favTitle: "Tes rappels sauvegardés.", favSub: "Garde près de toi les mots qui t’aident à avancer.",
    emptyFav: "Tu n’as encore enregistré aucun rappel ni aucune pause. Touche ♡ pour les garder ici.",
    favNote: "Les favoris sont stockés sur cet appareil.", remove: "Retirer", seeTopic: "Voir ce thème",
    profEyebrow: "Mon espace", profTitle: "Ton espace, à ton rythme.", profSub: "Ton rappel du matin, ton compte et tes données.",
    morningTitle: "Rappel du matin",
    morningDesc: "Reçois chaque matin un rappel, à l’heure que tu choisis. Tu peux désactiver cette option à tout moment.",
    morningToggle: "Recevoir un rappel chaque matin", timeLabel: "Heure",
    morningNote: "Chaque matin, à l’heure choisie, tu reçois une notification avec un rappel, même quand YAKIN est fermé. Sur iPhone, ajoute d’abord YAKIN à ton écran d’accueil.",
    accountTitle: "Compte", accountDesc: "Avec un compte, tu retrouves tes favoris, ton journal et tes parcours sur tous tes appareils, avec un accès strictement privé.",
    createAccount: "Créer un compte", login: "Se connecter", accountNote: "Les comptes ne sont pas encore actifs dans cet aperçu.",
    dataTitle: "Tes données", dataDesc: "Favoris, parcours et journal restent sur cet appareil. Tu peux exporter une copie ou tout effacer.",
    exportBtn: "Exporter mes données", hideExport: "Masquer l’export", copyJson: "Copier le JSON",
    clearBtn: "Effacer mes données locales", clearConfirm: "Effacer les favoris, les parcours et le journal de cet appareil ? Cette action est définitive.",
    aboutTitle: "À propos de YAKIN",
    aboutText: "YAKIN est un compagnon spirituel. Il ne remplace ni les conseils d’une personne religieuse qualifiée, ni un accompagnement médical ou psychologique. Les versets et hadiths sont présentés avec leur référence et une traduction identifiée comme telle. Les réflexions sont rédigées par YAKIN et ne sont jamais présentées comme des textes révélés.",
    langTitle: "Langue", langNote: "Français et anglais. Les textes en anglais sont rédigés en anglais, et non traduits mot à mot.",
    footer: "Un compagnon spirituel, pas un substitut à un accompagnement professionnel ou religieux.",
    toastFav: "Enregistré dans tes favoris.", toastUnfav: "Retiré de tes favoris.",
    toastShare: "Texte copié pour le partage.", toastShareNo: "Le partage n’est pas disponible sur cet appareil.",
    toastCopied: "JSON copié.", toastCopyNo: "Copie impossible ici. Sélectionne le texte et copie-le à la main.",
    toastKept: "Réflexion ajoutée à ton journal.", toastCleared: "Données locales effacées.",
    toastMorningOn: "Ton rappel du matin est activé à ", toastMorningOff: "Rappel du matin désactivé.", toastTime: "Heure du rappel enregistrée : ",
    morningHead: "Ton rappel du matin", close: "Fermer", keepIt: "♡ Garder ce rappel", inFav: "♥ Dans tes favoris",
    notifTitle: "YAKIN · Ton rappel du matin", extraPause: "Pause"
  },
  en: {
    navPrayer: "Prayers", navRamadan: "Ramadan", navAdhkar: "Adhkar", navDuas: "My duas", navHelp: "I need help", saveBtn: "Save", savedBtn: "Saved", tagline: "TRUST BEYOND WHAT YOU SEE", mySpace: "My space", findReminder: "Find a reminder",
    navHome: "Home", navPauses: "Pauses", navFeel: "Feelings", navJourneys: "Journeys", navJournal: "Journal", navFav: "Favourites", navMore: "Explore", moreTitle: "Explore YAKIN", moreSub: "Your spaces and tools, all in one place.", morePauses: "Spiritual pauses", moreJourneys: "Journeys", moreJournal: "My journal", moreFavorites: "My favourites", moreAccount: "Account and settings",
    menu: "Main menu", sideQuote: "You don’t need to understand everything to move forward with trust.",
    heroEyebrow: "YAKIN · Trust Beyond What You See",
    heroTitle: "Life does not always unfold the way we hope.",
    heroSub: "YAKIN is a space to reconnect with trust in Allah, step back in difficult moments, and keep in mind the anchors that help us move forward.",
    heroCta: "What I’m going through", heroCta2: "Explore journeys",
    dailyLabel: "✦ Reminder of the day", dailyLink: "A reminder for what I’m living ↗",
    pauseOfDay: "Pause of the day", seeAllPauses: "All pauses ↗",
    weighsEyebrow: "Start here", weighsTitle: "What is weighing on your heart?", weighsSub: "Choose what is closest to what you feel.",
    moreTopics: "See all topics ↗",
    quote: "You may not know what comes next, and still move forward.", quoteCap: "A thought for today: a YAKIN reflection, not a religious quotation.",
    journeysEyebrow: "Go further", journeysTitle: "Journeys to grow with", seeAll: "See all ↗",
    feelEyebrow: "My feelings", feelTitle: "What are you going through?",
    feelSub: "There is no right or wrong answer. Simply choose what looks like your present moment.",
    reflectionNote: "A reflection written by YAKIN, not a revealed text.", actionLabel: "An action to consider",
    save: "♡ Save", unsave: "♥ Remove from favourites", share: "↗ Share", toJournal: "✎ In my journal",
    another: "See another reminder on this topic ↻", noReminder: "No reminder is available for this topic yet. Try another topic.",
    draft: "",
    pausesEyebrow: "A pause", pausesTitle: "A few words to breathe.", pausesSub: "Short reminders, to read when you need them.",
    pausesNote: "These phrases are reminders written by YAKIN. Quranic references are given where they exist.",
    journeysSub: "Simple steps to deepen your relationship with Allah, without pressure or a race for perfection.",
    backJourneys: "← Back to journeys", stepsDone: "steps done", resume: "Resume", start: "Start",
    keepJourney: "Keep this reflection in my journal", journeyFr: "This journey is available in French for now.",
    journalEyebrow: "My private space", journalTitle: "Put down what you carry.",
    journalSub: "A few words are enough. You do not need to organise everything or find a solution right away.",
    localNote: "These notes stay on this device. They are not sent online, not synced, and not visible to anyone else.",
    moodQ: "How are you feeling today?", nextPrompt: "Another question ↻", placeholder: "Write freely…",
    saveNote: "Save the note", storedHere: "Stored on this device only.",
    entriesEyebrow: "Your path", entriesTitle: "Your latest entries", allMoods: "All moods",
    emptyJournal: "No notes yet. Writing a few lines can help you see things more clearly.",
    del: "Delete", confirmDel: "Delete this note? This cannot be undone.",
    errEmpty: "Write at least a few words before saving.", noteSaved: "Note saved.",
    ideaPrefix: "This reminder speaks to me: ", reflexion: "Reflection",
    favEyebrow: "To find again later", favTitle: "Your saved reminders.", favSub: "Keep close the words that help you move forward.",
    emptyFav: "You have not saved any reminder or pause yet. Tap ♡ to keep them here.",
    favNote: "Favourites are stored on this device.", remove: "Remove", seeTopic: "See this topic",
    profEyebrow: "My space", profTitle: "Your space, at your pace.", profSub: "Your morning reminder, your account and your data.",
    morningTitle: "Morning reminder",
    morningDesc: "Receive a reminder every morning, at the time you choose. You can turn this off at any time.",
    morningToggle: "Receive a reminder each morning", timeLabel: "Time",
    morningNote: "Every morning, at the time you choose, you receive a notification with a reminder, even when YAKIN is closed. On iPhone, first add YAKIN to your home screen.",
    accountTitle: "Account", accountDesc: "With an account, you find your favourites, journal and journeys on all your devices, with strictly private access.",
    createAccount: "Create an account", login: "Sign in", accountNote: "Accounts are not active in this preview yet.",
    dataTitle: "Your data", dataDesc: "Favourites, journeys and journal stay on this device. You can export a copy or erase everything.",
    exportBtn: "Export my data", hideExport: "Hide the export", copyJson: "Copy the JSON",
    clearBtn: "Erase my local data", clearConfirm: "Erase the favourites, journeys and journal on this device? This cannot be undone.",
    aboutTitle: "About YAKIN",
    aboutText: "YAKIN is a spiritual companion. It does not replace advice from a qualified religious person, nor medical or psychological support. Verses and hadiths are shown with their reference and a translation labelled as such. Reflections are written by YAKIN and are never presented as revealed texts.",
    langTitle: "Language", langNote: "French and English. The English texts are written in English, not translated word for word.",
    footer: "A spiritual companion, not a substitute for professional or religious support.",
    toastFav: "Saved to your favourites.", toastUnfav: "Removed from your favourites.",
    toastShare: "Text copied for sharing.", toastShareNo: "Sharing is not available on this device.",
    toastCopied: "JSON copied.", toastCopyNo: "Copying is not possible here. Select the text and copy it by hand.",
    toastKept: "Reflection added to your journal.", toastCleared: "Local data erased.",
    toastMorningOn: "Your morning reminder is set for ", toastMorningOff: "Morning reminder turned off.", toastTime: "Reminder time saved: ",
    morningHead: "Your morning reminder", close: "Close", keepIt: "♡ Keep this reminder", inFav: "♥ In your favourites",
    notifTitle: "YAKIN · Your morning reminder", extraPause: "Pause"
  }
};



// ============================================================
// ÉTAT, STOCKAGE ET CONFIGURATION
// ============================================================

const CFG = window.YAKIN_CONFIG || {};
const REMOTE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
const SHOW_DRAFTS = CFG.showDrafts !== false;
let acc = null; // module de compte, chargé seulement si REMOTE

const KEY = {
  lang: "yakin.lang.v1", fav: "yakin.favorites.v1", jr: "yakin.journeys.v1", jo: "yakin.journal.v1",
  morning: "yakin.morning.v1", morningLast: "yakin.morning.last.v1", installDismissed: "yakin.install.dismissed.v1"
};

function load(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

const S = {
  lang: load(KEY.lang, "fr"), page: "home", topic: null, journey: null, offset: 0,
  favs: load(KEY.fav, []), prog: load(KEY.jr, {}), entries: load(KEY.jo, []),
  morning: load(KEY.morning, { enabled: false, time: "07:00" }), morningBanner: false,
  draft: "", mood: "calme", filter: "all", err: "", prompt: 0, showExport: false,
  user: null, authMode: "login", authMsg: "", authError: false, installEvt: null
};

// Textes ajoutés pour le site (compte, installation, notifications)
Object.assign(UI.fr, {
  navAccount: "Compte", accEyebrow: "Mon compte", accTitle: "Ton espace personnel.",
  accSub: "Tes favoris, ton rappel du matin et ton journal, sur tous tes appareils si tu crées un compte.",
  accLocalTitle: "Mode sans compte", accLocalText: "Les comptes ne sont pas encore activés sur ce site. Tes favoris et ton journal restent sur cet appareil.",
  accHello: "Bonjour", accSynced: "Tes données sont synchronisées avec ton compte.", logout: "Se déconnecter",
  signupTab: "Créer un compte", loginTab: "Se connecter", email: "Adresse e-mail", password: "Mot de passe",
  name: "Prénom (facultatif)", submitLogin: "Se connecter", submitSignup: "Créer mon compte",
  forgot: "Mot de passe oublié ?", resetSent: "Si cette adresse existe, un lien de réinitialisation vient d’être envoyé.",
  checkEmail: "Vérifie ta boîte mail pour confirmer ton compte, puis connecte-toi.",
  authFailed: "Impossible de te connecter. Vérifie tes informations.", needEmail: "Indique ton adresse e-mail.",
  passwordShort: "Le mot de passe doit contenir au moins 8 caractères.",
  installTitle: "Installer YAKIN", installText: "Ajoute YAKIN à ton écran d’accueil pour l’ouvrir comme une application.",
  installBtn: "Installer YAKIN", installIos: "Sur iPhone : ouvre ce site dans Safari, touche Partager, puis « Sur l’écran d’accueil ».",
  installOther: "Dans le menu de ton navigateur, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».",
  installDone: "YAKIN est installée sur cet appareil.", installBanner: "Installe YAKIN pour un accès direct, comme une application.",
  later: "Plus tard", notifDenied: "Les notifications sont bloquées dans ton navigateur. Tu peux les autoriser dans les réglages du site.",
  notifUnsupported: "Ce navigateur ne permet pas les notifications. Le rappel s’affichera dans l’application.",
  morningOn: "Rappel activé. Il arrivera à l’heure choisie tant que YAKIN est ouvert, ou installé et autorisé.",
  favSynced: "Favoris synchronisés.", syncError: "La synchronisation a échoué. Tes données locales sont conservées.",
  accountFavs: "Mes favoris", noFavsAccount: "Tu n’as pas encore de favoris. Touche ♡ sur un rappel ou une pause.",
  mySettings: "Rappel du matin et données", lastSync: "Synchronisation"
});
Object.assign(UI.en, {
  navAccount: "Account", accEyebrow: "My account", accTitle: "Your personal space.",
  accSub: "Your favourites, your morning reminder and your journal, on all your devices once you create an account.",
  accLocalTitle: "No-account mode", accLocalText: "Accounts are not active on this site yet. Your favourites and journal stay on this device.",
  accHello: "Hello", accSynced: "Your data is synced with your account.", logout: "Sign out",
  signupTab: "Create an account", loginTab: "Sign in", email: "Email address", password: "Password",
  name: "First name (optional)", submitLogin: "Sign in", submitSignup: "Create my account",
  forgot: "Forgot your password?", resetSent: "If this address exists, a reset link has just been sent.",
  checkEmail: "Check your inbox to confirm your account, then sign in.",
  authFailed: "Unable to sign you in. Check your details.", needEmail: "Enter your email address.",
  passwordShort: "The password must be at least 8 characters long.",
  installTitle: "Install YAKIN", installText: "Add YAKIN to your home screen to open it like an app.",
  installBtn: "Install YAKIN", installIos: "On iPhone: open this site in Safari, tap Share, then “Add to Home Screen”.",
  installOther: "In your browser menu, choose “Install app” or “Add to Home screen”.",
  installDone: "YAKIN is installed on this device.", installBanner: "Install YAKIN for direct access, like an app.",
  later: "Later", notifDenied: "Notifications are blocked in your browser. You can allow them in the site settings.",
  notifUnsupported: "This browser does not support notifications. The reminder will appear in the app.",
  morningOn: "Reminder set. It will arrive at the chosen time while YAKIN is open, or installed and allowed.",
  favSynced: "Favourites synced.", syncError: "Sync failed. Your local data is kept.",
  accountFavs: "My favourites", noFavsAccount: "You have no favourites yet. Tap ♡ on a reminder or a pause.",
  mySettings: "Morning reminder and data", lastSync: "Sync"
});

const t = k => (UI[S.lang] && UI[S.lang][k]) || UI.fr[k] || k;
const L = o => (o == null ? "" : typeof o === "string" ? o : (o[S.lang] || o.fr || ""));
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const visible = () => REMINDERS.filter(r => r.status !== "draft" || SHOW_DRAFTS);
const topicOf = id => TOPICS.find(x => x.id === id);
const journeyDone = id => (S.prog[id] || []).length;
const dayIndex = () => Math.floor(Date.now() / 86400000);
const kindLabel = r => (({ coran: { fr: "Coran", en: "Qur’an" }, hadith: { fr: "Hadith", en: "Hadith" }, vie: { fr: "Réflexion YAKIN", en: "YAKIN reflection" } })[r.kind] || {})[S.lang] || "";
const moodLabel = k => { const m = MOODS.find(x => x.k === k); if (m) return m[S.lang]; return k === "reflexion" ? t("reflexion") : k; };
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
const isStandalone = () => (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;

function reminderFor(topicId) {
  const list = visible().filter(r => r.topic === topicId);
  return list.length ? list[(dayIndex() + S.offset) % list.length] : null;
}
function itemById(id) { return visible().find(r => r.id === id) || PAUSES.find(p => p.id === id) || null; }

function toast(msg) {
  const el = $("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("show"), 3000);
}

async function shareText(title, text) {
  const url = location.href.split("#")[0];
  if (navigator.share) { try { await navigator.share({ title, text, url }); return ""; } catch (e) { return ""; } }
  try { await navigator.clipboard.writeText(title + "\n" + text + "\n" + url); return t("toastShare"); }
  catch (e) { return t("toastShareNo"); }
}

// ============================================================
// FAVORIS, JOURNAL, RAPPEL DU MATIN (locaux + synchronisés si compte)
// ============================================================

// Une action qui n’a pas pu partir est gardée et rejouée à la prochaine synchronisation.
const OWNER = "yakin.owner.v1", PENDING = "yakin.pending.v1";
function runOp(op) {
  const u = S.user.id;
  if (op.t === "fav") return op.add ? acc.addFavorite(u, op.id) : acc.removeFavorite(u, op.id);
  if (op.t === "step") return op.add ? acc.addStep(u, op.j, op.i) : acc.removeStep(u, op.j, op.i);
  if (op.t === "del") return acc.removeJournal(op.id);
  if (op.t === "morning") return acc.saveMorning(u, S.morning);
}
async function remoteOp(op) {
  if (!S.user || !acc) { if (load(OWNER, "")) save(PENDING, load(PENDING, []).concat(op)); return; }
  try { await runOp(op); }
  catch (e) { save(PENDING, load(PENDING, []).concat(op)); toast(t("syncError")); }
}
async function toggleFav(id) {
  const adding = !S.favs.includes(id);
  S.favs = adding ? S.favs.concat([id]) : S.favs.filter(x => x !== id);
  save(KEY.fav, S.favs);
  toast(adding ? t("toastFav") : t("toastUnfav"));
  await remoteOp({ t: "fav", id, add: adding });
}
async function persistMorning() {
  save(KEY.morning, S.morning);
  await remoteOp({ t: "morning" });
  await syncPush();
}
// Abonnement aux notifications : le serveur enverra le rappel même si le site est fermé.
function urlBase64ToUint8Array(b64) {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function postPush(body) {
  const res = await fetch(CFG.supabaseUrl + "/functions/v1/subscribe-push", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error("push " + res.status);
}

async function syncPush() {
  if (!CFG.vapidPublicKey || !CFG.supabaseUrl || !("serviceWorker" in navigator) || !("PushManager" in window)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!S.morning.enabled) {
      if (sub) { await postPush({ action: "unsubscribe", endpoint: sub.endpoint }); await sub.unsubscribe(); }
      return;
    }
    if (Notification.permission !== "granted") return;
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(CFG.vapidPublicKey) });
    await postPush({
      action: "subscribe", subscription: sub.toJSON(), time: S.morning.time,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, lang: S.lang, enabled: true
    });
  } catch (e) {
    toast(t("syncError"));
  }
}

// Efface les données personnelles de l’appareil (déconnexion, changement de compte).
function wipeLocal() {
  for (const k of [KEY.fav, KEY.jr, KEY.jo, KEY.morning, PENDING, OWNER, "yakin.duas.v1", "yakin.tracker.v1"]) { try { localStorage.removeItem(k); } catch (e) {} }
  S.favs = []; S.prog = {}; S.entries = []; S.draft = ""; S.morning = { enabled: false, time: "07:00" };
}
// Une seule synchronisation à la fois, pour ne jamais envoyer deux fois la même note.
let syncing = null;
function syncIn() {
  if (!syncing) syncing = doSync().finally(() => { syncing = null; });
  return syncing;
}
async function doSync() {
  if (!acc || !S.user) return;
  const uid = S.user.id;
  try {
    const owner = load(OWNER, "");
    if (owner && owner !== uid) wipeLocal();
    if (!load(OWNER, "")) {
      // Données créées sans compte : elles rejoignent ce compte.
      for (const id of S.favs) await acc.addFavorite(uid, id);
      for (const j of Object.keys(S.prog)) for (const i of S.prog[j]) await acc.addStep(uid, j, i);
    }
    for (const op of load(PENDING, []).slice()) { await runOp(op); save(PENDING, load(PENDING, []).slice(1)); }
    for (const e of S.entries.filter(x => !x.remote)) {
      const row = await acc.addJournal(uid, e);
      e.id = row.id; e.remote = true; save(KEY.jo, S.entries);
    }
    const remote = await acc.loadRemote();
    S.favs = remote.favorites;
    S.prog = remote.progress;
    S.entries = remote.journal.map(e => Object.assign({}, e, { remote: true }));
    if (remote.morning) S.morning = remote.morning;
    save(KEY.fav, S.favs); save(KEY.jr, S.prog); save(KEY.jo, S.entries); save(KEY.morning, S.morning); save(OWNER, uid);
    toast(t("favSynced"));
  } catch (e) {
    toast(t("syncError"));
  }
}
// ============================================================
// NOTIFICATIONS ET RAPPEL DU MATIN
// ============================================================

function notificationsAvailable() { return "Notification" in window; }

async function ensurePermission() {
  if (!notificationsAvailable()) { toast(t("notifUnsupported")); return "unsupported"; }
  if (Notification.permission === "default") {
    try { await Notification.requestPermission(); } catch (e) {}
  }
  if (Notification.permission === "denied") toast(t("notifDenied"));
  return Notification.permission;
}

// Affiche une notification : via le service worker si possible (fonctionne mieux sur mobile).
async function showNotification(title, body) {
  if (!notificationsAvailable() || Notification.permission !== "granted") return;
  try {
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    if (reg) { await reg.showNotification(title, { body, icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "yakin-morning" }); return; }
    new Notification(title, { body, icon: "icons/icon-192.png" });
  } catch (e) {}
}

function todayKey() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

function checkMorning() {
  if (!S.morning.enabled) return;
  const now = new Date();
  const [hh, mm] = S.morning.time.split(":").map(Number);
  const due = now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm);
  if (!due || load(KEY.morningLast, "") === todayKey()) return;
  save(KEY.morningLast, todayKey());
  S.morningBanner = true;
  const r = dailyReminder();
  if (r) showNotification(t("notifTitle"), L(r.title));
  if (S.page === "home") render();
}

// ============================================================
// INSTALLATION (PWA)
// ============================================================

function installCard(compact) {
  if (isStandalone()) return compact ? "" : '<div class="setting-card"><h3>' + t("installTitle") + '</h3><p>' + t("installDone") + '</p></div>';
  if (S.installEvt) {
    return '<div class="' + (compact ? "banner-install" : "setting-card") + '">' +
      (compact ? '<p>' + t("installBanner") + '</p>' : '<h3>' + t("installTitle") + '</h3><p>' + t("installText") + '</p>') +
      '<div class="actions"><button class="btn primary" data-act="install">' + t("installBtn") + '</button>' +
      (compact ? '<button class="btn" data-act="dismissInstall">' + t("later") + '</button>' : "") + '</div></div>';
  }
  if (isIOS()) {
    return '<div class="' + (compact ? "banner-install" : "setting-card") + '">' +
      (compact ? '' : '<h3>' + t("installTitle") + '</h3>') + '<p class="steps-ios">' + t("installIos") + '</p></div>';
  }
  if (compact) return "";
  return '<div class="setting-card"><h3>' + t("installTitle") + '</h3><p>' + t("installText") + '</p><p class="steps-ios">' + t("installOther") + '</p></div>';
}

// ============================================================
// BLOCS
// ============================================================

const footer = () => '<footer class="footer"><strong>YAKIN</strong><span>' + t("footer") + '</span><span>© YAKIN</span></footer>';
const draftTag = x => "";

function topicCard(x) {
  return '<button class="situation-card" data-act="topic" data-id="' + x.id + '">' +
    '<span class="emoji">' + x.icon + '</span><strong>' + esc(L(x.label)) + '</strong>' +
    '<span>' + esc(L(x.sub)) + '</span><span class="arrow">↗</span></button>';
}

function journeyCard(j) {
  const done = journeyDone(j.id), total = j.steps.length;
  return '<button class="journey-card" data-act="journey" data-jid="' + j.id + '">' +
    '<span class="journey-icon">' + j.icon + '</span>' +
    '<span class="meta" style="display:block">' + esc(L(j.meta)) + '</span>' +
    '<strong>' + esc(L(j.title)) + '</strong><p>' + esc(L(j.intro)) + '</p>' +
    '<span class="cta">' + (done ? t("resume") : t("start")) + ' →</span>' +
    '<span class="progress">' + done + ' / ' + total + ' ' + t("stepsDone") + '</span></button>';
}

function morningBannerHTML() {
  if (!S.morningBanner) return "";
  const r = dailyReminder();
  if (!r) return "";
  return '<section class="morning-banner" aria-label="' + t("morningHead") + '">' +
    '<div class="row"><p class="label">' + t("morningHead") + '</p>' +
    '<button class="linkbtn" data-act="closeMorning" aria-label="' + t("close") + '">×</button></div>' +
    '<h3>' + esc(L(r.title)) + '</h3><p>' + esc(L(r.text)) + '</p>' +
    '<button class="btn primary" data-act="fav" data-id="' + r.id + '">' + (S.favs.includes(r.id) ? t("inFav") : t("keepIt")) + '</button></section>';
}

// ============================================================
// PAGES
// ============================================================

function journeyDetail(j) {
  const done = S.prog[j.id] || [];
  const total = j.steps.length;
  const pct = Math.round((done.length / total) * 100);
  const foundations = {
    tawakkul: { ref: "Coran 3:159", fr: "« Puis, une fois que tu t’es décidé, place ta confiance en Allah. »", en: "“Once you have made a decision, put your trust in Allah.”", note: {fr:"La confiance n’annule pas la décision ni l’effort : elle vient avec eux.",en:"Trust does not cancel decision or effort; it accompanies them."} },
    sabr: { ref: "Coran 2:153", fr: "« Allah est avec les endurants. »", en: "“Allah is with those who are patient.”", note: {fr:"La patience n’oblige pas à nier la douleur ni à refuser de l’aide.",en:"Patience does not require denying pain or refusing help."} },
    qadar: { ref: "Coran 53:39", fr: "« L’homme n’obtient que le fruit de ses efforts. »", en: "“A person will only have what they strive for.”", note: {fr:"Le destin n’est pas une excuse pour renoncer à agir, ni une raison de prétendre connaître le sens de chaque événement.",en:"Destiny is not an excuse to stop acting, nor a reason to claim we know the meaning of every event."} },
    salah: { ref: "Coran 29:45", fr: "« La prière préserve de la turpitude et du blâmable. »", en: "“Prayer restrains from shameful and unjust deeds.”", note: {fr:"Revenir à la prière peut commencer modestement, sans transformer la culpabilité en obstacle supplémentaire.",en:"Returning to prayer can begin modestly, without letting guilt become another obstacle."} }
  }[j.id];
  const foundation = foundations ? '<section class="journey-foundation"><div class="eyebrow">'+(S.lang === "en" ? "A Quranic anchor" : "Un repère coranique")+'</div><blockquote>'+esc(S.lang === "en" ? foundations.en : foundations.fr)+'</blockquote><p><strong>'+esc(foundations.ref)+'</strong> · '+esc(S.lang === "en" ? foundations.note.en : foundations.note.fr)+'</p></section>' : "";
  return '<button class="quiet-btn" data-act="closeJourney" type="button">' + t("backJourneys") + '</button>' +
    '<article class="journey-detail show" style="margin-top:16px">' +
    '<div class="eyebrow">' + esc(L(j.meta)) + ' · '+(S.lang === "en" ? "YOUR OWN PACE" : "À TON RYTHME")+'</div><h1 class="heading">' + esc(L(j.title)) + '</h1>' +
    '<p class="subhead">' + esc(L(j.intro)) + '</p>' +
    '<p class="journey-intention">'+(S.lang === "en" ? "The goal is not to fix your whole life today. It is to take one honest, meaningful step, then return to it tomorrow if needed." : "Le but n’est pas de régler toute ta vie aujourd’hui. C’est de poser un pas honnête et concret, puis d’y revenir demain si nécessaire.")+'</p>' + foundation +
    '<section class="journey-progress"><div class="row-between"><strong>'+(S.lang === "en" ? "Your progress" : "Ta progression")+'</strong><span>'+done.length+' / '+total+' '+t("stepsDone")+'</span></div><div class="progress-track"><span style="width:'+pct+'%"></span></div><p class="muted-note">'+(pct === 100 ? (S.lang === "en" ? "Journey completed. Take a moment to notice what has changed." : "Parcours terminé. Prends un instant pour remarquer ce qui a changé.") : (S.lang === "en" ? "Mark each step when you have genuinely tried it — not when you have done it perfectly." : "Coche chaque étape quand tu l’as réellement essayée — pas quand tu l’as réussie parfaitement."))+'</p></section>' +
    '<h2>'+(S.lang === "en" ? "The steps" : "Les étapes")+'</h2>' +
    j.steps.map((s, i) => {
      const ok = done.includes(i);
      return '<section class="step journey-step '+(ok ? "step-complete" : "")+'"><button type="button" class="stepnum ' + (ok ? "done" : "") + '" data-act="step" data-jid="' + j.id + '" data-i="' + i + '" aria-pressed="' + ok + '">' + (ok ? "✓" : i + 1) + '</button>' +
        '<div class="step-copy"><h3>' + esc(L(s.title)) + '</h3><p>' + esc(L(s.text)) + '</p>' + stepVerse(s.verse) + '<p class="step-prompt"><strong>'+(S.lang === "en" ? "Take a moment:" : "Prends un moment :")+'</strong> '+esc(s.question ? L(s.question) : (S.lang === "en" ? "What will I take away from this step?" : "Qu’est-ce que je retiens de cette étape ?"))+'</p></div></section>';
    }).join("") +
    '<button class="primary-btn" style="margin-top:20px" data-act="keepJourney" data-jid="' + j.id + '">' + t("keepJourney") + '</button></article>';
}

function journeys() {
  if (S.journey) {
    const j = JOURNEYS.find(x => x.id === S.journey);
    if (j) return journeyDetail(j) + footer();
  }
  return '<div class="eyebrow">' + t("journeysEyebrow") + '</div><h1 class="heading">' + t("journeysTitle") + '</h1>' +
    '<p class="subhead">' + t("journeysSub") + '</p>' +
    '<div class="grid2" style="margin-top:26px">' + JOURNEYS.map(journeyCard).join("") + '</div>' + footer();
}

function entryHTML(en) {
  return '<article class="saved-item"><div class="saved-ref">' + esc(moodLabel(en.mood)) + ' · ' +
    esc(new Date(en.date).toLocaleString(S.lang === "en" ? "en-GB" : "fr-FR", { dateStyle: "long", timeStyle: "short" })) + '</div>' +
    '<p style="white-space:pre-wrap">' + esc(en.text) + '</p>' +
    '<div class="saved-actions"><button data-act="del" data-id="' + en.id + '">' + t("del") + '</button></div></article>';
}

function journal() {
  const list = S.filter === "all" ? S.entries : S.entries.filter(e => e.mood === S.filter);
  return '<div class="eyebrow">' + t("journalEyebrow") + '</div><h1 class="heading">' + t("journalTitle") + '</h1>' +
    '<p class="subhead">' + t("journalSub") + '</p>' +
    '<div class="journal-box"><p class="muted-note" style="margin:0 0 4px">' + (S.user ? t("accSynced") : t("localNote")) + '</p>' +
    '<label class="field-label">' + t("moodQ") + '</label>' +
    '<div class="mood-row">' + MOODS.map(m =>
      '<button class="mood ' + (S.mood === m.k ? "selected" : "") + '" data-act="mood" data-mood="' + m.k + '" aria-pressed="' + (S.mood === m.k) + '">' + m[S.lang] + '</button>').join("") + '</div>' +
    '<div class="row-between"><label class="field-label" for="journal-text">' + esc(PROMPTS[S.lang][S.prompt]) + '</label>' +
    '<button class="quiet-btn" data-act="prompt">' + t("nextPrompt") + '</button></div>' +
    '<textarea id="journal-text" placeholder="' + t("placeholder") + '">' + esc(S.draft) + '</textarea>' +
    (S.err ? '<p role="alert" class="err">' + esc(S.err) + '</p>' : "") +
    '<div class="journal-footer"><small>' + t("storedHere") + '</small>' +
    '<button class="primary-btn" data-act="saveJournal">' + t("saveNote") + '</button></div></div>' +
    '<div class="section-head"><div><div class="eyebrow">' + t("entriesEyebrow") + '</div><h2>' + t("entriesTitle") + '</h2></div>' +
    '<select id="filter" class="filter-select" aria-label="' + t("allMoods") + '">' +
    '<option value="all"' + (S.filter === "all" ? " selected" : "") + '>' + t("allMoods") + '</option>' +
    MOODS.map(m => '<option value="' + m.k + '"' + (S.filter === m.k ? " selected" : "") + '>' + m[S.lang] + '</option>').join("") + '</select></div>' +
    (S.savedFlag ? '<p id="journal-saved" class="msg" role="status" style="color:#19392e;font-weight:700">✓ ' + t("noteSaved") + '</p>' : '<span id="journal-saved"></span>') + '<div class="saved-list">' + (list.length ? list.map(entryHTML).join("") : '<div class="empty">' + t("emptyJournal") + '</div>') + '</div>' + footer();
}

function favoritesList() {
  const items = S.favs.map(itemById).filter(Boolean);
  if (!items.length) return '<div class="empty">' + t("noFavsAccount") + '</div>';
  return '<div class="saved-list">' + items.map(x => {
    if (x.topic !== undefined) {
      return '<article class="saved-item"><div class="saved-ref">' + esc(L(topicOf(x.topic).label)) + ' · ' + kindLabel(x) + '</div>' +
        '<p>' + esc(L(x.title)) + '</p><div class="saved-actions"><button data-act="fav" data-id="' + x.id + '">' + t("remove") + '</button>' +
        '<button data-act="topic" data-id="' + x.topic + '">' + t("seeTopic") + '</button></div></article>';
    }
    return '<article class="saved-item"><div class="saved-ref">' + esc(L(x.tag)) + '</div>' +
      '<p>' + esc(S.lang === "en" ? x.en : x.fr) + '</p><div class="saved-actions"><button data-act="fav" data-id="' + x.id + '">' + t("remove") + '</button></div></article>';
  }).join("") + '</div>';
}

function authForm() {
  const isSignup = S.authMode === "signup";
  return '<div class="setting-card"><div class="auth-tabs">' +
    '<button class="btn" data-act="authMode" data-m="login" aria-pressed="' + !isSignup + '">' + t("loginTab") + '</button>' +
    '<button class="btn" data-act="authMode" data-m="signup" aria-pressed="' + isSignup + '">' + t("signupTab") + '</button></div>' +
    (isSignup ? '<label class="field"><span>' + t("name") + '</span><input id="authName" class="input" autocomplete="given-name"></label>' : "") +
    '<label class="field"><span>' + t("email") + '</span><input id="authEmail" type="email" class="input" autocomplete="email"></label>' +
    '<label class="field"><span>' + t("password") + '</span><input id="authPassword" type="password" class="input" autocomplete="' + (isSignup ? "new-password" : "current-password") + '"></label>' +
    '<div class="actions" style="margin-top:16px"><button class="btn primary" data-act="authSubmit">' + (isSignup ? t("submitSignup") : t("submitLogin")) + '</button></div>' +
    (isSignup ? "" : '<button class="linkline" data-act="reset">' + t("forgot") + '</button>') +
    '<p class="msg ' + (S.authError ? "error" : "") + '" role="status">' + esc(S.authMsg) + '</p></div>';
}

function morningCard() {
  const m = S.morning;
  return '<div class="setting-card"><h3>' + t("morningTitle") + '</h3><p>' + t("morningDesc") + '</p>' +
    '<div class="toggle-row"><span>' + t("morningToggle") + '</span>' +
    '<button class="switch ' + (m.enabled ? "on" : "") + '" data-act="morningToggle" role="switch" aria-checked="' + m.enabled + '" aria-label="' + t("morningToggle") + '"></button></div>' +
    '<label class="field-label" for="morningTime">' + t("timeLabel") + '</label>' +
    '<input id="morningTime" type="time" value="' + esc(m.time) + '" class="input">' +
    '<p class="muted-note">' + (CFG.vapidPublicKey ? t("morningNote") : (S.lang === "en" ? "The reminder appears when YAKIN is open at the chosen time or afterwards." : "Le rappel s’affiche quand YAKIN est ouvert à l’heure choisie, ou après.")) + '</p></div>';
}

function dataCard() {
  const exportPanel = S.showExport
    ? '<textarea class="export-box" readonly aria-label="JSON">' + esc(JSON.stringify({ favorites: S.favs, journal: S.entries, journeys: S.prog, duas: load("yakin.duas.v1", []), tracker: load("yakin.tracker.v1", {}) }, null, 2)) + '</textarea>' +
      '<button class="outline-btn" data-act="copy">' + t("copyJson") + '</button>' : "";
  return '<div class="setting-card"><h3>' + t("dataTitle") + '</h3><p>' + t("dataDesc") + '</p>' +
    '<div class="actions"><button class="btn" data-act="export">' + (S.showExport ? t("hideExport") : t("exportBtn")) + '</button>' +
    '<button class="btn" data-act="clear">' + t("clearBtn") + '</button></div>' + exportPanel + '</div>';
}

function account() {
  let head;
  if (!REMOTE) {
    head = '<div class="setting-card"><h3>' + t("accLocalTitle") + '</h3><p>' + t("accLocalText") + '</p></div>';
  } else if (!S.user) {
    head = authForm();
  } else {
    const name = S.user.user_metadata && S.user.user_metadata.display_name;
    head = '<div class="setting-card"><div class="account-head"><h3>' + t("accHello") + (name ? " " + esc(name) : "") + '</h3>' +
      '<span class="badge-sync on">' + t("accSynced") + '</span></div>' +
      '<p class="muted-note">' + esc(S.user.email || "") + '</p>' +
      '<div class="actions"><button class="btn" data-act="logout">' + t("logout") + '</button></div></div>';
  }
  return '<div class="eyebrow">' + t("accEyebrow") + '</div><h1 class="heading">' + t("accTitle") + '</h1>' +
    '<p class="subhead">' + t("accSub") + '</p>' + head + installCard(false) +
    '<div class="section-head"><div><div class="eyebrow">' + t("favEyebrow") + '</div><h2>' + t("accountFavs") + '</h2></div></div>' +
    favoritesList() +
    '<div class="section-head"><div><div class="eyebrow">' + t("mySettings") + '</div></div></div>' +
    morningCard() + dataCard() +
    '<div class="setting-card"><h3>' + t("aboutTitle") + '</h3><p>' + t("aboutText") + '</p></div>' + footer();
}

function favorites() {
  return '<div class="eyebrow">' + t("favEyebrow") + '</div><h1 class="heading">' + t("favTitle") + '</h1><p class="subhead">' + t("favSub") + '</p>' + favoritesList() + footer();
}

const VIEWS = { pauses, feel, journeys, journal, account, favorites }; // accueil et autres écrans : features.js

// ============================================================
// RENDU ET ÉVÉNEMENTS
// ============================================================

function applyStatic() {
  document.querySelectorAll("i[data-icon]").forEach(el => { el.outerHTML = icon(el.dataset.icon); });
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  const lb = $("langBtn");
  if (lb) lb.textContent = S.lang === "fr" ? "EN" : "FR";
}

function render() {
  applyStatic();
  document.querySelectorAll("[data-go]").forEach(b => b.classList.toggle("active", b.dataset.go === S.page || (b.dataset.go === "more" && ["feel", "pauses", "journeys", "journal", "favorites", "ramadan", "adhkar", "tracker", "duas", "help", "privacy"].includes(S.page))));
  const menu = $("quickMenu");
  const trigger = $("menuTrigger");
  if (menu && trigger) { menu.hidden = true; trigger.setAttribute("aria-expanded", "false"); }
  const back = S.page !== "home" ? '<div class="page-back-wrap"><button class="page-back" data-act="goBack" type="button"><span aria-hidden="true">←</span><span>' + (S.lang === "en" ? "Back" : "Retour") + '</span></button></div>' : "";
  $("page").innerHTML = back + (VIEWS[S.page] || VIEWS.home)();
}

function go(page, fromPopState = false) {
  if (!VIEWS[page]) page = "home";
  S.page = page; S.journey = null; S.err = "";
  if (!fromPopState) {
    try { history.pushState({ yakinPage: page }, "", "#" + page); } catch (e) {}
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function scrollToId(id) {
  setTimeout(() => { const el = $(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
}

document.addEventListener("click", async (e) => {
  const trigger = e.target.closest('[data-act="menuToggle"]');
  const menu = $("quickMenu");
  const menuTrigger = $("menuTrigger");
  if (trigger && menu && menuTrigger) {
    const opening = menu.hidden;
    menu.hidden = !opening;
    menuTrigger.setAttribute("aria-expanded", String(opening));
    return;
  }
  if (menu && !menu.hidden && !e.target.closest(".menu-wrap")) {
    menu.hidden = true;
    if (menuTrigger) menuTrigger.setAttribute("aria-expanded", "false");
  }
  const el = e.target.closest("[data-go],[data-act]");
  if (!el) return;
  // Explicit route for the journeys index: do not let the mobile "Plus" tab
  // or a stale active-nav state swallow this navigation.
  if (el.dataset.act === "openJourneys") {
    if (menu) menu.hidden = true;
    if (menuTrigger) menuTrigger.setAttribute("aria-expanded", "false");
    S.page = "journeys";
    S.journey = null;
    S.topic = null;
    S.err = "";
    try { history.pushState({ yakinPage: "journeys", yakinJourney: null }, "", "#journeys"); } catch (err) {}
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  if (el.dataset.go) { if (menu) menu.hidden = true; if (menuTrigger) menuTrigger.setAttribute("aria-expanded", "false"); go(el.dataset.go); return; }
  const id = el.dataset.id;

  switch (el.dataset.act) {
    case "goBack":
      if (history.state && history.state.yakinPage && history.length > 1) history.back();
      else go("home");
      break;
    case "langToggle": S.lang = S.lang === "fr" ? "en" : "fr"; save(KEY.lang, S.lang); syncPush(); render(); break;

    case "topic": S.topic = id; S.offset = 0; S.page = "feel"; try { history.pushState({ yakinPage: "feel" }, "", "#feel"); } catch (err) {} render(); scrollToId("result"); break;
    case "another": S.offset += 1; render(); scrollToId("result"); break;

    case "fav": await toggleFav(id); render(); break;

    case "share": {
      const r = REMINDERS.find(x => x.id === id);
      const msg = await shareFull(r); if (msg) toast(msg); break;
    }
    case "sharePause": {
      const p = PAUSES.find(x => x.id === id);
      const msg = await shareText("YAKIN", S.lang === "en" ? p.en : p.fr); if (msg) toast(msg); break;
    }

    case "toJournal": {
      const r = REMINDERS.find(x => x.id === id);
      S.draft = (S.lang === "en" ? "This reminder speaks to me: " : "Ce rappel me parle : ") + L(r.title) + "\n\n";
      go("journal"); scrollToId("journal-text"); break;
    }

    case "closeMorning": S.morningBanner = false; render(); break;

    case "morningToggle": {
      S.morning.enabled = !S.morning.enabled;
      if (S.morning.enabled) {
        const perm = await ensurePermission();
        if (perm === "granted") toast(t("morningOn"));
        checkMorning();
      } else toast(t("toastMorningOff"));
      await persistMorning(); render(); break;
    }

    case "install": {
      if (!S.installEvt) break;
      S.installEvt.prompt();
      try { await S.installEvt.userChoice; } catch (err) {}
      S.installEvt = null; render(); break;
    }
    case "dismissInstall": S.installEvt = null; render(); break;

    case "authMode": S.authMode = el.dataset.m; S.authMsg = ""; S.authError = false; render(); break;

    case "authSubmit": {
      const email = ($("authEmail") || {}).value?.trim() || "";
      const password = ($("authPassword") || {}).value || "";
      if (!email) { S.authMsg = t("needEmail"); S.authError = true; render(); break; }
      if (password.length < 8) { S.authMsg = t("passwordShort"); S.authError = true; render(); break; }
      try {
        if (S.authMode === "signup") {
          const name = ($("authName") || {}).value?.trim() || "";
          const { error } = await acc.signUp(email, password, name);
          if (error) throw error;
          S.authMsg = t("checkEmail"); S.authError = false; S.authMode = "login";
        } else {
          const { error } = await acc.signIn(email, password);
          if (error) throw error;
          S.authMsg = ""; S.authError = false;
        }
      } catch (err) {
        S.authMsg = t("authFailed"); S.authError = true;
      }
      render(); break;
    }

    case "reset": {
      const email = ($("authEmail") || {}).value?.trim() || "";
      if (!email) { S.authMsg = t("needEmail"); S.authError = true; render(); break; }
      try { await acc.resetPassword(email); } catch (err) {}
      S.authMsg = t("resetSent"); S.authError = false; render(); break;
    }

    case "logout":
      await syncIn();
      if ((load(PENDING, []).length || S.entries.some(x => !x.remote)) &&
          !confirm(S.lang === "en" ? "Some changes are not synced yet and will be lost. Sign out anyway?" : "Des changements ne sont pas encore synchronisés et seront perdus. Te déconnecter quand même ?")) break;
      if (!confirm(S.lang === "en" ? "Signing out erases your favourites, journal, duas and tracker from this device." : "La déconnexion efface de cet appareil tes favoris, ton journal, tes duas et ton suivi.")) break;
      try { await acc.signOut(); } catch (err) {}
      wipeLocal(); S.user = null; S.authMsg = ""; render(); break;

    case "mood": S.mood = el.dataset.mood; render(); break;
    case "prompt": S.prompt = (S.prompt + 1) % PROMPTS[S.lang].length; render(); break;

    case "saveJournal": {
      const field = document.getElementById("journal-text");
      const typed = field ? field.value : S.draft;
      const text = String(typed || "").trim();
      if (!text) { S.err = t("errEmpty"); S.savedFlag = false; render(); break; }
      let entry = { id: String(Date.now()) + Math.random().toString(36).slice(2, 7), date: new Date().toISOString(), mood: S.mood, text };
      if (S.user && acc) {
        try { const row = await acc.addJournal(S.user.id, entry); entry = { id: row.id, date: row.created_at, mood: S.mood, text, remote: true }; }
        catch (err) { entry.pending = true; toast(t("syncError")); }
      }
      S.entries = [entry].concat(S.entries);
      let stored = save(KEY.jo, S.entries);
      if (!stored) { toast(S.lang === "en" ? "This device cannot keep the note. Copy it somewhere safe." : "Cet appareil ne peut pas garder la note. Copie-la ailleurs."); }
      S.draft = ""; S.err = ""; S.savedFlag = true;
      toast(t("noteSaved"));
      render();
      scrollToId("journal-saved");
      break;
    }

    case "del":
      if (confirm(t("confirmDel"))) {
        const entry = S.entries.find(x => x.id === id);
        if (entry && entry.remote) await remoteOp({ t: "del", id });
        S.entries = S.entries.filter(x => x.id !== id);
        save(KEY.jo, S.entries); render();
      }
      break;

    case "journey": { S.page = "journeys"; S.journey = el.dataset.jid; try { history.pushState({ yakinPage: "journeys", yakinJourney: S.journey }, "", "#journeys"); } catch (err) {} render(); scrollToId("page"); break; }
    case "closeJourney": S.journey = null; render(); break;

    case "step": {
      const jid = el.dataset.jid, i = Number(el.dataset.i);
      const done = S.prog[jid] || [];
      S.prog[jid] = done.includes(i) ? done.filter(x => x !== i) : done.concat([i]);
      save(KEY.jr, S.prog); render(); await remoteOp({ t: "step", j: jid, i, add: !done.includes(i) }); break;
    }

    case "keepJourney": {
      const j = JOURNEYS.find(x => x.id === el.dataset.jid);
      const text = L(j.title) + "\n\n" + L(j.intro) + "\n\n" + j.steps.map((s, i) => (i + 1) + ". " + L(s.title) + " : " + L(s.text)).join("\n\n");
      const entry = { id: String(Date.now()), date: new Date().toISOString(), mood: "reflexion", text };
      if (S.user && acc) {
        try { const row = await acc.addJournal(S.user.id, { mood: "reflexion", text }); entry.id = row.id; entry.remote = true; } catch (err) {}
      }
      S.entries = [entry].concat(S.entries); save(KEY.jo, S.entries);
      toast(t("toastKept")); break;
    }

    case "export": S.showExport = !S.showExport; render(); break;

    case "copy":
      try { await navigator.clipboard.writeText(JSON.stringify({ favorites: S.favs, journal: S.entries, journeys: S.prog, duas: load("yakin.duas.v1", []), tracker: load("yakin.tracker.v1", {}) }, null, 2)); toast(t("toastCopied")); }
      catch (err) { toast(t("toastCopyNo")); }
      break;

    case "clear":
      if (confirm(t("clearConfirm"))) {
        try { for (const k of [KEY.fav, KEY.jr, KEY.jo, "yakin.duas.v1", "yakin.tracker.v1", "yakin.ramadan.done.v1", "yakin.adhkar.v1", "yakin.tasbih.v1", "yakin.place.v1"]) localStorage.removeItem(k); } catch (err) {}
        S.favs = []; S.prog = {}; S.entries = []; S.draft = ""; S.showExport = false;
        toast(t("toastCleared")); render();
      }
      break;
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "journal-text") S.draft = e.target.value;
});

document.addEventListener("change", async (e) => {
  if (e.target.id === "filter") { S.filter = e.target.value; render(); }
  if (e.target.id === "morningTime") {
    S.morning.time = e.target.value || "07:00";
    await persistMorning();
    toast(t("toastTime") + S.morning.time + ".");
  }
});

// ============================================================
// DÉMARRAGE
// ============================================================

async function init() {
  // Render immediately so a slow auth/session lookup never leaves a blank screen.
  const initialPage = (location.hash || "").replace(/^#/, "");
  if (VIEWS[initialPage]) S.page = initialPage;
  try { history.replaceState({ yakinPage: S.page }, "", location.hash || "#home"); } catch (e) {}
  render();
  window.addEventListener("popstate", (event) => {
    const page = event.state && event.state.yakinPage;
    if (page && VIEWS[page]) go(page, true);
    else {
      const hashPage = (location.hash || "#home").replace(/^#/, "");
      go(VIEWS[hashPage] ? hashPage : "home", true);
    }
  });
  // Installation : capturer l’invitation du navigateur dès le chargement
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    S.installEvt = e;
    if (S.page === "home" || S.page === "account") render();
  });
  window.addEventListener("appinstalled", () => { S.installEvt = null; toast(t("installDone")); render(); });

  // Service worker (hors ligne et notifications)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  // Compte
  if (REMOTE) {
    try {
      acc = await import("./account.js");
      acc.onAuth((user) => {
        const was = S.user;
        S.user = user;
        setTimeout(async () => { if (user && !was) await syncIn(); render(); }, 0);
      });
      S.user = await acc.currentUser();
      if (S.user) await syncIn();
    } catch (err) {
      if (load(OWNER, "")) toast(t("syncError")); // sans compte : rien à synchroniser, pas d’alerte
    }
  }

  render();
  if (S.morning.enabled && "Notification" in window && Notification.permission === "granted") { syncPush(); }
  setInterval(checkMorning, 60000);
  checkMorning();
}



document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const menu = $("quickMenu");
  const trigger = $("menuTrigger");
  if (menu && !menu.hidden) { menu.hidden = true; if (trigger) { trigger.setAttribute("aria-expanded", "false"); trigger.focus(); } }
});


// ============================================================
// V9 — rappels aléatoires chaque jour, pauses en défilement,
// partage en image avec le logo YAKIN, sans mentions de vérification.
// (Ces fonctions remplacent les versions précédentes : les déclarations
// de fonctions sont évaluées avant l’exécution, la dernière gagne.)
// ============================================================

// Choix aléatoire, stable pendant la journée, qui change chaque jour,
// sans reprendre les derniers textes montrés.
function randomDaily(list, key) {
  if (!list.length) return null;
  const today = todayKey();
  const h = load(key, { day: "", id: "", recent: [] });
  if (h.day === today) {
    const same = list.find(x => x.id === h.id);
    if (same) return same;
  }
  const recent = (h.recent || []).slice(-Math.min(8, Math.max(0, list.length - 1)));
  let pool = list.filter(x => !recent.includes(x.id));
  if (!pool.length) pool = list.filter(x => x.id !== h.id);
  if (!pool.length) pool = list;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  save(key, { day: today, id: pick.id, recent: recent.concat([pick.id]).slice(-16) });
  return pick;
}

function dailyReminder() { return randomDaily(visible(), "yakin.daily.v9"); }
function dailyPause() { return randomDaily(PAUSES, "yakin.dailyPause.v9"); }

// Un bouton de partage en image, réutilisé partout
function imgBtn(kind, id) {
  return '<button class="btn" data-act="shareCard" data-kind="' + kind + '" data-id="' + id + '">Image ↗</button>';
}

function passageBlock(r) {
  const p = r.passage;
  if (!p) return "";
  return (p.arabic ? '<p class="arabic" lang="ar" dir="rtl">' + esc(p.arabic) + '</p>' : "") +
    '<p class="verse-tr">' + esc(L(p.translation)) + '</p>' +
    '<p class="verse-ref">' + esc(p.ref) + '</p>';
}

function stepVerse(v) {
  if (!v) return "";
  return '<blockquote class="step-verse">' + (v.ar ? '<p class="verse-ar" dir="rtl" lang="ar">' + esc(v.ar) + '</p>' : "") +
    '<p class="verse-tr">' + esc(S.lang === "en" ? v.en : v.fr) + '</p>' +
    '<p class="verse-ref">' + esc(v.ref) + '</p></blockquote>';
}

function reminderCard(r) {
  const saved = S.favs.includes(r.id);
  return '<article class="card reminder">' +
    '<div class="row"><div><p class="kind">' + kindLabel(r) + (r.passage ? " · " + esc(r.passage.ref) : "") + '</p>' +
    '<h2>' + esc(L(r.title)) + '</h2></div></div>' +
    (r.passage ? '<div class="passage">' + passageBlock(r) + '</div>' : "") +
    '<p class="reflection">' + esc(L(r.text)) + '</p>' +
    '<p class="muted-note">' + t("reflectionNote") + '</p>' +
    '<div class="action"><p class="label">' + t("actionLabel") + '</p><p>' + esc(L(r.action)) + '</p></div>' +
    '<button class="btn gold block share-image" data-act="shareCard" data-kind="reminder" data-id="' + r.id + '">' +
    (S.lang === "en" ? "Share as image ↗" : "Partager en image ↗") + '</button>' +
    '<div class="actions">' +
    '<button class="btn ' + (saved ? "" : "primary") + '" data-act="fav" data-id="' + r.id + '">' + (saved ? t("unsave") : t("save")) + '</button>' +
    '<button class="btn" data-act="share" data-id="' + r.id + '">' + (S.lang === "en" ? "Share text" : "Partager le texte") + '</button>' +
    '<button class="btn" data-act="toJournal" data-id="' + r.id + '">' + t("toJournal") + '</button>' +
    '</div></article>';
}

// ---------- Pauses : défilement de toutes les pauses ----------
function pauseFeedCard(p, i) {
  const saved = S.favs.includes(p.id);
  return '<article class="feed-card ' + (i % 2 ? "feed-ivory" : "") + '">' +
    '<p class="kind">' + esc(L(p.tag)) + '</p>' +
    '<p class="feed-text">' + esc(S.lang === "en" ? p.en : p.fr) + '</p>' +
    '<p class="feed-src">' + esc(L(p.source)) + '</p>' +
    '<div class="feed-btns">' +
    '<button class="btn ' + (saved ? "" : "primary") + '" data-act="fav" data-id="' + p.id + '">' + (saved ? "♥ " + t("savedBtn") : "♡ " + t("saveBtn")) + '</button>' +
    imgBtn("pause", p.id) + '</div></article>';
}

function pauseCard(p) {
  const saved = S.favs.includes(p.id);
  return '<article class="pause-card"><div><p class="tag">' + esc(L(p.tag)) + '</p><p class="text">' + esc(S.lang === "en" ? p.en : p.fr) + '</p></div>' +
    '<div class="row"><span class="muted" style="margin:0">' + esc(L(p.source)) + '</span>' +
    '<span style="display:flex;gap:8px">' +
    '<button class="iconbtn ' + (saved ? "on" : "") + '" data-act="fav" data-id="' + p.id + '" aria-label="' + t("saveBtn") + '">' + (saved ? "♥" : "♡") + '</button>' +
    '<button class="iconbtn" data-act="shareCard" data-kind="pause" data-id="' + p.id + '" aria-label="Image">↗</button></span></div></article>';
}

function pauses() {
  const seed = (S.pSeed || 0) % PAUSES.length;
  const list = PAUSES.slice(seed).concat(PAUSES.slice(0, seed));
  return '<div class="eyebrow">' + t("pausesEyebrow") + '</div><h1 class="heading">' + t("pausesTitle") + '</h1>' +
    '<p class="subhead">' + t("pausesSub") + '</p>' +
    '<div class="feed-actions"><span class="feed-count">' + PAUSES.length + (S.lang === "en" ? " pauses to scroll through" : " pauses à parcourir") + '</span>' +
    '<button class="btn" data-act="shuffle">' + (S.lang === "en" ? "Shuffle" : "Mélanger") + ' ↻</button></div>' +
    '<div class="feed">' + list.map(pauseFeedCard).join("") + '</div>' +
    '<p class="muted-note">' + t("pausesNote") + '</p>' + footer();
}

// ---------- Mots à garder : carrousel avec partage en image ----------
function verseCarousel() {
  const shift = Math.floor(Date.now() / 86400000) % VERSES.length;
  const list = VERSES.slice(shift).concat(VERSES.slice(0, shift));
  const en = S.lang === "en";
  return '<section class="section verse-section"><div class="section-head"><div><div class="eyebrow">' + (en ? "Words for today" : "Mots du jour") + '</div>' +
    '<h2>' + (en ? "Words to hold on to" : "Des mots à garder") + '</h2></div></div>' +
    '<div class="verse-track">' + list.map(v => '<article class="verse-card"><p class="verse-ar" dir="rtl" lang="ar">' + esc(v.ar) + '</p>' +
    '<p class="verse-tr">' + esc(en ? v.tr.en : v.tr.fr) + '</p><p class="verse-ref">' + esc(v.ref) + '</p>' +
    '<p class="verse-say">' + esc(en ? v.say.en : v.say.fr) + '</p>' +
    '<button class="verse-img" data-act="shareCard" data-kind="verse" data-id="' + VERSES.indexOf(v) + '">' + (en ? "Share as image" : "Partager en image") + ' ↗</button></article>').join("") +
    '</div></section>';
}

// ============================================================
// PARTAGE EN IMAGE (carte avec le logo YAKIN)
// ============================================================

const CARD_STYLES = {
  forest: { bg: ["#19392E", "#244a3c"], text: "#FFFDF8", sub: "#E6D9B8", accent: "#B79A5D", plate: true },
  ivory:  { bg: ["#F7F4EC", "#EDE6D3"], text: "#19392E", sub: "#5E6E66", accent: "#B79A5D", plate: false },
  sage:   { bg: ["#E5E9DC", "#F7F4EC"], text: "#19392E", sub: "#4f5f56", accent: "#B79A5D", plate: false }
};
const CARD_STYLE_LABELS = { forest: ["Forêt", "Forest"], ivory: ["Ivoire", "Ivory"], sage: ["Sauge", "Sage"] };

const cardState = { style: "forest", format: "feed", kind: null, id: null, open: false };

function cardItem(kind, id) {
  if (kind === "pause") {
    const p = PAUSES.find(x => x.id === id);
    return { tag: L(p.tag), main: S.lang === "en" ? p.en : p.fr, ar: "", ref: L(p.source), share: S.lang === "en" ? p.en : p.fr };
  }
  if (kind === "verse") {
    const v = VERSES[Number(id)];
    return { tag: S.lang === "en" ? "Verse" : "Verset", main: S.lang === "en" ? v.tr.en : v.tr.fr, ar: v.ar, ref: v.ref,
      share: (S.lang === "en" ? v.say.en : v.say.fr) };
  }
  const r = REMINDERS.find(x => x.id === id);
  const main = r.passage ? L(r.passage.translation) : L(r.title);
  return { tag: kindLabel(r), main, ar: r.passage && r.passage.arabic ? r.passage.arabic : "", ref: r.passage ? r.passage.ref : "",
    note: L(r.text), share: shareFullText(r) };
}

function wrapLines(c, text, maxW) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (c.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function paintCard(canvas, item, styleKey, format) {
  const W = 1080, H = format === "story" ? 1920 : 1350;
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext("2d");
  if (!c) return;
  const st = CARD_STYLES[styleKey];
  const grad = c.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, st.bg[0]); grad.addColorStop(1, st.bg[1]);
  c.fillStyle = grad; c.fillRect(0, 0, W, H);

  // Filet doré discret
  c.strokeStyle = st.accent; c.globalAlpha = 0.5; c.lineWidth = 2;
  c.strokeRect(56, 56, W - 112, H - 112);
  c.globalAlpha = 1;

  const maxW = W - 240;
  c.textAlign = "center"; c.textBaseline = "top";
  const footerY = H - (format === "story" ? 260 : 190);
  const emblemH = 96;
  const areaTop = format === "story" ? 220 : 110;
  const areaH = footerY - emblemH - 50 - areaTop;
  const AR = "'Amiri', 'Scheherazade New', 'Traditional Arabic', Georgia, serif";
  const SERIF = "Georgia, 'Times New Roman', serif";
  // 1) Tout le texte est mesuré puis réduit ensemble jusqu’à tenir : rien n’est coupé.
  const layout = (k, withNote) => {
    const size = Math.round(84 * k), arSize = Math.round(64 * Math.max(k, 0.55)), noteSize = Math.round(28 * Math.max(k, 0.8));
    c.font = "italic " + size + "px " + SERIF;
    const mainLines = wrapLines(c, item.main, maxW);
    c.font = arSize + "px " + AR;
    const arLines = item.ar ? wrapLines(c, item.ar, maxW) : [];
    c.font = noteSize + "px " + SERIF;
    const noteLines = withNote && item.note ? wrapLines(c, item.note, maxW) : [];
    const h = 100 + (arLines.length ? arLines.length * arSize * 1.45 + 30 : 0) + mainLines.length * size * 1.3 +
      (item.ref ? 70 : 0) + (noteLines.length ? 40 + noteLines.length * noteSize * 1.36 : 0);
    return { size, arSize, noteSize, mainLines, arLines, noteLines, h };
  };
  const fit = (withNote, min) => { for (let k = 1; k >= min; k -= 0.04) { const l = layout(k, withNote); if (l.h <= areaH) return l; } return null; };
  // La réflexion YAKIN est retirée en entier si elle ne tient pas ; le verset passe avant.
  const l = fit(true, 0.55) || fit(false, 0.3) || layout(0.3, false);
  const { size, arSize, noteSize, mainLines, arLines, noteLines } = l;
  let y = areaTop + Math.max(0, (areaH - l.h) / 2);
  // 2) Étiquette
  c.fillStyle = st.accent; c.font = "600 30px Georgia, serif";
  c.fillText(String(item.tag).toUpperCase().slice(0, 60), W / 2, y, maxW);
  y += 60;

  // 3) Texte arabe
  if (arLines.length) {
    c.fillStyle = st.text; c.font = arSize + "px " + AR;
    c.direction = "rtl";
    for (const ln of arLines) { c.fillText(ln, W / 2, y, maxW); y += arSize * 1.45; }
    c.direction = "ltr";
    y += 30;
  }

  // 4) Texte principal
  c.fillStyle = st.text; c.font = "italic " + size + "px Georgia, 'Times New Roman', serif";
  for (const ln of mainLines) { c.fillText(ln, W / 2, y, maxW); y += size * 1.3; }

  // 5) Référence
  if (item.ref) {
    y += 22;
    c.fillStyle = st.sub; c.font = "30px Georgia, serif";
    c.fillText(item.ref, W / 2, y, maxW);
  }

  // 5b) Note YAKIN
  if (noteLines.length) {
    y += 40;
    c.fillStyle = st.sub; c.font = noteSize + "px " + SERIF;
    for (const ln of noteLines) { c.fillText(ln, W / 2, y, maxW); y += noteSize * 1.36; }
  }

  // 6) Emblème et marque YAKIN en bas
  if (EMBLEM.complete && EMBLEM.naturalWidth) {
    const ew = emblemH * EMBLEM.naturalWidth / EMBLEM.naturalHeight;
    const ey = footerY - emblemH - 24;
    if (st.plate) { c.fillStyle = "#F7F4EC"; c.beginPath(); c.arc(W / 2, ey + emblemH / 2, 66, 0, Math.PI * 2); c.fill(); }
    c.drawImage(EMBLEM, W / 2 - ew / 2, ey, ew, emblemH);
  }
  c.strokeStyle = st.accent; c.globalAlpha = 0.7; c.lineWidth = 2;
  c.beginPath(); c.moveTo(W / 2 - 110, footerY); c.lineTo(W / 2 + 110, footerY); c.stroke(); c.globalAlpha = 1;
  c.fillStyle = st.text; c.font = "600 50px Georgia, serif";
  c.fillText("YAKIN", W / 2, footerY + 26, maxW);
  c.fillStyle = st.accent; c.font = "24px system-ui, sans-serif";
  c.fillText("TRUST BEYOND WHAT YOU SEE", W / 2, footerY + 96, maxW);
}

const EMBLEM = new Image();
EMBLEM.onload = () => { if (cardState.open) refreshCardSheet(); };
EMBLEM.src = "icons/emblem.png";
function ensureCardSheet() {
  let sheet = document.getElementById("cardSheet");
  if (sheet) return sheet;
  sheet = document.createElement("div");
  sheet.id = "cardSheet";
  sheet.className = "sheet-backdrop";
  sheet.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="Image">' +
    '<div class="sheet-head"><strong id="cardTitle"></strong><button class="iconbtn" data-act="cardClose" aria-label="Fermer">×</button></div>' +
    '<div class="sheet-preview"><canvas id="cardCanvas"></canvas></div>' +
    '<div class="sheet-group" id="cardStyles"></div>' +
    '<div class="sheet-group" id="cardFormats"></div>' +
    '<div class="sheet-btns">' +
    '<button class="btn primary" data-act="cardDownload">↓ Télécharger</button>' +
    '<button class="btn" data-act="cardShare">↗ Partager</button>' +
    '<button class="btn" data-act="cardWhatsApp">WhatsApp</button>' +
    '<button class="btn" data-act="cardCopy">Copier le texte</button></div>' +
    '<p class="sheet-hint" id="cardHint"></p></div>';
  document.body.appendChild(sheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeCardSheet(); });
  return sheet;
}

function refreshCardSheet() {
  const sheet = ensureCardSheet();
  const en = S.lang === "en";
  const item = cardItem(cardState.kind, cardState.id);
  paintCard(document.getElementById("cardCanvas"), item, cardState.style, cardState.format);
  document.getElementById("cardTitle").textContent = en ? "Share as image" : "Partager en image";
  document.getElementById("cardStyles").innerHTML = Object.keys(CARD_STYLES).map(k =>
    '<button class="chip-sel ' + (cardState.style === k ? "on" : "") + '" data-act="cardStyle" data-v="' + k + '" aria-pressed="' + (cardState.style === k) + '">' +
    (en ? CARD_STYLE_LABELS[k][1] : CARD_STYLE_LABELS[k][0]) + '</button>').join("");
  document.getElementById("cardFormats").innerHTML =
    '<button class="chip-sel ' + (cardState.format === "feed" ? "on" : "") + '" data-act="cardFormat" data-v="feed" aria-pressed="' + (cardState.format === "feed") + '">' + (en ? "Post 4:5" : "Publication 4:5") + '</button>' +
    '<button class="chip-sel ' + (cardState.format === "story" ? "on" : "") + '" data-act="cardFormat" data-v="story" aria-pressed="' + (cardState.format === "story") + '">' + (en ? "Story 9:16" : "Story 9:16") + '</button>';
  document.getElementById("cardHint").textContent = en
    ? "The image carries the YAKIN mark so people know where it comes from."
    : "L’image porte la marque YAKIN, pour que l’on sache d’où elle vient.";
  sheet.classList.add("open");
  if (item.ar && document.fonts && !document.fonts.check("64px Amiri", item.ar)) document.fonts.load("64px Amiri", item.ar).then(() => { if (cardState.open) paintCard(document.getElementById("cardCanvas"), item, cardState.style, cardState.format); });
}

function openCardSheet(kind, id) {
  cardState.kind = kind; cardState.id = id; cardState.open = true;
  refreshCardSheet();
}

function closeCardSheet() {
  const sheet = document.getElementById("cardSheet");
  if (sheet) sheet.classList.remove("open");
  cardState.open = false;
}

function cardBlob() {
  return new Promise(resolve => document.getElementById("cardCanvas").toBlob(resolve, "image/png"));
}

document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  if (act === "shareCard") { openCardSheet(el.dataset.kind, el.dataset.id); return; }
  if (act === "shuffle") { S.pSeed = (S.pSeed || 0) + 7 + Math.floor(Math.random() * 5); render(); return; }
  if (!cardState.open) return;
  if (act === "cardClose") { closeCardSheet(); return; }
  if (act === "cardStyle") { cardState.style = el.dataset.v; refreshCardSheet(); return; }
  if (act === "cardFormat") { cardState.format = el.dataset.v; refreshCardSheet(); return; }
  if (act === "cardDownload") {
    const blob = await cardBlob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "yakin-" + Date.now() + ".png";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(S.lang === "en" ? "Image downloaded." : "Image téléchargée.");
    return;
  }
  if (act === "cardShare") {
    const blob = await cardBlob();
    const file = new File([blob], "yakin.png", { type: "image/png" });
    const item = cardItem(cardState.kind, cardState.id);
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "YAKIN", text: item.share }); }
      catch (err) { /* partage annulé */ }
    } else {
      toast(S.lang === "en" ? "Sharing images is not available here. The image was downloaded instead." : "Le partage d’image n’est pas disponible ici. L’image a été téléchargée.");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "yakin-" + Date.now() + ".png";
      document.body.appendChild(a); a.click(); a.remove();
    }
    return;
  }
  if (act === "cardWhatsApp") {
    const item = cardItem(cardState.kind, cardState.id);
    const text = (cardState.kind === "reminder" ? item.share : (item.ar ? item.ar + "\n\n" : "") + item.main + (item.ref ? "\n" + item.ref : "") + "\n\n— YAKIN");
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
    return;
  }
  if (act === "cardCopy") {
    const item = cardItem(cardState.kind, cardState.id);
    const text = item.share;
    try { await navigator.clipboard.writeText(text); toast(t("toastCopied")); }
    catch (err) { toast(t("toastCopyNo")); }
    return;
  }
});

// ---- v9 : Émotions — toutes les cartes du thème, en défilement ----
function feel() {
  const x = S.topic && topicOf(S.topic);
  let result = "";
  if (x) {
    const list = visible().filter(y => y.topic === x.id);
    const start = list.length ? Math.floor(Date.now() / 86400000) % list.length : 0;
    const ordered = list.slice(start).concat(list.slice(0, start));
    result = '<p class="ack">' + esc(L(x.ack)) + '</p><div id="result" class="topic-feed">' +
      (ordered.length ? ordered.map(r => reminderCard(r)).join("") : '<div class="empty">' + t("noReminder") + '</div>') + '</div>';
  }
  return '<div class="eyebrow">' + t("feelEyebrow") + '</div><h1 class="heading">' + t("feelTitle") + '</h1>' +
    '<p class="subhead">' + t("feelSub") + '</p>' +
    '<div class="situation-grid">' + TOPICS.map(y =>
      '<button class="' + (S.topic === y.id ? "selected" : "") + '" data-act="topic" data-id="' + y.id + '" aria-pressed="' + (S.topic === y.id) + '">' +
      '<span>' + y.icon + '</span><b>' + esc(L(y.label)) + '</b><small>' + esc(L(y.sub)) + '</small></button>').join("") +
    '</div>' + result + footer();
}


// ---- Partage complet : citation, référence, note YAKIN et action ----
function shareFullText(r) {
  const parts = [L(r.title)];
  if (r.passage) { parts.push("« " + L(r.passage.translation) + " »"); parts.push(r.passage.ref); }
  parts.push(L(r.text));
  parts.push((S.lang === "en" ? "Action: " : "Action : ") + L(r.action));
  parts.push("— YAKIN · Trust Beyond What You See");
  return parts.join("\n\n");
}

async function shareFull(r) {
  const text = shareFullText(r);
  const url = location.href.split("#")[0];
  if (navigator.share) {
    try { await navigator.share({ title: "YAKIN", text, url }); return ""; } catch (e) { return ""; }
  }
  try { await navigator.clipboard.writeText(text + "\n" + url); return t("toastCopied"); }
  catch (e) { return t("toastCopyNo"); }
}
