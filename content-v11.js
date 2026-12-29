// Contenus v11. Les réflexions sont rédigées par YAKIN (ce ne sont pas des textes révélés).
// Textes et références religieuses : à faire relire par une personne qualifiée avant publication.

// [titre fr, réflexion fr, action fr, titre en, réflexion en, action en]
const RAMADAN_DAYS = [
 ["Commencer avec une intention","Ce mois ne demande pas d’être parfait dès le premier jour. Il commence par une direction.","Écris en une phrase ce que tu espères de ce Ramadan.","Begin with an intention","This month does not ask you to be perfect on day one. It begins with a direction.","Write in one sentence what you hope for this Ramadan."],
 ["Ralentir","Le jeûne ralentit le corps. Laisse-le aussi ralentir tes réactions.","Attends trois respirations avant de répondre à ce qui t’agace.","Slow down","Fasting slows the body. Let it slow your reactions too.","Take three breaths before answering what annoys you."],
 ["La prière à l’heure","Un rendez-vous tenu donne une forme à la journée.","Choisis une prière et fais-la dès son heure aujourd’hui.","Pray on time","An appointment kept gives shape to the day.","Pick one prayer and offer it as soon as its time comes."],
 ["Quelques versets","Peu et compris vaut mieux que beaucoup et distrait.","Lis quelques versets avec leur traduction.","A few verses","A little, understood, is better than a lot, distracted.","Read a few verses with their translation."],
 ["La langue","Le jeûne concerne aussi ce qui sort de la bouche.","Retiens aujourd’hui une critique ou une moquerie.","The tongue","Fasting also concerns what comes out of the mouth.","Hold back one criticism or mockery today."],
 ["Dire merci","La faim rend visible ce que l’on oubliait.","Au moment de rompre le jeûne, nomme trois bienfaits.","Say thank you","Hunger makes visible what we had forgotten.","When you break your fast, name three blessings."],
 ["Un repas partagé","La générosité peut être simple : quelques dattes, un verre d’eau.","Offre de quoi rompre le jeûne à quelqu’un.","A shared meal","Generosity can be simple: a few dates, a glass of water.","Offer someone something to break their fast with."],
 ["Demander","Aucune demande n’est trop petite pour être confiée.","Avant la rupture, fais une invocation avec tes mots.","Ask","No request is too small to be entrusted.","Before breaking your fast, make a supplication in your own words."],
 ["Les parents","La douceur à la maison compte aussi.","Appelle ou aide un parent, sans attendre qu’il demande.","Parents","Gentleness at home counts too.","Call or help a parent before being asked."],
 ["La fatigue","Être fatigué n’annule pas ta sincérité.","Protège une heure de sommeil ce soir.","Tiredness","Being tired does not cancel your sincerity.","Protect one hour of sleep tonight."],
 ["Pardonner","Porter une rancune pèse plus qu’un jour de jeûne.","Choisis une rancune et commence à la déposer.","Forgive","A grudge weighs more than a day of fasting.","Choose one grudge and begin to set it down."],
 ["Le retour","On peut revenir au milieu du mois comme au premier jour.","Demande pardon pour une chose précise.","Return","You can come back mid-month as on the first day.","Ask forgiveness for one specific thing."],
 ["L’écran","Le temps repris à l’écran peut nourrir autre chose.","Laisse ton téléphone trente minutes avant la rupture.","The screen","Time taken back from the screen can feed something else.","Put your phone away for thirty minutes before iftar."],
 ["Donner discrètement","Un don que personne ne voit garde une douceur particulière.","Donne quelque chose, même petit, sans le raconter.","Give quietly","A gift no one sees has its own sweetness.","Give something, however small, without telling."],
 ["À mi-chemin","Ne juge pas la première moitié. Regarde ce qui reste possible.","Relis ton intention du premier jour et ajuste-la.","Halfway","Do not judge the first half. Look at what is still possible.","Reread your first-day intention and adjust it."],
 ["La patience","La patience, c’est continuer en restant honnête avec ce que l’on ressent.","Quand l’impatience monte, fais silence un instant.","Patience","Patience means continuing while staying honest about what you feel.","When impatience rises, be silent for a moment."],
 ["Un proche oublié","La solitude des autres est souvent discrète.","Envoie un message à quelqu’un que tu as perdu de vue.","Someone forgotten","Other people’s loneliness is often quiet.","Message someone you have lost touch with."],
 ["Moins, mais vrai","La rupture n’est pas une revanche sur la journée.","Mange simplement et évite de gaspiller.","Less, but true","Iftar is not revenge on the day.","Eat simply and avoid waste."],
 ["Le Coran et toi","Un verset peut répondre à une question que tu portes.","Choisis un verset et garde-le toute la journée.","The Qur’an and you","One verse can answer a question you carry.","Choose a verse and keep it all day."],
 ["La nuit","Les derniers jours approchent. Prépare un peu de place.","Décide d’un moment calme pour les nuits qui viennent.","The night","The last days are coming. Make some room.","Set a quiet time for the coming nights."],
 ["Les dix dernières","Ce qui compte maintenant, c’est la constance.","Ajoute une petite adoration que tu peux tenir dix jours.","The last ten","What counts now is consistency.","Add one small act of worship you can keep for ten days."],
 ["Une liste de duas","Écrire ses demandes aide à les porter avec attention.","Ajoute trois duas dans « Mes duas ».","A list of duas","Writing requests down helps you carry them with care.","Add three duas in “My duas”."],
 ["Pour les autres","Prier pour quelqu’un élargit le cœur.","Fais une invocation pour une personne sans le lui dire.","For others","Praying for someone widens the heart.","Make a supplication for someone without telling them."],
 ["Le silence","Tout n’a pas besoin d’être dit ni montré.","Garde cinq minutes de silence après une prière.","Silence","Not everything needs to be said or shown.","Keep five minutes of silence after a prayer."],
 ["L’espoir","Ce qui n’a pas encore changé peut encore changer.","Écris une chose que tu n’oses plus espérer, puis demande-la.","Hope","What has not changed yet still can.","Write one thing you no longer dare to hope for, then ask for it."],
 ["La zakat","Ce mois est souvent le moment de faire ses comptes avec soin.","Renseigne-toi auprès d’une personne qualifiée sur ta zakat et celle de fin de jeûne.","Zakat","This month is often the time to check your dues with care.","Ask a qualified person about your zakat and the end-of-fast zakat."],
 ["Une nuit précieuse","Cherche la présence plutôt que la performance.","Consacre ce soir un long moment à la prière et aux duas.","A precious night","Seek presence rather than performance.","Give a long moment tonight to prayer and dua."],
 ["Garder une habitude","La fin du mois n’est pas la fin du chemin.","Choisis une habitude à garder après le Ramadan.","Keep one habit","The end of the month is not the end of the road.","Choose one habit to keep after Ramadan."],
 ["La joie","Se réjouir fait aussi partie de la gratitude.","Prépare quelque chose qui fera plaisir pour la fête.","Joy","Rejoicing is also part of gratitude.","Prepare something that will bring joy for Eid."],
 ["Clore en douceur","Quoi que tu aies réussi, confie-le et remercie.","Écris ce que ce mois t’a appris.","A gentle close","Whatever you managed, entrust it and give thanks.","Write down what this month taught you."]
];

const AR = {
  istighfar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
  bism: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
  radit: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
  subhan: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
};
const withBasmala = s => QURAN_ADHKAR.bismillah + " ۝ " + s;
const ADHKAR = [
  { id: "kursi", n: 1, ar: QURAN_ADHKAR.kursi, fr: "Ayat al-Kursi", en: "Ayat al-Kursi", ref: "Coran 2:255" },
  { id: "ikhlas", n: 3, ar: withBasmala(QURAN_ADHKAR.ikhlas), fr: "Sourate Al-Ikhlas", en: "Surah Al-Ikhlas", ref: "Coran 112 ; Abu Dawud 5082" },
  { id: "falaq", n: 3, ar: withBasmala(QURAN_ADHKAR.falaq), fr: "Sourate Al-Falaq", en: "Surah Al-Falaq", ref: "Coran 113 ; Abu Dawud 5082" },
  { id: "nas", n: 3, ar: withBasmala(QURAN_ADHKAR.nas), fr: "Sourate An-Nas", en: "Surah An-Nas", ref: "Coran 114 ; Abu Dawud 5082" },
  { id: "istighfar", n: 1, ar: AR.istighfar, fr: "La meilleure formule de demande de pardon (Sayyid al-istighfar)", en: "The best way of asking forgiveness (Sayyid al-istighfar)", ref: "Sahih al-Bukhari 6306" },
  { id: "bism", n: 3, ar: AR.bism, fr: "Au nom d’Allah : avec Son nom, rien ne peut nuire sur terre ni dans le ciel.", en: "In the name of Allah: with His name nothing on earth or in heaven can harm.", ref: "Abu Dawud 5088 ; Tirmidhi 3388" },
  { id: "radit", n: 3, ar: AR.radit, fr: "J’agrée Allah comme Seigneur, l’islam comme religion et Muhammad ﷺ comme prophète.", en: "I am pleased with Allah as Lord, Islam as religion and Muhammad ﷺ as prophet.", ref: "Abu Dawud 5072" },
  { id: "subhan", n: 100, ar: AR.subhan, fr: "Gloire et louange à Allah.", en: "Glory and praise be to Allah.", ref: "Sahih Muslim 2692" }
];
const TASBIH = [
  { id: "subhanallah", ar: "سُبْحَانَ اللَّهِ", name: "SubhanAllah", goal: 33 },
  { id: "hamdulillah", ar: "الْحَمْدُ لِلَّهِ", name: "Alhamdulillah", goal: 33 },
  { id: "akbar", ar: "اللَّهُ أَكْبَرُ", name: "Allahu akbar", goal: 34 },
  { id: "istighfar", ar: "أَسْتَغْفِرُ اللَّهَ", name: "Astaghfirullah", goal: 100 }
];

// [nom, latitude, longitude, fuseau]
const CITIES = [
  ["Dakar",14.6928,-17.4467,"Africa/Dakar"],["Thiès",14.791,-16.936,"Africa/Dakar"],["Touba",14.85,-15.883,"Africa/Dakar"],
  ["Saint-Louis",16.018,-16.489,"Africa/Dakar"],["Kaolack",14.152,-16.073,"Africa/Dakar"],["Ziguinchor",12.564,-16.272,"Africa/Dakar"],
  ["Kolda",12.894,-14.941,"Africa/Dakar"],["Tambacounda",13.771,-13.667,"Africa/Dakar"],["Conakry",9.641,-13.578,"Africa/Conakry"],
  ["Koundara",12.483,-13.3,"Africa/Conakry"],["Labé",11.318,-12.283,"Africa/Conakry"],["Bamako",12.639,-8.003,"Africa/Bamako"],
  ["Abidjan",5.36,-4.008,"Africa/Abidjan"],["Nouakchott",18.079,-15.965,"Africa/Nouakchott"],["Casablanca",33.573,-7.59,"Africa/Casablanca"],
  ["Paris",48.857,2.352,"Europe/Paris"],["Milan",45.464,9.19,"Europe/Rome"],["Dubaï",25.205,55.271,"Asia/Dubai"],["Montréal",45.502,-73.567,"America/Toronto"]
];
