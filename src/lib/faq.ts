import type { Language } from "@/lib/exetatest";

export type FaqCategoryId =
  "deroulement_calendrier" | "resultats_diplomes" | "revisions_items";

export type FaqCategory = {
  id: FaqCategoryId;
  fr: string;
  en: string;
};

export type FaqItem = {
  id: string;
  categoryId: FaqCategoryId;
  tags: readonly string[];
  fr: { question: string; answer: string };
  en: { question: string; answer: string };
};

export const faqDisclaimer: Record<Language, string> = {
  fr: "Application indépendante de préparation. Non affiliée au MINEDU-NC ni à l'Inspection Générale.",
  en: "Independent exam-preparation app. Not affiliated with MINEDU-NC or the Inspection Générale.",
};

export const faqCategories: readonly FaqCategory[] = [
  {
    id: "deroulement_calendrier",
    fr: "Déroulement et calendrier",
    en: "Procedure and calendar",
  },
  {
    id: "resultats_diplomes",
    fr: "Résultats et diplômes",
    en: "Results and diplomas",
  },
  {
    id: "revisions_items",
    fr: "Révisions et items",
    en: "Revision and items",
  },
];

export const faqItems: readonly FaqItem[] = [
  {
    id: "faq-001",
    categoryId: "deroulement_calendrier",
    tags: [
      "epreuve-preliminaire",
      "hors-session",
      "session-ordinaire",
      "calendrier",
    ],
    fr: {
      question:
        "Quelles sont les différentes étapes de l'Examen d'État (EXETAT) ?",
      answer:
        "L'évaluation comporte l'épreuve préliminaire, puis la hors-session (dissertation, épreuves traditionnelles, oraux de français et d'anglais, pratique professionnelle) en mai, suivie de la session ordinaire de 4 jours d'épreuves écrites sous forme d'items à choix multiples en juin.",
    },
    en: {
      question: "What are the different stages of the State Exam (EXETAT)?",
      answer:
        "The assessment includes the preliminary exam, then the hors-session (dissertation, traditional exams, French and English orals, professional practice) in May, followed by the ordinary session of 4 days of written multiple-choice exams in June.",
    },
  },
  {
    id: "faq-002",
    categoryId: "deroulement_calendrier",
    tags: ["notation", "grille", "qcm"],
    fr: {
      question: "Comment fonctionne le système de notation des items ?",
      answer:
        "Chaque question propose généralement cinq choix de réponse (de A à E). Le candidat noircit une seule case par question sur une grille officielle lue par scanner optique.",
    },
    en: {
      question: "How does the item scoring system work?",
      answer:
        "Each question usually offers five answer choices (A to E). The candidate fills in only one box per question on an official sheet read by an optical scanner.",
    },
  },
  {
    id: "faq-003",
    categoryId: "deroulement_calendrier",
    tags: ["copie", "consignes", "erreur"],
    fr: {
      question: "Que faire en cas d'erreur de remplissage sur la copie ?",
      answer:
        "Il est recommandé de repérer d'abord ses réponses au crayon léger avant de noircir définitivement, afin d'éviter les ratures. Chaque candidat ne reçoit qu'une seule copie officielle non remplaçable.",
    },
    en: {
      question: "What should I do if I make a mistake on the answer sheet?",
      answer:
        "It is recommended to first mark answers lightly in pencil before filling them in permanently, to avoid crossing out. Each candidate receives only one official sheet, which cannot be replaced.",
    },
  },
  {
    id: "faq-004",
    categoryId: "deroulement_calendrier",
    tags: ["tronc-commun", "matieres", "options"],
    fr: {
      question: "Quelles sont les matières du tronc commun ?",
      answer:
        "Toutes les options passent des épreuves de français, mathématiques, culture générale, anglais, éducation civique et morale, et éducation à la vie, en plus des branches propres à chaque filière.",
    },
    en: {
      question: "What are the common-core subjects?",
      answer:
        "All options take exams in French, mathematics, general knowledge, English, civic and moral education, and education for life, plus the subjects specific to each track.",
    },
  },
  {
    id: "faq-005",
    categoryId: "resultats_diplomes",
    tags: ["resultats", "ussd", "code-eleve"],
    fr: {
      question: "Comment vérifier ses résultats dès la proclamation ?",
      answer:
        "La consultation s'effectue via les codes USSD, SMS ou WhatsApp des opérateurs mobiles avec le code élève à 14 chiffres (*42202*Code# sur Vodacom, *4040*1*Code# sur Orange, *4122*Code# sur Airtel, *41400*Code# sur Africell) ou sur le portail du MINEDU-NC (https://gouv.cd).",
    },
    en: {
      question: "How can I check my results as soon as they are announced?",
      answer:
        "Results can be checked via USSD, SMS or WhatsApp codes from mobile operators using the 14-digit student code (*42202*Code# on Vodacom, *4040*1*Code# on Orange, *4122*Code# on Airtel, *41400*Code# on Africell) or on the MINEDU-NC portal (https://gouv.cd).",
    },
  },
  {
    id: "faq-006",
    categoryId: "resultats_diplomes",
    tags: ["pourcentage", "reussite", "seuil"],
    fr: {
      question: "Quel est le pourcentage minimum pour réussir ?",
      answer:
        "Le seuil de réussite est fixé à 50 %. En dessous de cette moyenne, le candidat est ajourné.",
    },
    en: {
      question: "What is the minimum percentage to pass?",
      answer:
        "The pass mark is 50%. Below this average, the candidate does not pass.",
    },
  },
  {
    id: "faq-007",
    categoryId: "resultats_diplomes",
    tags: ["rattrapage", "session-speciale"],
    fr: {
      question: "Existe-t-il une session de rattrapage ?",
      answer:
        "Oui, une session spéciale est prévue pour les candidats régulièrement inscrits empêchés pour cas de force majeure ou n'ayant pas atteint la moyenne requise, selon les dispositions ministérielles de l'année.",
    },
    en: {
      question: "Is there a resit session?",
      answer:
        "Yes, a special session is planned for regularly registered candidates who were prevented by force majeure or who did not reach the required average, according to the ministry's provisions for that year.",
    },
  },
  {
    id: "faq-008",
    categoryId: "resultats_diplomes",
    tags: ["diplome", "authentification", "inspection-generale"],
    fr: {
      question: "Comment authentifier ou récupérer son diplôme d'État ?",
      answer:
        "Le suivi et l'authentification des diplômes s'effectuent auprès de l'Inspection Générale ou sur le portail officiel du MINEDU-NC (https://gouv.cd).",
    },
    en: {
      question: "How can I authenticate or collect my state diploma?",
      answer:
        "Diploma tracking and authentication are handled by the Inspection Générale or on the official MINEDU-NC portal (https://gouv.cd).",
    },
  },
  {
    id: "faq-009",
    categoryId: "revisions_items",
    tags: ["culture-generale", "civisme", "provinces"],
    fr: {
      question:
        "Quels thèmes reviennent le plus en culture générale et civisme ?",
      answer:
        "Les questions portent fréquemment sur l'indépendance (30 juin 1960), les institutions de la République, les chefs-lieux des 26 provinces, l'hydrographie (fleuve Congo) et les organisations internationales (ONU, UA, SADC, EAC).",
    },
    en: {
      question: "Which topics come up most in general knowledge and civics?",
      answer:
        "Questions frequently cover independence (30 June 1960), the institutions of the Republic, the capitals of the 26 provinces, hydrography (the Congo River) and international organisations (UN, AU, SADC, EAC).",
    },
  },
  {
    id: "faq-010",
    categoryId: "revisions_items",
    tags: ["francais", "grammaire", "litterature"],
    fr: {
      question: "Quelles notions de français faut-il maîtriser en priorité ?",
      answer:
        "L'accord du participe passé (notamment avec l'auxiliaire avoir), les figures de style (métaphore, comparaison, hyperbole), la nature et la fonction des mots, ainsi que les auteurs congolais et africains.",
    },
    en: {
      question: "Which French concepts should I master first?",
      answer:
        "Past participle agreement (especially with the auxiliary avoir), figures of speech (metaphor, simile, hyperbole), the nature and function of words, and Congolese and African authors.",
    },
  },
  {
    id: "faq-011",
    categoryId: "revisions_items",
    tags: ["pedagogie", "commerciale", "scientifique"],
    fr: {
      question: "Quels sujets dominent dans les branches d'option ?",
      answer:
        "En Pédagogie : définitions de la didactique et fonctions de l'école. En Commerciale et Gestion : calcul du résultat net et contrats commerciaux. En Scientifique : lois de la physique (loi d'Ohm, vitesse), anatomie et fonctions intégrales.",
    },
    en: {
      question: "Which topics dominate in option subjects?",
      answer:
        "In Education: definitions of didactics and the functions of school. In Business and Management: calculating net profit and commercial contracts. In Science: physics laws (Ohm's law, speed), anatomy and integral functions.",
    },
  },
  {
    id: "faq-012",
    categoryId: "deroulement_calendrier",
    tags: ["calendrier-2027", "exetat-2027", "dates-exetat", "edu-nc"],
    fr: {
      question: "Quel est le calendrier officiel de l'EXETAT 2027 en RDC ?",
      answer:
        "Pour la session 2027 prévue par le ministère EDU-NC : l'épreuve préliminaire a lieu le samedi 13 février 2027. La hors-session comprend la dissertation (lundi 3 mai 2027), les épreuves traditionnelles des options techniques (mardi 4 mai 2027), les oraux de français et d'anglais (du mercredi 5 au samedi 8 mai 2027) et la pratique professionnelle (du lundi 10 au mardi 18 mai 2027). La session ordinaire se déroule du lundi 21 au jeudi 24 juin 2027.",
    },
    en: {
      question: "What is the official EXETAT 2027 calendar in the DRC?",
      answer:
        "For the 2027 session planned by the ministry EDU-NC: the preliminary exam takes place on Saturday 13 February 2027. The hors-session includes the dissertation (Monday 3 May 2027), traditional exams for technical options (Tuesday 4 May 2027), French and English orals (Wednesday 5 to Saturday 8 May 2027) and professional practice (Monday 10 to Tuesday 18 May 2027). The ordinary session runs from Monday 21 to Thursday 24 June 2027.",
    },
  },
  {
    id: "faq-013",
    categoryId: "revisions_items",
    tags: ["items-rdc", "journal-exetat", "items-corriges", "archives-exetat"],
    fr: {
      question:
        "Où trouver des items EXETAT RDC et des journaux d'items corrigés ?",
      answer:
        "Les items EXETAT RDC et les journaux des éditions précédentes se trouvent dans les cahiers d'items imprimés vendus en librairie scolaire ou partagés par les écoles, ainsi que sur des plateformes éducatives de révision en ligne et hors ligne classées par option et par année.",
    },
    en: {
      question:
        "Where can I find EXETAT RDC items and corrected item journals?",
      answer:
        "EXETAT RDC items and journals from previous editions can be found in printed item booklets sold in school bookshops or shared by schools, as well as on online and offline educational revision platforms organised by option and year.",
    },
  },
  {
    id: "faq-014",
    categoryId: "revisions_items",
    tags: [
      "acceder-journal-exetat",
      "journal-items",
      "revision-exetat",
      "qcm-rdc",
    ],
    fr: {
      question: "Comment accéder au journal EXETAT pour réviser efficacement ?",
      answer:
        "Pour accéder au journal EXETAT, sélectionnez d'abord votre option (Pédagogie, Scientifique, Commerciale et Gestion, Littéraire ou Technique) et l'année souhaitée dans une bibliothèque d'items numérique ou un recueil papier, puis entraînez-vous en conditions réelles avant de comparer vos choix (A à E) au corrigé.",
    },
    en: {
      question: "How can I access the EXETAT journal to revise effectively?",
      answer:
        "To access the EXETAT journal, first select your option (Education, Science, Business and Management, Literary or Technical) and the desired year in a digital item library or paper collection, then practise under real conditions before comparing your choices (A to E) with the answer key.",
    },
  },
];

export function faqItemsForCategory(categoryId: FaqCategoryId) {
  return faqItems.filter((item) => item.categoryId === categoryId);
}

export function faqJsonLdEntities(lang: Language) {
  return faqItems.map((item) => ({
    "@type": "Question" as const,
    name: item[lang].question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text: item[lang].answer,
    },
  }));
}
