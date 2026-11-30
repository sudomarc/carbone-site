export const siteConfig = {
  name: "CARBONE",
  description:
    "CARBONE est un collectif technologique indépendant qui conçoit des produits numériques et mène des collaborations ciblées.",
  tagline:
    "Nous imaginons, concevons et développons des produits numériques utiles, avec une approche pragmatique et exigeante.",
  url: "https://carbone.group",
  ogImage: "/opengraph-image",
  contacts: {
    whatsapp: [
      {
        label: "WhatsApp — Contact 1",
        display: "+224 628 06 94 79",
        href: "https://wa.me/224628069479",
      },
      {
        label: "WhatsApp — Contact 2",
        display: "+224 613 89 21 46",
        href: "https://wa.me/224613892146",
      },
    ],
    email: [
      {
        label: "Email — Lucien",
        address: "luciengbamou1@gmail.com",
        href: "mailto:luciengbamou1@gmail.com",
      },
      {
        label: "Email — Elom",
        address: "elom.karl.patrick@gmail.com",
        href: "mailto:elom.karl.patrick@gmail.com",
      },
    ],
  },
};

export const projects = [
  {
    id: "univia",
    mark: "U",
    number: "01",
    name: "UNIVIA",
    category: "Éducation",
    tagline: "Le suivi des présences scolaires, pensé pour le terrain.",
    description:
      "UNIVIA permet aux établissements d'enregistrer les présences par cours à partir de cartes QR, puis de consulter les résultats dans un espace réservé à la direction.",
    highlights: [
      "Tableau de bord web pour l'administration",
      "Scanner PWA avec fonctionnement hors ligne",
      "Application mobile et synchronisation différée",
    ],
    technologies: ["Next.js", "React Native", "Expo", "Supabase", "PostgreSQL"],
  },
  {
    id: "bamanashop",
    mark: "B",
    number: "02",
    name: "BamanaShop",
    category: "Commerce numérique",
    tagline: "Une marketplace généraliste pensée pour Conakry.",
    description:
      "BamanaShop organise l'expérience d'achat et de vente autour de trois espaces complémentaires : client, vendeur/livreur et administration, avec des parcours adaptés au commerce local.",
    highlights: [
      "Application client pour découvrir et commander",
      "Espace professionnel pour vendeurs et livreurs",
      "Administration, commandes et suivi opérationnel",
    ],
    technologies: ["React Native", "Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
];

export const values = [
  {
    id: "usefulness",
    number: "01",
    title: "Partir des usages",
    description:
      "Nous cherchons d'abord à comprendre le problème, les personnes concernées et les contraintes du terrain avant de choisir une solution.",
  },
  {
    id: "engineering",
    number: "02",
    title: "Soigner l'exécution",
    description:
      "Architecture, expérience utilisateur, fiabilité et sécurité font partie du produit. La qualité ne se limite pas à l'interface.",
  },
  {
    id: "pragmatism",
    number: "03",
    title: "Rester pragmatiques",
    description:
      "Nous privilégions les choix utiles et maintenables. Les outils servent le projet ; ils ne deviennent pas une fin en soi.",
  },
  {
    id: "collaboration",
    number: "04",
    title: "Collaborer avec méthode",
    description:
      "Nous avançons avec des objectifs clairs, des responsabilités définies et une communication directe tout au long du travail.",
  },
];

export const collaborationModes = [
  {
    id: "project",
    number: "01",
    title: "Développer un projet",
    description:
      "Une idée, un besoin métier ou un produit à construire ? Présentez-nous le contexte, les utilisateurs concernés et le résultat attendu.",
    cta: "Présenter un projet",
  },
  {
    id: "partnership",
    number: "02",
    title: "Construire un partenariat",
    description:
      "Nous échangeons avec des équipes, établissements et organisations qui souhaitent conduire une initiative technologique concrète.",
    cta: "Parler d'un partenariat",
  },
  {
    id: "exchange",
    number: "03",
    title: "Échanger sur une idée",
    description:
      "Une question technique ou une piste de collaboration mérite parfois une première conversation pour en clarifier le potentiel.",
    cta: "Prendre contact",
  },
];
