// Service worker YAKIN : cache de l’application (hors ligne) et clic sur les notifications.
// IMPORTANT : incrémente CACHE_VERSION à chaque mise en ligne pour forcer la mise à jour.
const CACHE_VERSION = "yakin-2026-12-28-v11";
const ASSETS = [
  "./", "index.html", "config.js", "manifest.webmanifest",
  "css/v2.css", "css/extra-v4.css", "css/override.css", "css/extra-v5.css", "css/extra-v6.css",
  "css/mobile-polish.css", "css/final-fixes.css", "css/verses.css", "css/v11.css",
  "js/content.js", "js/verses.js", "js/content-extra.js", "js/guard.js", "js/app.js", "js/account.js", "js/vendor/adhan.js", "js/quran-adhkar.js", "js/content-v11.js", "js/icons.js", "js/features.js", "js/boot.js",
  "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/logo-transparent.png", "icons/emblem.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d’abord pour les pages (contenu à jour), cache en secours (hors ligne).
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html")))
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      if (list.length) return list[0].focus();
      return self.clients.openWindow("./");
    })
  );
});

// Notification reçue du serveur (rappel du matin)
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  event.waitUntil(self.registration.showNotification(data.title || "YAKIN", {
    body: data.body || "", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "yakin-morning", data: { url: data.url || "./" }
  }));
});
