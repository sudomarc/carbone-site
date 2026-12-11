export const siteConfig = {
  name: "CARBONE",
  description: "Studio technologique indépendant. Sites web, applications et plateformes métier.",
  tagline: "Des sites, applications et outils métier construits autour de votre activité.",
  url: "https://carbone-tech.online",
  githubUrl: "https://github.com/sudomarc",
};

// Accent colors and abstract motifs are portfolio treatments, not official brand assets.
export const projects = [
  {
    id: "univia",
    name: "UNIVIA",
    tagline: "La gestion administrative et pédagogique réunie dans une plateforme.",
    description: "Une plateforme qui réunit les opérations administratives et pédagogiques d’un établissement d’enseignement supérieur.",
    category: "Éducation",
    website: "https://univia.page.gd/",
    featured: true,
    accent: "#79b9d4",
    surface: "#102b3b",
    foreground: "#f1f8fb",
    motif: "campus",
    monogram: "U",
  },
  {
    id: "melangeur",
    name: "MÉLANGEUR",
    tagline: "Un site web interactif autour de l’univers de l’artiste.",
    description: "Un site accessible depuis le navigateur, avec une expérience interactive dédiée à l’artiste.",
    category: "Expérience web",
    website: "https://melangeuroff.onrender.com/",
    featured: true,
    accent: "#e5b46c",
    surface: "#342417",
    foreground: "#fff8ed",
    motif: "blend",
    monogram: "M",
  },
  {
    id: "crazycook",
    name: "CrazyCook",
    tagline: "La carte et les commandes en ligne sur un même site.",
    description: "Un site de restauration qui réunit la carte, la galerie, le panier et la commande en ligne.",
    category: "Restauration",
    website: "https://sudomarc.github.io/CrazyCook/index.html",
    featured: true,
    accent: "#f18b72",
    surface: "#3c201d",
    foreground: "#fff5ef",
    motif: "cook",
    monogram: "C",
  },
  {
    id: "nova",
    name: "Nova Agency",
    tagline: "Le site vitrine d’une agence de communication.",
    description: "Un site qui présente les activités de l’agence en communication, publicité et accompagnement des talents.",
    category: "Communication",
    website: "https://sudomarc.github.io/nova-web/index.html",
    featured: true,
    accent: "#b5a8e8",
    surface: "#28223f",
    foreground: "#f8f5ff",
    motif: "signal",
    monogram: "N",
  },
];

export const values = [
  {
    id: "understanding",
    title: "Partir des usages",
    description: "Qui utilisera le produit, pour faire quoi et dans quelles conditions ? Nous commençons par ces questions.",
  },
  {
    id: "engineering",
    title: "Choisir le bon périmètre",
    description: "Nous retenons les fonctions utiles et écartons celles qui ajoutent du coût sans répondre au besoin.",
  },
  {
    id: "evolution",
    title: "Préparer la suite",
    description: "L’architecture doit permettre au produit de changer sans obliger à tout reconstruire.",
  },
];

export const serviceStages = [
  {
    id: "discovery",
    title: "Cadrage",
    description: "Public concerné, besoin et limites du projet.",
  },
  {
    id: "design",
    title: "Conception",
    description: "Architecture des pages, parcours et maquettes.",
  },
  {
    id: "build",
    title: "Développement",
    description: "Développement des fonctions et tests du périmètre.",
  },
  {
    id: "launch",
    title: "Mise en ligne",
    description: "Mise en ligne et organisation du suivi.",
  },
];

export const stats = [
  { label: "Projets présentés", value: "04", note: "réalisations consultables en ligne" },
  { label: "Périmètre", value: "Sur mesure", note: "défini selon le projet" },
  { label: "Méthode", value: "4 étapes", note: "du brief à la mise en ligne" },
  { label: "Depuis", value: "2024", note: "studio indépendant" },
];
