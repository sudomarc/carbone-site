export type PricingAmounts = {
  gnf: number;
  from?: boolean;
};

export type PricingOffer = {
  code: string;
  name: string;
  audience: string;
  summary: string;
  amounts: PricingAmounts;
  features: string[];
};

export const websiteOffers: PricingOffer[] = [
  {
    code: "01",
    name: "CARBONE ONE",
    audience: "Landing page",
    summary: "Une page pour présenter votre activité ou une offre et guider les visiteurs vers une action.",
    amounts: { gnf: 2_500_000 },
    features: [
      "1 page jusqu’à 7 sections",
      "Design adapté à votre activité",
      "Affichage mobile et ordinateur",
      "Contact et appel à l’action",
      "Fondations SEO et mise en ligne",
    ],
  },
  {
    code: "02",
    name: "CARBONE ESSENTIAL",
    audience: "Site vitrine",
    summary: "Jusqu’à quatre pages pour présenter vos services et permettre aux visiteurs de vous contacter.",
    amounts: { gnf: 3_500_000 },
    features: [
      "Jusqu’à 4 pages",
      "Conception UI/UX personnalisée",
      "Formulaire de contact",
      "WhatsApp et Google Maps selon le besoin",
      "SEO on-page de base et mise en ligne",
    ],
  },
  {
    code: "03",
    name: "CARBONE BUSINESS",
    audience: "Site professionnel",
    summary: "Un site jusqu’à huit pages, avec des contenus structurés et les fonctions prévues dans le devis.",
    amounts: { gnf: 6_500_000 },
    features: [
      "Jusqu’à 8 pages",
      "Direction visuelle personnalisée",
      "Animations et interactions adaptées",
      "Blog ou CMS selon le périmètre",
      "Formulaires personnalisés",
      "Analytics, Search Console et optimisation des performances",
    ],
  },
  {
    code: "04",
    name: "CARBONE SIGNATURE",
    audience: "Site premium",
    summary: "Un site étendu, avec une direction visuelle et une architecture définies pour votre marque.",
    amounts: { gnf: 12_000_000, from: true },
    features: [
      "Jusqu’à 15 pages dans le périmètre initial",
      "Direction artistique et UX approfondies",
      "Animations et interactions sur mesure",
      "Architecture de contenu avancée",
      "SEO technique approfondi",
      "Multilingue et fonctionnalités spécifiques selon devis",
    ],
  },
];

export const customOffers: PricingOffer[] = [
  {
    code: "05",
    name: "CARBONE COMMERCE",
    audience: "E-commerce",
    summary: "Une boutique en ligne avec catalogue, commandes et administration des produits.",
    amounts: { gnf: 9_000_000, from: true },
    features: [
      "Catalogue initial jusqu’à 30 produits",
      "Panier et parcours de commande",
      "Administration des produits et commandes",
      "Gestion des stocks selon le périmètre",
      "Paiement en ligne après validation de disponibilité",
    ],
  },
  {
    code: "06",
    name: "CARBONE APPLICATION",
    audience: "Application web",
    summary: "Un premier périmètre applicatif défini selon vos utilisateurs et vos règles métier.",
    amounts: { gnf: 20_000_000, from: true },
    features: [
      "Cadrage fonctionnel et technique",
      "Interface adaptée aux rôles utilisateurs",
      "Développement d’un premier périmètre fonctionnel",
      "Tableaux de bord et gestion des données selon besoin",
      "Tests, documentation de livraison et mise en production",
    ],
  },
];

export const maintenancePlans: PricingOffer[] = [
  {
    code: "CARE_BASIC",
    name: "CARE BASIC",
    audience: "Maintenance mensuelle",
    summary: "Mises à jour, sauvegardes et petites corrections pour garder un site suivi.",
    amounts: { gnf: 300_000 },
    features: [
      "Mises à jour techniques",
      "Sauvegardes et contrôles techniques",
      "Surveillance de base",
      "Jusqu’à 1 heure de modification mineure par mois",
    ],
  },
  {
    code: "CARE_BUSINESS",
    name: "CARE BUSINESS",
    audience: "Maintenance mensuelle",
    summary: "Un suivi technique régulier avec davantage de temps d’intervention.",
    amounts: { gnf: 600_000 },
    features: [
      "Tout le contenu de CARE BASIC",
      "Surveillance renforcée",
      "Assistance prioritaire",
      "Jusqu’à 2 heures de modifications mineures par mois",
      "Rapport périodique",
    ],
  },
  {
    code: "CARE_PREMIUM",
    name: "CARE PREMIUM",
    audience: "Maintenance mensuelle",
    summary: "Un suivi renforcé, avec plus de temps pour les modifications prévues au contrat.",
    amounts: { gnf: 1_200_000 },
    features: [
      "Tout le contenu de CARE BUSINESS",
      "Suivi prioritaire",
      "Jusqu’à 4 heures de modifications mineures par mois",
      "Recommandations de suivi et d’évolution",
    ],
  },
];
