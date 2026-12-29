export type Language = "fr" | "en";

export const playUrl = "https://play.google.com/store/apps/details?id=com.exetatest";
export const webUrl = "https://www.exetatest.live";
export const facebookUrl = "https://www.facebook.com/profile.php?id=61592130943579";

export const categories = [
  { id: "all", fr: "Toutes les ressources", en: "All resources" },
  { id: "sciences", fr: "Sciences", en: "Sciences" },
  { id: "options", fr: "Cours d’options", en: "Option subjects" },
  { id: "culture", fr: "Culture générale", en: "General knowledge" },
  { id: "languages", fr: "Langues", en: "Languages" },
] as const;

export type ArticleCategory = Exclude<(typeof categories)[number]["id"], "all">;

export type ArticleContent = {
  title: string;
  excerpt: string;
  sections: readonly (readonly [string, string])[];
};

export type Article = {
  slug: string;
  category: ArticleCategory;
  image: string;
  minutes: number;
  fr: ArticleContent;
  en: ArticleContent;
};

export const articles: Article[] = [
  {
    slug: "mathematiques-exetat",
    category: "sciences",
    image: "/images/sciences.webp",
    minutes: 5,
    fr: {
      title: "Mathématiques à l’EXETAT : les notions à maîtriser",
      excerpt: "Équations, fonctions, géométrie… construis des bases solides et révise avec méthode.",
      sections: [
        [
          "Commence par les fondamentaux",
          "Revois les fractions, les puissances et les équations du premier degré. Pour chaque notion, résous un exercice sans regarder la correction, puis explique les étapes avec tes propres mots.",
        ],
        [
          "Passe des formules aux exercices",
          "Crée une fiche pour les fonctions, la géométrie et les probabilités. Note la formule, ses conditions d’utilisation et un exemple. Une formule comprise est plus utile qu’une formule simplement mémorisée.",
        ],
        [
          "Apprends de tes erreurs",
          "Après chaque quiz, classe tes erreurs : calcul, formule ou compréhension. Reprends un exercice du même type le lendemain. Consulte le programme officiel et ton enseignant pour adapter ces révisions à ta section.",
        ],
      ],
    },
    en: {
      title: "EXETAT mathematics: the concepts to master",
      excerpt: "Equations, functions, geometry… build strong foundations and study with a clear plan.",
      sections: [
        [
          "Start with the fundamentals",
          "Review fractions, powers and linear equations. Solve an exercise without looking at the answer, then explain each step in your own words.",
        ],
        [
          "Turn formulas into practice",
          "Make a revision sheet for functions, geometry and probability. Include each formula, when it applies and an example. Understanding a formula matters more than memorising it.",
        ],
        [
          "Learn from your mistakes",
          "After a quiz, sort mistakes into calculation, formula or understanding. Try a similar exercise the next day. Check the official syllabus and ask your teacher to tailor your revision to your section.",
        ],
      ],
    },
  },
  {
    slug: "culture-generale-exetat",
    category: "culture",
    image: "/images/culture.webp",
    minutes: 6,
    fr: {
      title: "Culture générale : prépare-toi avec les bons réflexes",
      excerpt: "Histoire, géographie et éducation civique : une méthode simple pour retenir l’essentiel.",
      sections: [
        [
          "Organise tes connaissances",
          "Regroupe tes notes par thème : histoire, géographie et éducation civique. Construis des frises chronologiques et utilise une carte pour situer les lieux étudiés en classe.",
        ],
        [
          "Vérifie tes sources",
          "Pour l’actualité, privilégie plusieurs sources fiables. Distingue les faits des opinions et note la date de chaque information. Tes cours et le programme officiel restent les références pour ton examen.",
        ],
        [
          "Révise activement",
          "Ferme ton cahier et explique un thème à voix haute. Crée cinq questions sur ce thème, réponds-y le lendemain et reviens sur les points qui restent difficiles.",
        ],
      ],
    },
    en: {
      title: "General knowledge: build better study habits",
      excerpt: "History, geography and civic education: a simple way to remember what matters.",
      sections: [
        [
          "Organise your knowledge",
          "Group notes by history, geography and civic education. Build timelines and use maps to locate places covered in class.",
        ],
        [
          "Check your sources",
          "For current affairs, compare reliable sources. Separate facts from opinions and note the date of each piece of information. Your lessons and the official syllabus remain your exam references.",
        ],
        [
          "Use active recall",
          "Close your notebook and explain a topic aloud. Write five questions about it, answer them the next day and revisit anything you find difficult.",
        ],
      ],
    },
  },
  {
    slug: "francais-anglais-exetat",
    category: "languages",
    image: "/images/languages.webp",
    minutes: 4,
    fr: {
      title: "Français & anglais : progresse un peu chaque jour",
      excerpt: "Enrichis ton vocabulaire, améliore ta grammaire et gagne en aisance à l’écrit comme à l’oral.",
      sections: [
        [
          "Lis un peu chaque jour",
          "Choisis un court texte en français ou en anglais. Résume-le en trois phrases et relève cinq mots nouveaux. Note chaque mot dans une phrase plutôt que dans une liste isolée.",
        ],
        [
          "Travaille la grammaire en contexte",
          "Revois les accords, les temps verbaux et la construction des phrases à partir de tes propres erreurs. Écris un petit paragraphe et compare-le avec tes notes de cours.",
        ],
        [
          "Entraîne-toi à parler",
          "Lis à voix haute et enregistre une courte présentation. Écoute-la pour repérer les passages hésitants. Demande un retour à ton enseignant et adapte tes exercices aux épreuves de ta section.",
        ],
      ],
    },
    en: {
      title: "French & English: make a little progress every day",
      excerpt: "Build vocabulary, improve grammar and become more confident in writing and speaking.",
      sections: [
        [
          "Read a little every day",
          "Choose a short French or English text. Summarise it in three sentences and identify five new words. Write each word in a sentence rather than an isolated list.",
        ],
        [
          "Study grammar in context",
          "Review agreement, verb tenses and sentence structure using your own mistakes. Write a short paragraph and compare it with your lesson notes.",
        ],
        [
          "Practise speaking",
          "Read aloud and record a short presentation. Listen for places where you hesitate. Ask your teacher for feedback and adapt exercises to your section’s exam requirements.",
        ],
      ],
    },
  },
  {
    slug: "cours-options-exetat",
    category: "options",
    image: "/images/sciences.webp",
    minutes: 5,
    fr: {
      title: "Cours d’options : organise tes révisions par section",
      excerpt: "Pédagogie, commerciale et gestion, technique : concentre-toi sur les matières de ton option.",
      sections: [
        [
          "Identifie tes priorités",
          "Liste les matières de ta section avec ton enseignant. Repère les chapitres que tu maîtrises et ceux qui demandent encore du travail. Ne te fie pas au programme d’une autre section.",
        ],
        [
          "Construis un planning réaliste",
          "Prévois des séances courtes avec un objectif précis : comprendre une notion, résoudre un problème ou revoir un chapitre. Alterne tes matières et conserve du temps pour réviser les erreurs.",
        ],
        [
          "Relie théorie et pratique",
          "Pour chaque notion, cherche un cas concret adapté à ton option. Utilise tes notes et les sujets disponibles auprès de ton école pour t’entraîner, puis vérifie tes réponses.",
        ],
      ],
    },
    en: {
      title: "Option subjects: organise revision for your section",
      excerpt: "Education, business and management, technical studies: focus on the subjects for your option.",
      sections: [
        [
          "Identify your priorities",
          "List the subjects for your section with your teacher. Identify chapters you understand and those that need more work. Do not rely on another section’s syllabus.",
        ],
        [
          "Create a realistic plan",
          "Plan short sessions with a clear goal: understand a concept, solve a problem or revisit a chapter. Alternate subjects and leave time to review mistakes.",
        ],
        [
          "Connect theory and practice",
          "For each concept, find a practical example relevant to your option. Use your notes and papers available from your school to practise, then check your answers.",
        ],
      ],
    },
  },
];

export function getLanguage(value?: string): Language {
  return value === "en" ? "en" : "fr";
}

export function firstSearchParam(value?: string | string[]): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function filterArticles(category?: string) {
  return !category || category === "all"
    ? articles
    : articles.filter((article) => article.category === category);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function resolveCategory(value?: string) {
  return categories.some((category) => category.id === value) ? (value ?? "all") : "all";
}

export function withSearch(
  path: string,
  params: { lang?: Language; category?: string; hash?: string },
) {
  const search = new URLSearchParams();
  if (params.lang) search.set("lang", params.lang);
  if (params.category) search.set("category", params.category);
  const query = search.toString();
  const hash = params.hash ? `#${params.hash}` : "";
  return `${path}${query ? `?${query}` : ""}${hash}`;
}

export const copy = {
  fr: {
    nav: ["Accueil", "Fonctionnalités", "Épreuves", "Ressources", "À propos"],
    download: "Télécharger",
    badge: "TON ALLIÉ POUR L’EXAMEN D’ÉTAT",
    headline: "Ton EXETAT.",
    headline2: "Ta réussite.",
    headline3: "Une question à la fois.",
    intro:
      "Révise à ton rythme, comprends tes erreurs et progresse chaque jour. Avec Exetatest, prépare l’Examen d’État en toute confiance.",
    playSmall: "TÉLÉCHARGER SUR",
    webSmall: "DISPONIBLE SUR",
    web: "Web / iOS",
    ios: "Version Web · iOS bientôt",
    free: "Gratuit pour commencer",
    offline: "Révise même hors ligne",
    made: "Pensé pour les élèves de la RDC",
    learn: "Découvrir les fonctionnalités",
    trusted: "Un petit effort chaque jour. Une grande différence à l’examen.",
    stats: [
      "Questions pour t’entraîner",
      "Matières à explorer",
      "Grands domaines de révision",
      "À ton rythme, où que tu sois",
    ],
    featureLabel: "APPRENDS MIEUX, PAS PLUS",
    featureTitle: "Tout pour avancer.",
    featureTitle2: "Rien pour te compliquer la vie.",
    featureIntro:
      "Les bons outils pour transformer tes révisions en progrès, un jour après l’autre.",
    features: [
      [
        "Des quiz qui font réfléchir",
        "Teste tes connaissances, découvre la bonne réponse et comprends le pourquoi.",
      ],
      [
        "Les épreuves au bout des doigts",
        "Entraîne-toi avec les questions des sessions passées et familiarise-toi avec l’EXETAT.",
      ],
      [
        "Tes progrès, bien visibles",
        "Repère tes points forts, travaille tes difficultés et garde le cap sur tes objectifs.",
      ],
      [
        "Révise, même sans connexion",
        "Continue à apprendre où que tu sois. Tes révisions ne s’arrêtent pas avec Internet.",
      ],
    ],
    complementaryExamsLabel: "LES ÉPREUVES DE L’EXETAT",
    complementaryExamsTitle: "Les épreuves complémentaires",
    complementaryExamsIntro:
      "En plus des quatre épreuves écrites, les candidats passent aussi ces épreuves spéciales de l’EXETAT.",
    complementaryExams: [
      [
        "Écrit",
        "Dissertation à l’EXETAT",
        "Rédaction argumentée sur un sujet de culture générale ou d’actualité.",
      ],
      [
        "Oral",
        "Jury oral de français à l’EXETAT",
        "Présentation et défense orale en langue française devant un jury.",
      ],
      [
        "Oral",
        "Jury oral de section à l’EXETAT",
        "Épreuve orale portant sur les matières principales de ta section.",
      ],
      [
        "Oral",
        "Jury oral d’anglais à l’EXETAT",
        "Expression et compréhension orale en anglais devant un jury.",
      ],
    ],
    resourcesLabel: "UN PEU DE LECTURE, BEAUCOUP DE PROGRÈS",
    resourcesTitle: "Les ressources pour aller plus loin.",
    resourcesIntro:
      "Des conseils concrets et des fiches de révision pour préparer chaque matière de l’EXETAT.",
    read: "Lire l’article",
    minutes: "min de lecture",
    allResources: "Explorer les ressources",
    aboutLabel: "CONÇU POUR TON AVENIR",
    aboutTitle: "Un compagnon de révision, pas une pression de plus.",
    aboutText:
      "L’Examen d’État est une étape importante. Exetatest accompagne les élèves de la République démocratique du Congo avec une approche simple : apprendre, s’entraîner et progresser. À ton rythme, une question à la fois.",
    ctaTitle: "Ton avenir commence",
    ctaTitle2: "par une première question.",
    ctaText: "Prêt à faire le prochain pas ? Emporte tes révisions partout avec Exetatest.",
    footerText: "Une question à la fois, rapproche-toi de ta réussite à l’Examen d’État.",
    navigation: "EXPLORER",
    legal: "INFORMATIONS LÉGALES",
    follow: "RESTONS CONNECTÉS",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
    delete: "Demande de suppression de données",
    rights: "Tous droits réservés.",
    footerNote: "Fait avec passion pour les élèves de la RDC.",
    preview: "Aperçu de l’application",
    hello: "Bonjour, futur diplômé",
    ready: "Prêt à te dépasser ?",
    daily: "TON OBJECTIF DU JOUR",
    dailyTitle: "Un quiz. Un pas de plus.",
    start: "Commencer un quiz",
    subjects: "Explore tes matières",
    seeAll: "Tout voir",
    subjectNames: ["Sciences", "Culture générale", "Cours d’options", "Langues"],
    progress: "Ta progression",
    progressText: "Continue comme ça !",
    answered: "questions répondues",
    streak: "jours de série",
    correct: "Bonne réponse !",
    point: "Tu progresses chaque jour",
    bottomNav: ["Accueil", "Matières", "Progrès", "Profil"],
    previewNote: "Illustration de l’interface",
    menu: "Ouvrir le menu",
    back: "Retour aux ressources",
    study: "GUIDE DE RÉVISION",
    articleCta: "Mets tes connaissances en pratique",
    articleCtaText: "Retrouve les quiz et les matières dans Exetatest.",
    skip: "Aller au contenu",
    mainNav: "Navigation principale",
    chooseLanguage: "Choisir la langue",
    numbers: "Exetatest en chiffres",
    resourceCategories: "Catégories de ressources",
  },
  en: {
    nav: ["Home", "Features", "Exam topics", "Resources", "About"],
    download: "Download",
    badge: "YOUR PARTNER FOR THE STATE EXAM",
    headline: "Your EXETAT.",
    headline2: "Your success.",
    headline3: "One question at a time.",
    intro:
      "Study at your own pace, learn from your mistakes and improve every day. Prepare for the State Exam with confidence, with Exetatest.",
    playSmall: "GET IT ON",
    webSmall: "AVAILABLE ON",
    web: "Web / iOS",
    ios: "Web version · iOS coming soon",
    free: "Free to get started",
    offline: "Study even offline",
    made: "Made for students in the DRC",
    learn: "Explore the features",
    trusted: "A little effort every day. A big difference on exam day.",
    stats: [
      "Practice questions",
      "Subjects to explore",
      "Core areas of study",
      "At your pace, wherever you are",
    ],
    featureLabel: "STUDY SMARTER, NOT HARDER",
    featureTitle: "Everything to move forward.",
    featureTitle2: "Nothing to get in your way.",
    featureIntro: "The right tools to turn revision into progress, one day at a time.",
    features: [
      [
        "Quizzes that make you think",
        "Test your knowledge, find the right answer and understand the reasoning.",
      ],
      [
        "Past papers at your fingertips",
        "Practise questions from past sessions and get familiar with EXETAT.",
      ],
      [
        "Progress you can see",
        "Discover your strengths, work on challenges and stay focused on your goals.",
      ],
      [
        "Learn, even without a connection",
        "Keep learning wherever you are. Your revision doesn’t stop when the Internet does.",
      ],
    ],
    complementaryExamsLabel: "EXETAT EXAM TOPICS",
    complementaryExamsTitle: "Additional EXETAT exams",
    complementaryExamsIntro:
      "Alongside the four written exams, candidates also take these special EXETAT exams.",
    complementaryExams: [
      [
        "Written",
        "EXETAT dissertation",
        "An argumentative essay on a general knowledge or current affairs topic.",
      ],
      [
        "Oral",
        "EXETAT French oral jury",
        "An oral presentation and defense in French before a jury.",
      ],
      [
        "Oral",
        "EXETAT section oral jury",
        "An oral exam on the main subjects in your section.",
      ],
      [
        "Oral",
        "EXETAT English oral jury",
        "English speaking and listening skills assessed before a jury.",
      ],
    ],
    resourcesLabel: "A LITTLE READING, A LOT OF PROGRESS",
    resourcesTitle: "Resources to take you further.",
    resourcesIntro: "Practical tips and study guides to prepare for every EXETAT subject.",
    read: "Read article",
    minutes: "min read",
    allResources: "Explore resources",
    aboutLabel: "DESIGNED FOR YOUR FUTURE",
    aboutTitle: "A study companion, not another source of pressure.",
    aboutText:
      "The State Exam is an important milestone. Exetatest supports students in the Democratic Republic of the Congo with a simple approach: learn, practise and improve. At your own pace, one question at a time.",
    ctaTitle: "Your future starts",
    ctaTitle2: "with the first question.",
    ctaText: "Ready to take the next step? Bring your revision everywhere with Exetatest.",
    footerText: "One question at a time, get closer to success in your State Exam.",
    navigation: "EXPLORE",
    legal: "LEGAL INFORMATION",
    follow: "LET’S STAY CONNECTED",
    privacy: "Privacy policy",
    terms: "Terms of service",
    delete: "Delete data request",
    rights: "All rights reserved.",
    footerNote: "Made with passion for students in the DRC.",
    preview: "App preview",
    hello: "Hello, future graduate",
    ready: "Ready for a challenge?",
    daily: "YOUR DAILY GOAL",
    dailyTitle: "One quiz. One step forward.",
    start: "Start a quiz",
    subjects: "Explore your subjects",
    seeAll: "See all",
    subjectNames: ["Sciences", "General knowledge", "Option subjects", "Languages"],
    progress: "Your progress",
    progressText: "Keep going!",
    answered: "questions answered",
    streak: "day streak",
    correct: "Correct answer!",
    point: "You’re improving every day",
    bottomNav: ["Home", "Subjects", "Progress", "Profile"],
    previewNote: "Illustrative interface",
    menu: "Open menu",
    back: "Back to resources",
    study: "STUDY GUIDE",
    articleCta: "Put your knowledge into practice",
    articleCtaText: "Explore quizzes and subjects in Exetatest.",
    skip: "Skip to content",
    mainNav: "Main navigation",
    chooseLanguage: "Choose language",
    numbers: "Exetatest in numbers",
    resourceCategories: "Resource categories",
  },
} as const;

export const seoCopy = {
  fr: {
    title: "Exetatest — Prépare ton EXETAT en toute confiance",
    description:
      "Prépare l’Examen d’État en RDC avec Exetatest : quiz, ressources et informations sur la dissertation EXETAT, les jurys oraux de français et d’anglais et les épreuves complémentaires.",
    keywords:
      "EXETAT, préparation EXETAT, Examen d’État RDC, dissertation EXETAT, épreuve dissertation, épreuves complémentaires EXETAT, jury oral français EXETAT, jury oral anglais EXETAT, sciences, cours d’options, culture générale, langues",
    defaultDescription:
      "Prépare l’Examen d’État en RDC avec Exetatest : quiz, ressources et informations sur la dissertation et les épreuves orales de l’EXETAT.",
    defaultTitle: "Exetatest — Prépare ton EXETAT",
    resourcesTitle: "Exetatest — Ressources",
    resourcesDescription: "Ressources EXETAT",
    notFoundTitle: "Page introuvable",
    notFoundHeading: "Page not found",
    notFoundBody: "The page you're looking for doesn't exist or has been moved.",
    resourceNotFound: "Ressource introuvable / Resource not found",
    home: "Accueil / Home",
    errorTitle: "This page didn't load",
    errorBody: "Something went wrong on our end. You can try refreshing or head back home.",
    tryAgain: "Try again",
    goHome: "Go home",
  },
  en: {
    title: "Exetatest — Prepare for EXETAT with confidence",
    description:
      "Prepare for the State Exam in the DRC with Exetatest: quizzes, resources and information on the EXETAT dissertation, French and English oral juries, and additional exams.",
    keywords:
      "EXETAT, EXETAT preparation, State Exam DRC, EXETAT dissertation, EXETAT essay, EXETAT oral exam, French oral jury, English oral jury, additional EXETAT exams, sciences, option subjects, general knowledge, languages",
    defaultDescription:
      "Prepare for the State Exam in the DRC with Exetatest: quizzes, resources and information on the EXETAT dissertation and oral exams.",
    defaultTitle: "Exetatest — Prepare for your EXETAT",
    resourcesTitle: "Exetatest — Resources",
    resourcesDescription: "EXETAT resources",
    notFoundTitle: "Page not found",
    notFoundHeading: "Page not found",
    notFoundBody: "The page you're looking for doesn't exist or has been moved.",
    resourceNotFound: "Ressource introuvable / Resource not found",
    home: "Accueil / Home",
    errorTitle: "This page didn't load",
    errorBody: "Something went wrong on our end. You can try refreshing or head back home.",
    tryAgain: "Try again",
    goHome: "Go home",
  },
} as const;

export const sectionIds = ["home", "features", "complementary-exams", "resources", "about"] as const;
