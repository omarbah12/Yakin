# YAKIN — site (PWA)

Site statique installable : aucune étape de compilation. Il suffit de le mettre en ligne en HTTPS.

## Contenu du dossier

- `index.html` : page d’entrée.
- `config.js` : configuration publique (service de comptes, affichage des brouillons).
- `js/content.js` : rappels, pauses, parcours, questions du journal (FR + EN).
- `js/app.js` : application (accueil, pauses, émotions, parcours, journal, compte).
- `js/account.js` : comptes et synchronisation (Supabase), chargé seulement si `config.js` est renseigné.
- `sw.js` : service worker (hors ligne, clic sur les notifications).
- `manifest.webmanifest` et `icons/` : installation sur téléphone et ordinateur.
- `supabase/schema.sql` : tables privées et règles d’accès (Row Level Security).

## 1. Mettre en ligne (gratuit)

Option simple : Netlify Drop, Cloudflare Pages ou Vercel. Glisse le dossier `yakin-site` sur l’interface, puis récupère l’adresse HTTPS.

Avant chaque mise en ligne, incrémente `CACHE_VERSION` dans `sw.js` (par exemple `yakin-2026-11-02-1`). Sans cela, les visiteurs peuvent garder une ancienne version.

## 2. Activer les comptes (Supabase)

1. Crée un projet sur supabase.com.
2. Dans l’éditeur SQL, exécute `supabase/schema.sql`.
3. Dans Authentication → Providers, laisse « Email » activé. Pour éviter le mail de confirmation pendant les tests, désactive « Confirm email » ; pour la mise en production, garde-le activé.
4. Dans Project Settings → API, copie l’URL du projet et la clé `anon` (publique).
5. Renseigne-les dans `config.js` :

```js
window.YAKIN_CONFIG = {
  supabaseUrl: "https://ton-projet.supabase.co",
  supabaseAnonKey: "eyJhbGciOi...",
  showDrafts: false
};
```

Ne mets jamais la clé `service_role` dans le site.

## 3. Rappel du matin

Le rappel fonctionne lorsque YAKIN est ouvert à l’heure choisie, et peut afficher une notification si le navigateur l’autorise.

Pour recevoir le rappel même lorsque le site est fermé, il faut des notifications push (clés VAPID, abonnement, envoi depuis un serveur planifié, par exemple une fonction Supabase). Ce n’est pas encore branché : c’est l’étape suivante, à faire une fois le projet Supabase créé.

Sur iPhone, les notifications web ne fonctionnent que si le site est installé sur l’écran d’accueil (iOS 16.4 et plus).

## 4. Installation

- Android et ordinateur (Chrome, Edge) : un bouton « Installer YAKIN » apparaît sur l’accueil et dans « Compte ».
- iPhone (Safari) : Partager → « Sur l’écran d’accueil ». Le site affiche ces instructions.

L’installation nécessite HTTPS (ou localhost pendant les tests).

## 5. Points à valider avant publication

- Relecture de tous les versets, hadiths et textes arabes par une personne qualifiée. Les mentions « à vérifier » sont affichées dans l’application.
- Mettre `showDrafts: false` dans `config.js` : les contenus non relus sont alors masqués.
- Textes des parcours : disponibles en français seulement pour l’instant.
- Mentions légales et politique de confidentialité (le journal est privé, mais un site public doit l’annoncer).

## Ce qui fonctionne sans configuration

Accueil, pauses, émotions, parcours, journal, favoris, rappel du matin dans l’application, installation, bascule FR / EN, export des données. Tout est alors stocké sur l’appareil.

## Ce qui demande la configuration Supabase

Création de compte, connexion, mot de passe oublié, synchronisation des favoris, du journal et du rappel du matin entre appareils.


## Mise à jour UX (octobre 2026)

- Navigation mobile réduite à trois entrées principales avec une page « Plus » pour les autres sections.
- Logo transparent dédié et retrait du grand logo de la page d’accueil.
- Session Supabase lue depuis la session persistée.
- Notifications push : messages français/anglais variés selon le jour, avec conservation de la limite d’un envoi par jour local et par abonnement.

## Version actuelle : parcours et versets
- Correction : le détail d’un parcours s’ouvre (une variable se référençait elle-même et bloquait l’affichage). Les erreurs ne sont plus silencieuses (`js/guard.js`).
- Parcours réécrits : chacun a un objectif, quatre étapes, une question à se poser pour chaque étape et un verset ou une invocation de référence (FR + EN).
- Accueil : carrousel « Versets pour aujourd’hui » (8 versets, tournant chaque jour).
- Les traductions de versets et les textes arabes restent à vérifier par un relecteur (mentions affichées dans l’application).
- Mettre à jour le dossier sur Netlify à chaque modification ; le cache est renouvelé grâce à `CACHE_VERSION`.

## Version 9 : pauses, partage en image, contenu élargi
- Pauses : 40 pauses (FR + EN) à parcourir en défilement, avec « Mélanger ».
- Partage en image : chaque pause, rappel et verset peut être transformé en image (style Forêt, Ivoire ou Sauge ; format Publication 4:5 ou Story 9:16). Chaque image porte le logo et la marque YAKIN.
- Émotions : chaque thème affiche toutes ses cartes (versets, hadiths et paroles propres à YAKIN).
- Mots à garder : 22 versets, à faire défiler sur l’accueil.
- Rappel du jour : tiré au hasard chaque jour, sans reprendre les derniers textes montrés.
- Les mentions de vérification ne sont plus affichées dans l’application. Les textes arabes, les références de hadiths et les traductions doivent toujours être contrôlés par une personne qualifiée avant publication (ce contrôle se fait hors de l’application).

## Version 11 (décembre 2026)
- Nouveaux écrans : heures de prière (calcul sur l’appareil), Ramadan (30 jours), adhkar et tasbih, suivi « Mon rythme », « Mes duas », aide d’urgence, confidentialité.
- Accueil raccourci, icônes dessinées, police arabe Amiri embarquée.
- Synchronisation : progression des parcours, reprise des actions échouées, données effacées à la déconnexion.

### À relire avant publication
- `js/content-v11.js` : les 30 jours du Ramadan, les textes et références des adhkar.
- Page Confidentialité (`js/features.js`) : à faire valider, et renseigner `contactEmail` dans `config.js`.
- Numéros d’aide (`js/features.js`, fonction `help`) : à vérifier en appelant.
- Date du Ramadan (8 février 2027 par défaut) : à ajuster selon l’annonce officielle.

### Pas encore fait
- Notifications application fermée : générer les clés VAPID, renseigner `vapidPublicKey`, déployer les fonctions et le cron Supabase.
- Audio et wolof.

- Texte coranique des adhkar : quran-json (CC BY 4.0). Police Amiri (SIL OFL). Calcul des prières : adhan (MIT).
