// Repères coraniques affichés sur l’accueil (carrousel « Un verset pour toi »).
// Textes arabes : à vérifier dans une édition fiable.
// Traductions : traductions de travail, à remplacer par une traduction de référence vérifiée.
// Les phrases « say » sont des réflexions rédigées par YAKIN : elles ne sont pas des textes révélés.
const VERSE_NOTE = {
  fr: "Traduction de travail, à vérifier par un relecteur.",
  en: "Working translation, to be verified by a reviewer."
};

const VERSES = [
  {
    ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    ref: "Al-Baqara 2:286",
    tr: { fr: "Allah n’impose à aucune âme une charge au-delà de sa capacité.", en: "Allah does not burden a soul beyond what it can bear." },
    say: { fr: "Tu n’as pas à porter aujourd’hui ce que tu porteras peut-être demain.", en: "You do not have to carry tomorrow’s weight today." }
  },
  {
    ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    ref: "Ash-Sharh 94:5-6",
    tr: { fr: "Car, certes, avec la difficulté vient la facilité. Certes, avec la difficulté vient la facilité.", en: "Indeed, with hardship comes ease. Indeed, with hardship comes ease." },
    say: { fr: "La difficulté n’est pas la fin de l’histoire.", en: "Hardship is not the end of the story." }
  },
  {
    ar: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    ref: "Ar-Ra’d 13:28",
    tr: { fr: "Oui, c’est par le rappel d’Allah que les cœurs trouvent la paix.", en: "Verily, in the remembrance of Allah do hearts find rest." },
    say: { fr: "Un instant de rappel peut calmer ce que la journée a agité.", en: "A moment of remembrance can calm what the day has stirred." }
  },
  {
    ar: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
    ref: "Az-Zumar 39:53",
    tr: { fr: "Dis : « Ô Mes serviteurs qui avez commis des excès contre vous-mêmes, ne désespérez pas de la miséricorde d’Allah. »", en: "Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah." },
    say: { fr: "Une faute ne ferme pas la porte du retour.", en: "A mistake does not close the door of return." }
  },
  {
    ar: "فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ",
    ref: "Al ‘Imran 3:159",
    tr: { fr: "Puis, lorsque tu t’es décidé, place ta confiance en Allah. Certes, Allah aime ceux qui placent leur confiance en Lui.", en: "And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely upon Him." },
    say: { fr: "Décide, agis, puis confie le reste.", en: "Decide, act, then entrust the rest." }
  },
  {
    ar: "اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    ref: "Al-Baqara 2:153",
    tr: { fr: "Cherchez secours dans la patience et la prière. Certes, Allah est avec les patients.", en: "Seek help through patience and prayer. Indeed, Allah is with the patient." },
    say: { fr: "La patience ne veut pas dire ne rien ressentir.", en: "Patience does not mean feeling nothing." }
  },
  {
    ar: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
    ref: "Al-Baqara 2:186",
    tr: { fr: "Quand Mes serviteurs t’interrogent à Mon sujet, Je suis tout proche : Je réponds à l’appel de celui qui M’invoque.", en: "When My servants ask you about Me, indeed I am near. I respond to the invocation of the supplicant." },
    say: { fr: "Tu n’as pas besoin d’intermédiaire pour Lui parler.", en: "You need no intermediary to speak to Him." }
  },
  {
    ar: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
    ref: "Ibrahim 14:7",
    tr: { fr: "Si vous êtes reconnaissants, Je vous accorderai davantage.", en: "If you are grateful, I will surely increase you." },
    say: { fr: "Regarde ce qui tient encore, à côté de ce qui pèse.", en: "Look at what still holds, beside what weighs." }
  }
];
