// Messages du rappel du matin, dans les deux langues.
// Chaque envoi choisit un message différent du précédent pour cet abonné.
// Ces textes sont des rappels généraux : ils ne promettent aucun résultat.

export type Msg = { title: string; body: string };

export const MESSAGES: Record<"fr" | "en", Msg[]> = {
  fr: [
    { title: "YAKIN · Ton rappel du matin", body: "Commence la journée par une intention simple : faire ta part, puis faire confiance." },
    { title: "YAKIN · Ton rappel du matin", body: "Avant de penser à demain, pense à ce que tu peux faire aujourd’hui." },
    { title: "YAKIN · Ton rappel du matin", body: "Ce que tu ne contrôles pas, confie-le à Allah. Ce que tu contrôles, fais-le avec soin." },
    { title: "YAKIN · Ton rappel du matin", body: "Un petit pas ce matin vaut mieux qu’un grand projet abandonné le soir." },
    { title: "YAKIN · Ton rappel du matin", body: "Dis Alhamdoulillah avant même de regarder ta liste de soucis." },
    { title: "YAKIN · Ton rappel du matin", body: "Tu n’as pas besoin de tout comprendre aujourd’hui. Il suffit d’avancer." },
    { title: "YAKIN · Ton rappel du matin", body: "Respire. Demande à Allah la force pour cette journée, puis commence." },
    { title: "YAKIN · Ton rappel du matin", body: "La difficulté d’hier ne décide pas de la journée d’aujourd’hui." },
    { title: "YAKIN · Ton rappel du matin", body: "Choisis une seule chose importante aujourd’hui, et donne-lui ton attention." },
    { title: "YAKIN · Ton rappel du matin", body: "Ne compare pas ton chemin à celui des autres. Regarde seulement la prochaine étape." },
    { title: "YAKIN · Ton rappel du matin", body: "Une prière, même courte, peut remettre de l’ordre dans ton cœur ce matin." },
    { title: "YAKIN · Ton rappel du matin", body: "Tu peux être fatigué et continuer. Commence doucement, sans te juger." },
    { title: "YAKIN · Ton rappel du matin", body: "Qu’est-ce qui, aujourd’hui, mérite un merci ? Commence par là." },
    { title: "YAKIN · Ton rappel du matin", body: "Si la peur revient, ramène-toi à ce qui est devant toi, pas à toute la semaine." },
    { title: "YAKIN · Ton rappel du matin", body: "Envoie un message gentil à quelqu’un aujourd’hui. Cela allège aussi ta journée." },
    { title: "YAKIN · Ton rappel du matin", body: "Ta valeur ne dépend pas d’une réponse reçue ce matin." },
    { title: "YAKIN · Ton rappel du matin", body: "Une bonne intention suffit pour commencer. Le reste viendra pas à pas." },
    { title: "YAKIN · Ton rappel du matin", body: "Tu n’es pas seul dans ce que tu traverses. Parle à Allah, puis à une personne de confiance." },
    { title: "YAKIN · Ton rappel du matin", body: "Le repentir est toujours possible. Aujourd’hui peut être un nouveau point de départ." },
    { title: "YAKIN · Ton rappel du matin", body: "Note une chose qui va déjà bien. Ce petit regard change souvent toute une journée." },
    { title: "YAKIN · Ton rappel du matin", body: "Ce qui est lourd aujourd’hui ne doit pas être porté en même temps que demain." },
    { title: "YAKIN · Ton rappel du matin", body: "Ouvre-toi à ce que la journée t’apporte, et reste attentif à ce qui est bien." },
    { title: "YAKIN · Ton rappel du matin", body: "Demande une seule chose à Allah ce matin, sincèrement, puis agis." },
    { title: "YAKIN · Ton rappel du matin", body: "Tu as déjà traversé des jours difficiles. Celui-ci aussi peut être traversé." }
  ],
  en: [
    { title: "YAKIN · Your morning reminder", body: "Start the day with a simple intention: do your part, then trust." },
    { title: "YAKIN · Your morning reminder", body: "Before you think about tomorrow, think about what you can do today." },
    { title: "YAKIN · Your morning reminder", body: "Entrust to Allah what you cannot control. Do what you can with care." },
    { title: "YAKIN · Your morning reminder", body: "A small step this morning is worth more than a big plan abandoned tonight." },
    { title: "YAKIN · Your morning reminder", body: "Say Alhamdulillah before you even look at your list of worries." },
    { title: "YAKIN · Your morning reminder", body: "You do not need to understand everything today. It is enough to keep moving." },
    { title: "YAKIN · Your morning reminder", body: "Breathe. Ask Allah for strength for this day, then begin." },
    { title: "YAKIN · Your morning reminder", body: "Yesterday’s difficulty does not decide today." },
    { title: "YAKIN · Your morning reminder", body: "Choose one important thing today, and give it your attention." },
    { title: "YAKIN · Your morning reminder", body: "Do not measure your path against others. Look only at the next step." },
    { title: "YAKIN · Your morning reminder", body: "A short prayer can bring order back to your heart this morning." },
    { title: "YAKIN · Your morning reminder", body: "You can be tired and still keep going. Start gently, without judging yourself." },
    { title: "YAKIN · Your morning reminder", body: "What deserves a thank you today? Start there." },
    { title: "YAKIN · Your morning reminder", body: "If fear comes back, return to what is in front of you, not the whole week." },
    { title: "YAKIN · Your morning reminder", body: "Send a kind message to someone today. It lightens your day too." },
    { title: "YAKIN · Your morning reminder", body: "Your worth does not depend on a reply you received this morning." },
    { title: "YAKIN · Your morning reminder", body: "A good intention is enough to begin. The rest will come step by step." },
    { title: "YAKIN · Your morning reminder", body: "You are not alone in what you are going through. Speak to Allah, then to someone you trust." },
    { title: "YAKIN · Your morning reminder", body: "Return is always possible. Today can be a new starting point." },
    { title: "YAKIN · Your morning reminder", body: "Note one thing that is already going well. That small look often changes the whole day." },
    { title: "YAKIN · Your morning reminder", body: "What is heavy today does not have to be carried together with tomorrow." },
    { title: "YAKIN · Your morning reminder", body: "Stay open to what the day brings, and notice what is good in it." },
    { title: "YAKIN · Your morning reminder", body: "Ask Allah for one thing this morning, sincerely, then act." },
    { title: "YAKIN · Your morning reminder", body: "You have already come through hard days. This day can be got through too." }
  ]
};
