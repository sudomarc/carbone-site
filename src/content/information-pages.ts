export type InformationSection = { heading: string; paragraphs?: string[]; bullets?: string[]; links?: { label: string; href: string }[] };

export type InformationCard = { title: string; description: string; href?: string; linkLabel?: string; price?: string; features?: string[] };

export type InformationAction = { label: string; href: string; style?: "primary" | "secondary" };

export type InformationFaq = { question: string; answer: string };

export type InformationPageData = { slug: string; title: string; description: string; kicker: string; intro: string; notice?: string; updatedAt?: string; sections?: InformationSection[]; cards?: InformationCard[]; faqs?: InformationFaq[]; actions?: InformationAction[] };

export const informationPages: Record<string, InformationPageData> = {
  "a-propos": {
    "slug": "a-propos",
    "title": "À propos de CARBONE",
    "description": "Découvrez l’approche de CARBONE, studio technologique indépendant qui conçoit des sites web, applications et plateformes métier.",
    "kicker": "Le studio",
    "intro": "CARBONE conçoit et développe des produits numériques à partir des usages, des contraintes et des objectifs réels de chaque activité.",
    "actions": [
      {
        "label": "Présenter votre projet",
        "href": "/parlons-projet/",
        "style": "primary"
      },
      {
        "label": "Voir les réalisations",
        "href": "/#projets",
        "style": "secondary"
      }
    ],
    "sections": [
      {
        "heading": "Partir du besoin, pas d’une liste de fonctions",
        "paragraphs": [
          "Un site ou une application doit répondre à une tâche identifiable : présenter une offre, recevoir une demande, vendre, organiser des opérations ou donner accès à un service. Le travail commence par la compréhension de cette tâche et des personnes qui l’effectuent.",
          "Le périmètre est ensuite défini selon les priorités, le budget, les délais et les contraintes techniques."
        ]
      },
      {
        "heading": "Concevoir et développer avec méthode",
        "paragraphs": [
          "Le travail suit quatre étapes : cadrage du besoin, conception des parcours et de l’interface, développement et vérification, puis préparation de la mise en ligne.",
          "Les décisions importantes sont explicitées. Les intégrations, paiements, données et services externes sont retenus après vérification de leur faisabilité et de leurs conditions."
        ]
      },
      {
        "heading": "Des produits qui peuvent évoluer",
        "paragraphs": [
          "CARBONE intervient sur des sites web, des applications web et mobiles, des plateformes métier, des automatisations ainsi que la refonte et la maintenance de produits existants.",
          "Le périmètre livré, les responsabilités, les coûts récurrents et les modalités de suivi sont précisés dans le devis ou le contrat. Aucun résultat commercial, classement SEO ou délai non convenu n’est garanti."
        ]
      }
    ]
  },
  "services": {
    "slug": "services",
    "title": "Services numériques",
    "description": "Création de site internet à Conakry et en Guinée, applications web et mobiles, plateformes métier, automatisation, refonte et maintenance par CARBONE.",
    "kicker": "Ce que nous réalisons",
    "intro": "Choisissez le type de produit ou d’intervention qui correspond à votre besoin. Le périmètre exact est défini avec vous avant tout engagement.",
    "cards": [
      {
        "title": "Création de site internet à Conakry",
        "description": "Sites vitrines, e-commerce et réservation pour hôtels, immobilier, écoles, commerces, entreprises et particuliers en Guinée.",
        "href": "/services/creation-sites-web/",
        "linkLabel": "Découvrir le service"
      },
      {
        "title": "Applications web et mobiles",
        "description": "Applications, comptes utilisateurs, rôles, tableaux de bord et fonctions métier.",
        "href": "/services/applications-web-mobiles/",
        "linkLabel": "Découvrir le service"
      },
      {
        "title": "Plateformes métier et automatisation",
        "description": "Outils de gestion, échanges entre logiciels et automatisation de tâches.",
        "href": "/services/plateformes-metier-automatisation/",
        "linkLabel": "Découvrir le service"
      },
      {
        "title": "Refonte, maintenance et audit",
        "description": "Diagnostic, corrections, performances et évolution de produits existants.",
        "href": "/services/refonte-maintenance-audit/",
        "linkLabel": "Découvrir le service"
      }
    ],
    "sections": [
      {
        "heading": "Un périmètre défini avant le développement",
        "paragraphs": [
          "Chaque demande est examinée selon les utilisateurs concernés, les fonctions utiles, les intégrations nécessaires, les contenus disponibles et les contraintes de mise en service.",
          "Les prestations, exclusions, délais, livrables et conditions de paiement sont ensuite écrits dans une proposition ou un devis."
        ]
      }
    ],
    "actions": [
      {
        "label": "Consulter les formules",
        "href": "/parlons-projet/#offres",
        "style": "primary"
      },
      {
        "label": "Décrire un projet",
        "href": "/parlons-projet/",
        "style": "secondary"
      }
    ]
  },
  "centre-daide": {
    "slug": "centre-daide",
    "title": "Centre d’aide",
    "description": "Informations pratiques pour contacter CARBONE, préparer une demande, comprendre les devis et organiser le suivi d’un projet.",
    "kicker": "Assistance",
    "intro": "Retrouvez les informations utiles avant de contacter le studio. Pour une demande liée à un projet, utilisez le parcours dédié afin de transmettre les éléments nécessaires.",
    "actions": [
      {
        "label": "Démarrer une demande",
        "href": "/parlons-projet/",
        "style": "primary"
      },
      {
        "label": "Consulter la FAQ",
        "href": "/faq/",
        "style": "secondary"
      },
      {
        "label": "Choisir un package (assistant ChatGPT)",
        "href": "https://chatgpt.com/b/carbone-technologies",
        "style": "secondary"
      }
    ],
    "sections": [
      {
        "heading": "Deux assistants, deux rôles",
        "paragraphs": [
          "Pour choisir un package et décrire votre projet, l’assistant officiel Carbone sur ChatGPT vous guide (bouton ci-dessus). Pour le service après-vente, une erreur ou le signalement d’un problème, utilisez le bouton « Support Carbone » en bas à droite du site, ou écrivez à contact@carbone-tech.online. La demande de projet et l’email restent les voies officielles pour obtenir un devis écrit."
        ]
      },
      {
        "heading": "Préparer une demande",
        "paragraphs": [
          "Présentez votre activité, le problème à résoudre, les personnes concernées et le résultat attendu. Vous pouvez ajouter des exemples ou des liens vers un site existant.",
          "Le formulaire permet de choisir une formule ou de demander une discussion du prix. Les informations non disponibles peuvent être précisées ensuite."
        ]
      },
      {
        "heading": "Comprendre un devis",
        "paragraphs": [
          "Le devis décrit le périmètre, les livrables, les délais, les étapes de paiement, les cycles de révision et les éventuels frais externes. Les prix affichés sur la page des formules sont des repères ; le devis accepté fixe les conditions du projet.",
          "Les domaines, hébergements, licences et services tiers sont séparés du prix de création, sauf mention contraire écrite."
        ]
      },
      {
        "heading": "Obtenir de l’aide sur un projet en cours",
        "paragraphs": [
          "Pour une question sur un projet déjà engagé ou un contrat de maintenance, écrivez à l’adresse de contact en indiquant le nom du projet et le sujet de votre demande.",
          "N’envoyez jamais de mot de passe, de clé API, de code d’accès ou de donnée confidentielle dans un formulaire ou un e-mail ordinaire. Les modalités d’accès doivent être convenues séparément."
        ]
      },
      {
        "heading": "Signaler un problème sur le site",
        "paragraphs": [
          "Indiquez la page concernée, l’appareil et le navigateur utilisés, les étapes pour reproduire le problème et, si possible, une capture d’écran sans donnée personnelle sensible."
        ]
      }
    ]
  },
  "faq": {
    "slug": "faq",
    "title": "Questions fréquentes",
    "description": "Réponses aux questions fréquentes sur les projets, les devis, les délais, les prestations et la maintenance de CARBONE.",
    "kicker": "FAQ",
    "intro": "Les réponses ci-dessous donnent le cadre général. Le devis accepté reste la référence pour les conditions d’un projet particulier.",
    "faqs": [
      {
        "question": "Quels types de projets CARBONE réalise-t-il ?",
        "answer": "CARBONE intervient sur des sites vitrines et e-commerce, des applications web ou mobiles, des plateformes métier, des automatisations, ainsi que la refonte, l’audit et la maintenance de produits existants."
      },
      {
        "question": "Comment démarrer un projet ?",
        "answer": "Utilisez la page Parlons projet. Choisissez une formule ou l’option de discussion du prix, puis décrivez votre besoin, les fonctions attendues et les contraintes connues."
      },
      {
        "question": "Comment le prix est-il déterminé ?",
        "answer": "Les prix publics sont des références de départ. Le devis final dépend du périmètre, des contenus, des fonctions, des intégrations, des délais et des coûts externes éventuels."
      },
      {
        "question": "Quelles sont les conditions de paiement ?",
        "answer": "Le cadre commercial de référence prévoit 50 % à la commande, 30 % à un jalon intermédiaire indiqué au devis, puis 20 % avant la livraison définitive. Le devis précise les montants et les échéances applicables."
      },
      {
        "question": "Combien de révisions sont incluses ?",
        "answer": "Deux cycles de révisions consolidées sont prévus dans le périmètre accepté. Les demandes supplémentaires ou les changements de périmètre font l’objet d’un accord et, si nécessaire, d’un devis complémentaire."
      },
      {
        "question": "L’hébergement et le domaine sont-ils compris ?",
        "answer": "Ils sont facturés séparément, sauf mention contraire dans le devis. Le domaine est enregistré au nom du client. Les licences et frais de services tiers sont également identifiés séparément."
      },
      {
        "question": "Proposez-vous un suivi après livraison ?",
        "answer": "Oui. Des formules de maintenance mensuelle CARE BASIC, CARE BUSINESS et CARE PREMIUM sont proposées. Leur contenu et leurs limites sont détaillés sur la page Maintenance et support."
      },
      {
        "question": "Garantissez-vous une position sur Google ?",
        "answer": "Non. CARBONE peut préparer les aspects techniques et éditoriaux du référencement, mais aucun prestataire ne peut garantir une position précise dans les résultats de recherche."
      }
    ],
    "actions": [
      {
        "label": "Consulter les prestations",
        "href": "/services/",
        "style": "secondary"
      },
      {
        "label": "Parlons de votre projet",
        "href": "/parlons-projet/",
        "style": "primary"
      }
    ]
  },
  "contact": {
    "slug": "contact",
    "title": "Contacter CARBONE",
    "description": "Contacter CARBONE à Conakry pour un site internet ou une application en Guinée : présenter un projet ou écrire à contact@carbone-tech.online.",
    "kicker": "Contact",
    "intro": "Pour une nouvelle prestation, utilisez le parcours Parlons projet. Pour découvrir les projets publics du studio, consultez son profil GitHub.",
    "actions": [
      {
        "label": "Présenter un projet",
        "href": "/parlons-projet/",
        "style": "primary"
      },
      {
        "label": "GitHub · @carbonegroup",
        "href": "https://github.com/carbonegroup",
        "style": "secondary"
      },
      {
        "label": "Signaler un problème sur le site",
        "href": "/signaler-un-probleme/",
        "style": "secondary"
      }
    ],
    "sections": [
      {
        "heading": "Demande de projet",
        "paragraphs": [
          "Le formulaire dédié vous permet de choisir une formule ou de discuter du prix, puis de décrire votre besoin. Les champs s’adaptent au type de projet sélectionné."
        ]
      },
      {
        "heading": "Contact direct",
        "paragraphs": [
          "Profil GitHub public : https://github.com/carbonegroup.",
          "Les demandes envoyées par le formulaire sont acheminées par un service externe de réception de formulaires. Évitez d’y transmettre des informations confidentielles ou des identifiants d’accès."
        ]
      },
      {
        "heading": "Suivi et assistance",
        "paragraphs": [
          "Pour un projet déjà engagé, indiquez le nom du projet, le sujet de la demande et les références utiles. Pour signaler un défaut d’affichage ou un lien cassé, consultez la page de signalement."
        ]
      }
    ]
  },
  "signaler-un-probleme": {
    "slug": "signaler-un-probleme",
    "title": "Signaler un problème",
    "description": "Signaler un lien cassé, un défaut d’affichage ou un problème technique sur le site CARBONE.",
    "kicker": "Qualité du site",
    "intro": "Décrivez le problème de manière reproductible afin que CARBONE puisse l’examiner. Cette page est destinée aux problèmes du site, pas aux demandes de devis.",
    "actions": [
      {
        "label": "Parlons projet",
        "href": "/parlons-projet/",
        "style": "secondary"
      },
      {
        "label": "GitHub · @carbonegroup",
        "href": "https://github.com/carbonegroup",
        "style": "secondary"
      }
    ],
    "sections": [
      {
        "heading": "Informations utiles",
        "bullets": [
          "L’adresse de la page concernée.",
          "Le résultat attendu et ce qui s’est réellement passé.",
          "Les étapes pour reproduire le problème.",
          "Le navigateur, l’appareil et le système utilisés.",
          "Une capture d’écran expurgée de toute information personnelle ou confidentielle."
        ],
        "paragraphs": [
          "Le profil GitHub public de CARBONE est accessible à https://github.com/carbonegroup. N’y publiez aucune donnée personnelle ou confidentielle."
        ]
      },
      {
        "heading": "Informations à ne pas transmettre",
        "paragraphs": [
          "Ne joignez pas de mot de passe, de clé API, de code de récupération, de document d’identité ou de données personnelles qui ne sont pas nécessaires au diagnostic. CARBONE ne vous demandera jamais de publier des secrets dans un signalement."
        ]
      },
      {
        "heading": "Autres demandes",
        "paragraphs": [
          "Pour présenter un nouveau projet, utilisez le parcours Parlons projet. Pour une question relative à un contrat ou à une maintenance en cours, utilisez le canal de contact convenu avec CARBONE."
        ]
      }
    ]
  },
  "maintenance-support": {
    "slug": "maintenance-support",
    "title": "Maintenance et support",
    "description": "Maintenance technique et assistance CARBONE CARE pour les sites web et applications après leur livraison.",
    "kicker": "Suivi après livraison",
    "intro": "La maintenance permet de suivre un produit après sa mise en ligne. Les interventions incluses dépendent de la formule et du périmètre convenu par écrit.",
    "cards": [
      {
        "title": "CARE BASIC",
        "description": "Suivi technique essentiel pour un site ou un produit de petite taille.",
        "price": "300 000 GNF / mois",
        "features": [
          "Mises à jour techniques",
          "Sauvegardes et contrôles techniques",
          "Surveillance de base",
          "Jusqu’à 1 heure de modification mineure par mois"
        ]
      },
      {
        "title": "CARE BUSINESS",
        "description": "Suivi régulier avec assistance prioritaire et davantage de temps d’intervention.",
        "price": "600 000 GNF / mois",
        "features": [
          "Tout le contenu de CARE BASIC",
          "Surveillance renforcée",
          "Assistance prioritaire",
          "Jusqu’à 2 heures de modifications mineures par mois",
          "Rapport périodique"
        ]
      },
      {
        "title": "CARE PREMIUM",
        "description": "Suivi renforcé et temps d’intervention étendu selon les priorités convenues.",
        "price": "1 200 000 GNF / mois",
        "features": [
          "Tout le contenu de CARE BUSINESS",
          "Suivi prioritaire",
          "Jusqu’à 4 heures de modifications mineures par mois",
          "Recommandations de suivi et d’évolution"
        ]
      }
    ],
    "sections": [
      {
        "heading": "Ce qui reste hors forfait",
        "paragraphs": [
          "Les nouvelles fonctionnalités, développements, refontes et interventions hors périmètre font l’objet d’un devis distinct. Les heures mensuelles incluses ne sont pas cumulables.",
          "L’hébergement, le domaine, les licences, les frais de plateformes et les services tiers restent séparés, sauf mention contraire dans le contrat."
        ]
      },
      {
        "heading": "Périmètre et modalités d’intervention",
        "paragraphs": [
          "Le contrat précise les produits couverts, les environnements accessibles, les tâches incluses, les exclusions, les délais de réponse, les modalités de sauvegarde, les responsabilités et les conditions de résiliation.",
          "Une formule de maintenance n’équivaut pas à une disponibilité 24 h/24 ni à une garantie d’absence d’incident. Les engagements de service éventuels doivent être inscrits explicitement au contrat."
        ]
      }
    ],
    "actions": [
      {
        "label": "Choisir un forfait de maintenance",
        "href": "/parlons-projet/?carbone_request=maintenance",
        "style": "primary"
      },
      {
        "label": "Poser une question",
        "href": "/contact/",
        "style": "secondary"
      }
    ]
  }
};