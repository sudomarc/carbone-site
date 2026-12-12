export type ServicePageData = {
  slug: string;
  title: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: { question: string; answer: string }[];
  relatedLinks?: { label: string; href: string }[];
};

export const servicePages: ServicePageData[] = [
  {
    slug: "creation-sites-web",
    title: "Création de site internet à Conakry",
    shortDescription:
      "Sites vitrines, sites institutionnels, boutiques en ligne et parcours de réservation.",
    seoTitle: "Création de site internet à Conakry, Guinée — agence web CARBONE",
    seoDescription:
      "Vous cherchez une agence web ou un développeur web à Conakry ? CARBONE crée des sites internet vitrines, e-commerce et de réservation en Guinée pour hôtels, immobilier, écoles, commerces, entreprises et particuliers. Devis après brief, site mobile et prêt pour Google.",
    intro:
      "Vous cherchez quelqu’un pour créer le site internet de votre activité à Conakry ou ailleurs en Guinée ? CARBONE, studio de développement basé à Conakry, conçoit des sites vitrines, institutionnels, e-commerce et de réservation pour les entreprises, commerces, hôtels, agences immobilières, écoles et particuliers. Un visiteur doit comprendre rapidement ce que vous faites, vous trouver sur Google et savoir comment vous contacter.",
    sections: [
      {
        heading: "Structurer le site avant de dessiner les pages",
        paragraphs: [
          "Nous partons de votre offre et des questions que se posent vos visiteurs. Nous en déduisons les pages à créer, l’ordre des informations et les actions à rendre visibles.",
          "La navigation doit permettre de trouver une information, de consulter une offre ou de vous contacter sans chercher où cliquer.",
        ],
        bullets: [
          "Sites vitrines et institutionnels pour présenter une organisation, une marque ou des services",
          "Sites e-commerce avec catalogue, panier et parcours de commande selon le périmètre retenu",
          "Sites de réservation, de prise de rendez-vous ou de demande de devis",
          "Pages de présentation, portfolio, actualités et formulaires de contact",
        ],
      },
      {
        heading: "Ajouter les fonctions dont le site a besoin",
        paragraphs: [
          "Catalogue, formulaires avancés, espace client, gestion de contenu, multilingue, réservation ou connexion à vos outils : chaque fonction est évaluée selon son utilité, son coût et sa faisabilité avant d’être incluse au devis.",
        ],
      },
      {
        heading: "Préparer le référencement dès la conception",
        paragraphs: [
          "Nous travaillons les titres, les descriptions, les liens internes, les données structurées et les règles d’indexation. L’affichage mobile, l’accessibilité et les performances sont aussi vérifiés.",
          "Ces fondations facilitent l’exploration et la compréhension du site, mais elles ne garantissent ni une position précise sur Google ni une apparition automatique dans les réponses des assistants IA.",
        ],
      },
      {
        heading: "Un site pensé pour vos clients en Guinée",
        paragraphs: [
          "La plupart de vos clients vous découvriront sur un téléphone, souvent depuis une recherche Google du type « hôtel à Conakry », « agence immobilière Guinée » ou « école près de chez moi ». Le site doit donc charger vite, afficher clairement vos services, vos coordonnées et un moyen simple de demander un devis ou une réservation.",
          "Nous travaillons avec des clients à Conakry et dans toute la Guinée, à distance ou en échange direct selon le projet. Le contenu est rédigé dans les mots de vos clients, pas dans le jargon technique.",
        ],
        bullets: [
          "Hôtels et hébergements : chambres, services, photos et demande de réservation",
          "Agences immobilières : biens à vendre ou à louer, fiches détaillées et demandes de visite",
          "Écoles et établissements : formations, admissions, actualités et contact",
          "Commerces et entreprises : services, catalogue, devis et coordonnées visibles",
          "Particuliers et indépendants : portfolio, présentation et formulaire de contact",
        ],
      },
      {
        heading: "Prix, délais et déroulement, sans surprise",
        paragraphs: [
          "Le prix d’un site internet dépend du nombre de pages, des fonctions (catalogue, réservation, paiement, espace client), des contenus à produire et des intégrations. Nous ne donnons donc pas de prix ferme sans brief : la page Parlons projet présente des formules de référence en francs guinéens, puis le devis écrit fixe le périmètre, le montant et les délais avant tout engagement.",
          "Le déroulement est simple : brief et périmètre, proposition et devis, conception des pages, développement, vérification avec vous, mise en ligne, puis maintenance si vous la choisissez. Chaque étape et chaque exclusion sont écrites dans le devis.",
        ],
      },
      {
        heading: "Rassembler les contenus utiles",
        paragraphs: [
          "Rassemblez votre présentation, les offres à montrer, les textes et visuels disponibles ainsi que quelques sites de référence. Vous n’avez pas encore tout défini ? Nous pouvons préciser le périmètre avec vous.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pouvez-vous créer un site vitrine ou une boutique en ligne ?",
        answer:
          "Oui. Nous pouvons réaliser un site vitrine, institutionnel, un catalogue, une boutique en ligne ou un parcours de réservation. Les fonctions sont précisées dans le brief.",
      },
      {
        question: "Le site sera-t-il adapté aux téléphones ?",
        answer:
          "Oui. Les pages sont adaptées aux mobiles, tablettes et ordinateurs. Les textes, menus et actions doivent rester lisibles et utilisables sur chaque format.",
      },
      {
        question: "Combien coûte la création d’un site internet à Conakry ?",
        answer:
          "Cela dépend du périmètre : nombre de pages, fonctions, contenus et intégrations. Les formules de référence en francs guinéens sont sur la page Parlons projet ; le devis écrit, après le brief, fixe le prix exact avant tout engagement. Aucun prix ferme n’est promis sans étude du besoin.",
      },
      {
        question: "En combien de temps mon site peut-il être en ligne ?",
        answer:
          "Le délai dépend de la taille du site et de la disponibilité de vos contenus. Il est indiqué dans le devis, avec les étapes et les jalons. Un premier périmètre simple et bien défini avance toujours plus vite qu’un projet qui change en cours de route.",
      },
      {
        question: "Travaillez-vous uniquement à Conakry ?",
        answer:
          "CARBONE est basé à Conakry et travaille avec des clients dans toute la Guinée. Les échanges peuvent se faire à distance ; l’essentiel est un brief clair et des contenus partagés à temps.",
      },
      {
        question: "Mon site apparaîtra-t-il sur Google ?",
        answer:
          "Nous préparons les fondations : titres et descriptions, structure des pages, liens internes, données structurées, sitemap et affichage mobile. Google décide ensuite de l’indexation et du classement ; aucun prestataire ne peut garantir une première position. Une fiche Google Business à jour aide aussi pour les recherches locales du type « près de Conakry ».",
      },
    ],
    relatedLinks: [
      { label: "Voir les formules et demander un devis", href: "/parlons-projet/#offres" },
      { label: "Questions fréquentes : prix, délais, paiement", href: "/faq/" },
      { label: "Lire le blog CARBONE", href: "https://blog.carbone-tech.online/" },
      { label: "Contacter CARBONE", href: "/contact/" },
    ],
  },
  {
    slug: "applications-web-mobiles",
    title: "Applications web et mobiles",
    shortDescription:
      "Applications web ou mobiles, espaces utilisateurs et outils adaptés à des processus précis.",
    seoTitle: "Développement d’applications web et mobiles en Guinée",
    seoDescription:
      "Développement d’applications web et mobiles en Guinée : comptes, rôles, tableaux de bord et outils métier pour entreprises, écoles et organisations.",
    intro:
      "Une application devient utile lorsqu’un site public ne suffit plus à gérer des comptes, des données ou des opérations. CARBONE définit le périmètre, conçoit les parcours et développe l’application pour les plateformes retenues.",
    sections: [
      {
        heading: "Définir les tâches avant les écrans",
        paragraphs: [
          "Nous identifions les profils concernés, les tâches à effectuer et les règles à respecter. Ce travail détermine les écrans, les parcours, les droits d’accès et les données à conserver.",
          "Nous gardons les fonctions qui répondent à ces tâches. Le reste peut attendre une version ultérieure.",
        ],
      },
      {
        heading: "Des fonctions liées à votre activité",
        paragraphs: [
          "Les fonctions retenues dépendent du service à rendre et des règles de votre activité. Le brief permet de séparer les besoins indispensables des options.",
        ],
        bullets: [
          "Création de comptes, authentification, profils et permissions",
          "Tableaux de bord et espaces d’administration",
          "Notifications, messagerie et échanges entre utilisateurs",
          "Paiements, abonnements ou réservations lorsque le service le nécessite",
          "Cartes, géolocalisation, QR codes, rapports et exports de données",
        ],
      },
      {
        heading: "Choisir les plateformes de lancement",
        paragraphs: [
          "Nous décidons avec vous si l’application doit fonctionner sur le web, Android, iOS ou plusieurs plateformes. Le choix dépend des utilisateurs, des fonctions nécessaires, du budget et des contraintes techniques.",
          "Les écrans et les interactions sont ensuite conçus pour les formats retenus.",
        ],
      },
      {
        heading: "Livrer un premier périmètre vérifiable",
        paragraphs: [
          "Le développement suit le périmètre validé. Avant la mise en service, nous vérifions les parcours et les fonctions convenus. La maintenance et les évolutions éventuelles sont définies séparément.",
        ],
      },
    ],
    faqs: [
      {
        question: "Une application peut-elle fonctionner sur le web et sur Android ?",
        answer:
          "Oui. Le périmètre peut couvrir le web, Android, iOS ou plusieurs plateformes. Nous faisons ce choix selon les utilisateurs, les fonctions attendues et les contraintes du projet.",
      },
      {
        question: "Faut-il connaître toutes les fonctionnalités avant de vous contacter ?",
        answer:
          "Non. Expliquez le problème à résoudre et les fonctions que vous imaginez. Nous préciserons le périmètre avec vous.",
      },
    ],
  },
  {
    slug: "plateformes-metier-automatisation",
    title: "Plateformes métier et automatisation",
    shortDescription:
      "Outils de gestion, espaces multi-utilisateurs et échanges entre vos logiciels.",
    seoTitle: "Plateformes métier et automatisation en Guinée",
    seoDescription:
      "Plateformes métier et automatisations pour organiser les opérations, les données et les échanges entre logiciels.",
    intro:
      "Fichiers dispersés, doubles saisies, validations par e-mail : ces tâches prennent du temps et compliquent le suivi. Une plateforme métier ou une automatisation peut réunir les étapes utiles. Nous commençons par examiner le processus actuel.",
    sections: [
      {
        heading: "Rassembler les informations utiles au travail",
        paragraphs: [
          "Nous définissons qui intervient, quelles informations chaque personne doit voir et quelles actions nécessitent une validation. La plateforme est organisée autour de ces règles.",
          "Selon le besoin, l’outil peut réunir des tableaux de bord, des formulaires, une administration, des rapports et un historique des opérations.",
        ],
      },
      {
        heading: "Faire communiquer vos outils",
        paragraphs: [
          "Une plateforme peut échanger avec vos outils de paiement, de messagerie, de facturation ou de gestion commerciale. Avant de prévoir une connexion, nous vérifions les API disponibles, les autorisations et les contraintes du fournisseur.",
        ],
        bullets: [
          "Synchronisation ou transfert de données entre services",
          "Automatisation de tâches répétitives et notifications",
          "Connexion à des API et outils tiers",
          "Gestion des rôles, permissions et étapes de validation",
        ],
      },
      {
        heading: "Automatiser sans perdre le contrôle",
        paragraphs: [
          "Chaque automatisation doit préciser ce qui la déclenche, quelles données elle utilise, ce qu’elle modifie et comment traiter une erreur. Une décision qui demande un contrôle humain ne doit pas disparaître derrière un automatisme.",
          "Nous examinons aussi les exceptions et les étapes qui ne peuvent pas être automatisées.",
        ],
      },
      {
        heading: "Commencer par une opération précise",
        paragraphs: [
          "La première version peut traiter un processus prioritaire. Une fois utilisé, il sera plus simple de décider quelles autres opérations méritent d’être ajoutées.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pouvez-vous connecter nos logiciels actuels ?",
        answer:
          "C’est possible lorsque les logiciels proposent une API ou un autre moyen d’échange fiable. Nous devons d’abord connaître les outils, les données concernées et les autorisations disponibles.",
      },
      {
        question: "Une plateforme métier doit-elle tout gérer dès le départ ?",
        answer:
          "Non. Il est souvent préférable de commencer par une opération précise, puis d’ajouter des fonctions après les premiers retours.",
      },
    ],
  },
  {
    slug: "refonte-maintenance-audit",
    title: "Refonte, maintenance et audit",
    shortDescription:
      "Audit, corrections, performances et refonte de sites ou d’applications existants.",
    seoTitle: "Refonte, audit et maintenance de site web en Guinée",
    seoDescription:
      "Diagnostic et amélioration de sites ou d’applications : affichage mobile, performances, corrections, maintenance et bases techniques du référencement.",
    intro:
      "Votre site s’affiche mal sur mobile, une fonction ne répond plus ou les contenus ne correspondent plus à votre activité ? Nous examinons l’existant avant de recommander des corrections, une maintenance ou une refonte.",
    sections: [
      {
        heading: "Comprendre les problèmes rencontrés",
        paragraphs: [
          "Nous examinons les problèmes signalés, les parcours concernés, les erreurs, les performances et l’état des dépendances. L’analyse tient compte de l’hébergement et des accès disponibles.",
          "L’analyse distingue les corrections à traiter, les améliorations possibles et les changements qui demandent une refonte.",
        ],
      },
      {
        heading: "Corriger ce qui gêne les utilisateurs",
        paragraphs: [
          "Selon le diagnostic et les accès disponibles, l’intervention peut concerner l’interface, les parcours, l’affichage mobile, les performances, les bugs ou les mises à jour techniques.",
        ],
        bullets: [
          "Diagnostic des problèmes d’affichage et de navigation",
          "Optimisation des ressources et des temps de chargement",
          "Corrections, mises à jour et évolutions fonctionnelles",
          "Amélioration de la structure HTML, des métadonnées et de l’indexabilité",
          "Préparation d’une refonte en conservant les URL utiles lorsque cela est possible",
        ],
      },
      {
        heading: "Préserver le référencement lors d’une refonte",
        paragraphs: [
          "Avant une refonte, nous recensons les pages à conserver, les URL déjà indexées et les contenus qui reçoivent du trafic. Les changements d’adresse doivent être accompagnés de redirections lorsque l’hébergement le permet.",
          "Les nouvelles pages doivent garder des titres, descriptions, liens internes et règles d’indexation cohérents. Ces précautions réduisent les erreurs techniques, sans garantir le maintien d’une position dans les résultats.",
        ],
      },
      {
        heading: "Préparer une intervention utile",
        paragraphs: [
          "Pour commencer, indiquez l’adresse du site ou de l’application, les problèmes observés, les changements souhaités et les contraintes d’accès. Ne transmettez jamais de mot de passe dans le formulaire : les modalités d’accès doivent être organisées séparément et de manière sécurisée.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pouvez-vous travailler sur un site déjà existant ?",
        answer:
          "Oui. Indiquez l’adresse du site, les problèmes rencontrés et les changements souhaités. Nous examinerons le contexte avant de confirmer le périmètre d’intervention.",
      },
      {
        question: "Une refonte peut-elle faire perdre le référencement actuel ?",
        answer:
          "Oui, une refonte mal préparée peut modifier la visibilité des pages. Il faut recenser les URL, conserver les contenus utiles, prévoir les redirections et vérifier le sitemap avant la mise en ligne.",
      },
    ],
  },
];

export const frequentlyAskedQuestions = [
  {
    question: "Quels projets pouvez-vous confier à CARBONE ?",
    answer:
      "Sites vitrines et e-commerce, applications web ou mobiles, plateformes métier, automatisations, refonte et maintenance : les quatre pages de prestations détaillent les interventions possibles.",
  },
  {
    question: "Quelles sont les étapes d’un projet ?",
    answer:
      "Nous commençons par le brief et le périmètre. Après la conception des parcours et des interfaces, nous développons les fonctions retenues, les vérifions, puis préparons la mise en ligne. La maintenance fait l’objet d’un accord distinct.",
  },
  {
    question: "Comment est établi le devis ?",
    answer:
      "Sur la page Parlons projet, choisissez une formule ou l’option de discussion du prix. Le devis tient ensuite compte du périmètre, des contenus, des intégrations et des contraintes du projet.",
  },
  {
    question: "CARBONE est-il une agence web à Conakry ?",
    answer:
      "CARBONE est un studio de développement basé à Conakry, en Guinée. Il crée des sites internet et des applications pour des clients à Conakry et dans toute la Guinée : entreprises, commerces, hôtels, agences immobilières, écoles et particuliers.",
  },
  {
    question: "Pouvez-vous garantir une position sur Google ?",
    answer:
      "Non. Nous pouvons préparer les aspects techniques et éditoriaux du site, mais Google décide de l’exploration, de l’indexation et du classement. Aucun prestataire ne peut garantir une position précise.",
  },
];
