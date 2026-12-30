import type { InformationPageData } from "@/content/information-pages";

const updatedAt = "11 décembre 2026";
const companyProfile = "https://github.com/carbonegroup";

export const legalPages: Record<string, InformationPageData> = {
  "mentions-legales": {
    slug: "mentions-legales",
    title: "Mentions légales",
    description: "Informations sur l’éditeur, le fonctionnement et l’hébergement du site CARBONE.",
    kicker: "Informations juridiques",
    updatedAt,
    intro: "Les informations disponibles sur l’éditeur du site CARBONE, son activité et les services qui contribuent à son fonctionnement.",
    notice: "Version provisoire. CARBONE TECHNOLOGIES est un nom commercial utilisé par une activité exercée en nom personnel ; ce n’est pas une société distincte. À la demande de l’exploitant, son nom personnel, son adresse domiciliaire et son adresse e-mail privée ne sont pas publiés. Les coordonnées professionnelles d’identification obligatoires et le responsable de publication restent à formaliser. Cette page ne doit donc pas être considérée comme une notice légale complète.",
    actions: [
      { label: "Profil public CARBONE · @carbonegroup", href: companyProfile, style: "secondary" },
      { label: "Écrire à contact@carbone-tech.online", href: "mailto:contact@carbone-tech.online", style: "primary" },
      { label: "Conditions d’utilisation", href: "/conditions-generales-d-utilisation/", style: "secondary" }
    ],
    sections: [
      {
        heading: "Éditeur du site",
        paragraphs: [
          "Nom de marque : CARBONE. Nom commercial communiqué : CARBONE TECHNOLOGIES.",
          "Activité : studio technologique indépendant proposant la conception et le développement de sites web, d’applications web et mobiles, de plateformes métier, ainsi que des prestations de refonte, d’audit et de maintenance.",
          "Exploitant : personne physique exerçant en nom personnel. Aucune société distincte ni forme juridique de société n’a été déclarée dans les informations communiquées pour la rédaction de cette page.",
          "Pays d’activité communiqué : République de Guinée. Marchés visés : Guinée et Afrique de l’Ouest.",
          "L’identité nominative complète, l’adresse professionnelle complète, l’adresse e-mail professionnelle et le numéro de téléphone professionnel ne sont pas disponibles dans cette notice. L’adresse domiciliaire de l’exploitant n’est pas publiée."
        ]
      },
      {
        heading: "Responsable de publication",
        paragraphs: [
          "Le nom et la qualité du responsable de publication n’ont pas été confirmés. Aucun nom n’est attribué à cette fonction dans cette page."
        ]
      },
      {
        heading: "Contact et demandes",
        paragraphs: [
          "Profil public du studio : " + companyProfile + ".",
          "Pour une demande de prestation, le formulaire « Parlons projet » permet de transmettre un brief à CARBONE. Ne publiez pas de données personnelles, de pièces d’identité, de mots de passe ou d’informations confidentielles dans des espaces GitHub publics.",
          "Le profil GitHub est un lien public de présentation. Il ne remplace pas les coordonnées d’identification, l’adresse complète, l’adresse e-mail ou le téléphone qui peuvent être requis par les textes applicables."
        ]
      },
      {
        heading: "Hébergement et services techniques",
        paragraphs: [
          "Le site est exporté statiquement et hébergé en production par GitHub Pages. Cloudflare gère le DNS du domaine et le routage des messages adressés à contact@carbone-tech.online. Les réglages contractuels, régions de traitement, journaux et durées de conservation des fournisseurs restent à confirmer.",
          "Le domaine carbone-tech.online est configuré dans le DNS Cloudflare pour pointer vers GitHub Pages, avec HTTPS appliqué."
        ],
        links: [
          { label: "Conditions officielles de GitHub", href: "https://docs.github.com/fr/site-policy/github-terms/github-terms-of-service" },
          { label: "Politique de confidentialité de GitHub", href: "https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement" },
          { label: "Conditions officielles de Cloudflare", href: "https://www.cloudflare.com/terms/" },
          { label: "Politique de confidentialité de Cloudflare", href: "https://www.cloudflare.com/privacypolicy/" }
        ]
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "Sauf mention contraire, la structure du site, ses textes, éléments graphiques, logos, éléments de marque et développements sont protégés par les règles applicables à la propriété intellectuelle. Les marques, contenus et logiciels de tiers restent la propriété de leurs titulaires respectifs.",
          "Les projets présentés sur le site sont décrits à titre de références. Les droits d’utilisation ou de réutilisation propres à chaque projet sont déterminés par les accords conclus avec les clients et les licences des composants tiers."
        ]
      },
      {
        heading: "Informations légales et textes de référence",
        paragraphs: [
          "La loi guinéenne L/2016/035/AN relative aux transactions électroniques prévoit notamment la publication d’informations d’identification de l’opérateur, dont les noms et prénoms pour une personne physique, une adresse complète, une adresse électronique et un numéro de téléphone. Les informations qui ne sont pas publiées ici doivent être régularisées par des coordonnées professionnelles appropriées ; la présente notice ne prétend pas satisfaire seule à cette obligation."
        ],
        links: [
          { label: "Loi L/2016/035/AN — Journal officiel de la République de Guinée", href: "https://www.anssi.gov.gn/wp-content/uploads/2025/03/loi_l-2016-035-an_relative_aux_transactions_electroniques.pdf" },
          { label: "Décret D/2021/092/PRG/SGG relatif aux transactions électroniques", href: "https://www.anssi.gov.gn/wp-content/uploads/2025/03/DECRET-D-2021-092-PRG-SGG-Copie-2.pdf" }
        ]
      },
      {
        heading: "Mise à jour",
        paragraphs: [
          "Cette page a été mise à jour le " + updatedAt + ". Elle doit être révisée lorsque l’identité commerciale ou juridique, les coordonnées professionnelles, le responsable de publication, l’hébergement ou les services utilisés évoluent."
        ]
      }
    ]
  },

  "politique-de-confidentialite": {
    slug: "politique-de-confidentialite",
    title: "Politique de confidentialité",
    description: "Comment CARBONE traite les données envoyées par le formulaire et les données techniques du site.",
    kicker: "Données personnelles",
    updatedAt,
    intro: "Cette politique décrit les données susceptibles d’être traitées lorsque vous consultez le site CARBONE ou envoyez une demande de projet.",
    notice: "Information provisoire fondée sur le code source audité le 11 décembre 2026. L’identité nominative du responsable de traitement, certaines durées internes, la boîte de réception Web3Forms et la configuration distante de Google Tag Manager restent à confirmer. La politique décrit les flux observés et ne constitue pas une certification de conformité.",
    actions: [
      { label: "Demande relative à vos données (e-mail)", href: "mailto:contact@carbone-tech.online?subject=Demande%20relative%20%C3%A0%20mes%20donn%C3%A9es%20personnelles&body=Bonjour%2C%0A%0AJe%20souhaite%20exercer%20le%20droit%20suivant%20sur%20mes%20donn%C3%A9es%20personnelles%20%3A%20acc%C3%A8s%20/%20rectification%20/%20suppression%20/%20opposition%20%28pr%C3%A9cisez%29.%0A%0ANom%20%3A%0AE-mail%20utilis%C3%A9%20lors%20de%20ma%20demande%20%3A%0APr%C3%A9cisions%20%3A%0A", style: "primary" },
      { label: "Profil public CARBONE · @carbonegroup", href: companyProfile, style: "secondary" }
    ],
    sections: [
      {
        heading: "Responsable du traitement",
        paragraphs: [
          "Le site est exploité sous la marque CARBONE et le nom commercial CARBONE TECHNOLOGIES par une personne physique. Aucune société distincte n’a été déclarée dans les informations disponibles pour cette notice.",
          "Le nom personnel de l’exploitant et son adresse domiciliaire ne sont pas reproduits à sa demande. L’identité juridique complète du responsable de traitement, son adresse professionnelle et ses coordonnées directes doivent encore être formalisées. Le profil GitHub public du studio ne remplace pas ces informations."
        ]
      },
      {
        heading: "Données recueillies",
        paragraphs: [
          "Lorsque vous remplissez le formulaire de demande de projet, les données saisies peuvent inclure votre nom, le nom de votre organisation, votre adresse e-mail, votre numéro de téléphone ou WhatsApp, votre préférence de contact, le type de prestation, le nom et la description du projet, les références, le budget, le package choisi, le calendrier, la direction visuelle et les fonctions demandées.",
          "Le formulaire comporte une case de consentement à l’utilisation des informations pour étudier la demande et recontacter son auteur. Ne transmettez pas de mot de passe, de clé d’accès, de document d’identité ni de donnée sensible qui n’est pas nécessaire à la demande.",
          "Si vous activez la préférence facultative « Adaptation régionale », le navigateur interroge ipaddress.you pour estimer le pays associé à l’adresse IP, puis staticdata.dev pour associer ce pays à une devise et Frankfurter pour obtenir un taux de conversion. Sans cette préférence, aucun de ces appels de localisation ou de conversion n’est lancé et les tarifs restent affichés en GNF. Le code utilise uniquement le code pays ISO ; il ne demande jamais l’accès GPS du navigateur."
        ]
      },
      {
        heading: "Finalités et fondements du traitement",
        bullets: [
          "Recevoir et étudier une demande de projet, préparer une réponse ou un devis et échanger avec la personne qui a initié la demande.",
          "Gérer les échanges relatifs à une prestation, à un devis ou à un contrat existant.",
          "Lorsque la préférence « Adaptation régionale » est activée, estimer approximativement le pays à partir de l’adresse IP et adapter la devise des tarifs.",
          "Protéger le formulaire contre les envois automatisés abusifs et assurer le fonctionnement technique du site.",
          "Respecter les obligations légales applicables lorsque le traitement est nécessaire à cette fin."
        ],
        paragraphs: [
          "Selon le contexte, le traitement d’une demande peut être nécessaire à des mesures précontractuelles demandées par son auteur, à l’exécution d’un contrat, au respect d’une obligation légale ou reposer sur le consentement lorsqu’il est requis. La base exacte de chaque opération doit être confirmée et documentée."
        ]
      },
      {
        heading: "Prestataires et destinataires",
        paragraphs: [
          "Le formulaire transmet les informations saisies en JSON à Web3Forms (service exploité par Web3Creative), qui assure la réception et l’acheminement des soumissions par e-mail. Le site ne stocke pas lui-même les briefs dans une base de données applicative identifiée dans le dépôt. L’adresse de réception est configurée dans le compte Web3Forms et n’est pas publiée dans le code source.",
          "La politique publique de Web3Forms, mise à jour le 13 juillet 2026, indique que le fournisseur agit comme sous-traitant pour les soumissions et utilise notamment AWS, Cloudflare, Hetzner et Amazon SES. Elle indique également que les adresses IP et e-mail des expéditeurs peuvent être communiquées à CleanTalk et Akismet pour la prévention du spam. L’activation effective de chaque sous-traitant et les réglages du compte CARBONE n’ont pas été vérifiés.",
          "GitHub Pages héberge le site statique de production. Cloudflare assure le DNS du domaine et le routage des messages adressés à contact@carbone-tech.online. Cloudflare transfère ces messages vers une boîte Gmail configurée par l’exploitant ; Google reçoit alors le contenu et les métadonnées du message. Les paramètres exacts du compte Gmail et les durées de conservation doivent être confirmés.",
          "Lorsque la préférence « Adaptation régionale » est activée, les requêtes destinées à estimer le pays, à charger le catalogue de devises et à obtenir un taux sont adressées respectivement à ipaddress.you, staticdata.dev et Frankfurter. Ces fournisseurs peuvent alors recevoir l’adresse IP et les métadonnées techniques de la requête.",
          "Le site dispose du conteneur Google Tag Manager GTM-NP4ZWGNF. Son script n’est plus chargé dans le HTML initial : il est injecté par le gestionnaire de consentement uniquement après l’autorisation d’au moins une catégorie facultative (mesure d’audience ou marketing). Google Consent Mode v2 reçoit les états correspondant aux choix. Le contenu distant du conteneur n’est pas versionné dans le dépôt ; les balises, leurs réglages de consentement, destinataires et traitements effectifs restent à auditer. Une balise tierce personnalisée qui ne vérifie pas le consentement dans GTM peut nécessiter une configuration supplémentaire.",
          "L’accès aux demandes par les personnes autorisées et l’éventuel accès du collaborateur CARBONE doivent être confirmés dans les comptes et procédures internes ; cette page ne présume pas d’un accès qui n’a pas été établi."
        ],
        links: [
          { label: "Politique de confidentialité de Web3Forms", href: "https://web3forms.com/privacy" },
          { label: "DPA de Web3Forms", href: "https://web3forms.com/dpa" },
          { label: "Politique de confidentialité de ipaddress.you", href: "https://ipaddress.you/privacy-policy" },
          { label: "Politique de confidentialité de Cloudflare", href: "https://www.cloudflare.com/privacypolicy/" },
          { label: "Politique de confidentialité de Google", href: "https://policies.google.com/privacy" },
          { label: "Politique de confidentialité de GitHub", href: "https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement" },
          { label: "Frankfurter — documentation API", href: "https://frankfurter.dev/" }
        ]
      },
      {
        heading: "Choix de confidentialité et consentement",
        paragraphs: [
          "Le gestionnaire distingue trois préférences facultatives : la mesure d’audience, le marketing et l’adaptation régionale. Elles sont désactivées par défaut et peuvent être acceptées, refusées ou réglées séparément.",
          "Google Tag Manager (GTM-NP4ZWGNF) n’est demandé que si la mesure d’audience ou le marketing est autorisé. L’adaptation régionale ne déclenche pas GTM : elle autorise uniquement les requêtes nécessaires à l’estimation approximative du pays par IP et à la conversion de devise. Sans cette autorisation, les prix restent affichés en GNF.",
          "Les choix sont conservés dans le stockage local du navigateur sous la clé carbone-cookie-consent pendant 180 jours. Ils peuvent être modifiés à tout moment depuis le lien « Gérer mes préférences » dans le pied de page. Le retrait d’un accord met à jour les états de consentement et interrompt les requêtes régionales en cours ; les cookies tiers déjà déposés ne peuvent pas tous être supprimés automatiquement."
        ]
      },
      {
        heading: "Transferts et lieux de traitement",
        paragraphs: [
          "Les prestataires peuvent traiter des informations techniques et des soumissions depuis plusieurs pays. Web3Forms indique exploiter son service depuis l’Inde et utiliser une infrastructure susceptible de traiter des données dans plusieurs régions. Les lieux exacts utilisés pour le compte CARBONE, les transferts effectifs et leurs garanties n’ont pas été confirmés.",
          "La loi guinéenne L/2016/037/AN encadre les transferts de données personnelles vers des pays tiers, notamment à son article 28. La situation contractuelle et les formalités applicables aux prestataires doivent être vérifiées avant de déclarer un transfert conforme."
        ],
        links: [
          { label: "Loi L/2016/037/AN relative à la cybersécurité et aux données personnelles", href: "https://mceni.gov.gn/file/2026/09/Loi-L-2016-037-AN-relative-a-la-Cybersecurite-et-protection-des-donnees-a-caractere-personnel.pdf" }
        ]
      },
      {
        heading: "Durée de conservation",
        paragraphs: [
          "La durée de conservation interne des demandes dans la boîte de réception CARBONE n’est pas encore définie dans les informations disponibles. Elle doit être fixée en fonction de la finalité, du suivi de la relation et des obligations légales, puis appliquée de manière effective.",
          "La politique publique de Web3Forms indique une conservation maximale de trois ans pour les soumissions, avec des durées plus courtes possibles selon le forfait ou les réglages. Le réglage actuellement appliqué au compte CARBONE n’a pas été vérifié. Les durées des journaux de Cloudflare et GitHub, de Google Tag Manager et des autres prestataires ainsi que la conservation dans la boîte Gmail ne sont pas établies ici."
        ]
      },
      {
        heading: "Vos droits et demandes",
        paragraphs: [
          "La loi guinéenne relative à la protection des données prévoit notamment des droits d’information, d’accès, de rectification, d’opposition et d’effacement, sous les conditions prévues par les textes applicables.",
          "Pour exercer un droit (accès, rectification, opposition ou effacement), écrivez à contact@carbone-tech.online avec l’objet « Demande relative à mes données personnelles », en précisant le droit exercé et l’adresse e-mail utilisée lors de votre demande. Le bouton en haut de cette page prépare cet e-mail. N’utilisez pas le formulaire de demande de projet pour cela, et ne publiez pas votre demande ni des données personnelles dans une issue ou un commentaire GitHub public. Une vérification raisonnable de l’identité pourra être nécessaire avant de communiquer ou modifier des données.",
          "La procédure, les délais et le canal direct du responsable de traitement restent à formaliser. Le profil public " + companyProfile + " est un lien de présentation, pas un espace privé de transmission de données."
        ],
        links: [
          { label: "Loi guinéenne L/2016/037/AN — articles 30 à 38", href: "https://mceni.gov.gn/file/2026/09/Loi-L-2016-037-AN-relative-a-la-Cybersecurite-et-protection-des-donnees-a-caractere-personnel.pdf" }
        ]
      },
      {
        heading: "Absence de newsletter et de paiement en ligne",
        paragraphs: [
          "Aucune newsletter ni aucun service de paiement en ligne n’est déclaré comme actif dans le périmètre audité de ce site. Les conditions de paiement d’une prestation sont communiquées dans le devis ou le contrat."
        ]
      },
      {
        heading: "Mise à jour",
        paragraphs: [
          "Cette politique a été mise à jour le " + updatedAt + ". Elle devra être révisée après vérification des paramètres Web3Forms, des durées de conservation, des balises Google Tag Manager, des transferts et de l’identité professionnelle du responsable de traitement."
        ]
      }
    ]
  },

  "politique-de-cookies": {
    slug: "politique-de-cookies",
    title: "Politique de cookies",
    description: "Informations sur les cookies, le stockage local du navigateur et les traceurs chargés par CARBONE.",
    kicker: "Cookies et traceurs",
    updatedAt,
    intro: "Cette page explique les technologies de stockage et les scripts tiers identifiés dans le code du site CARBONE.",
    notice: "Inventaire provisoire. Le gestionnaire de consentement distingue la mesure d’audience, le marketing et l’adaptation régionale. Google Tag Manager n’est chargé qu’après l’autorisation d’au moins une des deux premières catégories. La détection du pays par IP et les appels de conversion ne sont lancés qu’après activation distincte de l’adaptation régionale. La configuration distante du conteneur et les traceurs de ses balises restent à auditer. Cette page ne constitue pas une certification de conformité.",
    actions: [
      { label: "Politique de confidentialité", href: "/politique-de-confidentialite/", style: "secondary" },
      { label: "Conditions d’utilisation", href: "/conditions-generales-d-utilisation/", style: "secondary" }
    ],
    sections: [
      {
        heading: "Qu’est-ce qu’un cookie ou un traceur ?",
        paragraphs: [
          "Un cookie est une information enregistrée par un site dans le navigateur ou l’équipement d’un visiteur. Des technologies proches, comme localStorage, peuvent aussi mémoriser une préférence ou permettre à un script tiers de reconnaître un navigateur."
        ]
      },
      {
        heading: "Stockage identifié dans le code",
        paragraphs: [
          "Le code applicatif utilise localStorage sous la clé carbone-theme pour mémoriser le choix du thème clair ou sombre. Cette donnée sert à conserver une préférence d’affichage ; elle n’est pas un cookie et ne constitue pas, à elle seule, un identifiant publicitaire. Le gestionnaire de consentement conserve séparément les choix facultatifs sous la clé carbone-cookie-consent pendant 180 jours : mesure d’audience, marketing et adaptation régionale. Cette valeur sert uniquement à mémoriser les préférences exprimées.",
          "Aucun appel direct à document.cookie n’a été identifié dans les composants applicatifs examinés. Après l’autorisation de la mesure d’audience ou du marketing, le conteneur Google Tag Manager et les balises qu’il contient peuvent déposer des cookies ou utiliser d’autres stockages ; leur inventaire exact dépend de la configuration distante, qui reste à auditer."
        ]
      },
      {
        heading: "Google Tag Manager et services tiers",
        paragraphs: [
          "Le script Google Tag Manager avec l’identifiant GTM-NP4ZWGNF n’est plus chargé dans le HTML initial. Le gestionnaire l’injecte uniquement après l’autorisation de la mesure d’audience ou du marketing. Avant le chargement, il transmet un état refusé par défaut puis applique les choix enregistrés avec Google Consent Mode v2 : la mesure d’audience pilote analytics_storage ; le marketing pilote ad_storage, ad_user_data et ad_personalization. L’adaptation régionale est indépendante et ne déclenche pas le chargement de Google Tag Manager. Le contenu des balises configurées dans le compte Google Tag Manager ne fait pas partie du dépôt. Selon cette configuration distante, des balises supplémentaires peuvent déposer des cookies, utiliser d’autres stockages ou transmettre des informations de navigation à des services tiers.",
          "Les noms, finalités, fournisseurs, durées de vie et domaines des éventuels cookies de ces balises ne peuvent pas être certifiés sans un audit du conteneur et une inspection du site dans un navigateur vierge."
        ]
      },
      {
        heading: "Adaptation régionale et estimation du pays",
        paragraphs: [
          "La préférence « Adaptation régionale » est indépendante des choix de cookies et de Google Tag Manager. Lorsqu’elle est activée, le navigateur envoie une requête à ipaddress.you afin d’estimer le pays à partir de l’adresse IP, puis interroge le catalogue de devises et le service de taux de change. Ces fournisseurs peuvent recevoir l’adresse IP et des métadonnées réseau. Aucun accès GPS ou coordonnées précises du navigateur ne sont demandés. Si la préférence est refusée, désactivée ou expirée, ces requêtes ne sont pas lancées et les prix restent affichés en GNF."
        ]
      },
      {
        heading: "Choix et paramètres du navigateur",
        paragraphs: [
          "Le bandeau propose les choix « Tout accepter », « Tout refuser » et « Personnaliser ». Les préférences de mesure d’audience, de marketing et d’adaptation régionale sont désactivées par défaut et ne sont activées qu’après un choix explicite : ignorer le bandeau ou continuer à naviguer ne vaut pas acceptation, et aucun choix n’est enregistré tant que le visiteur n’a pas cliqué. Le visiteur peut rouvrir le gestionnaire à tout moment depuis le lien « Gérer mes préférences » du pied de page. Les choix exprimés sont mémorisés pendant 180 jours et peuvent être modifiés ou retirés à tout moment.",
          "Le bandeau concerne uniquement les cookies et traceurs. Il ne remplace pas les conditions générales d’utilisation du site, consultables séparément depuis le pied de page ; accepter ou refuser les cookies ne vaut ni acceptation ni refus de ces conditions.",
          "Les paramètres du navigateur ne remplacent pas un mécanisme de consentement qui serait requis pour certains traceurs. La configuration de Google Tag Manager et le mécanisme de choix des visiteurs doivent être vérifiés et, si nécessaire, corrigés."
        ]
      },
      {
        heading: "Durées et inventaire",
        paragraphs: [
          "La préférence carbone-theme demeure dans le stockage local jusqu’à sa suppression par le navigateur ou par le visiteur. Le choix carbone-cookie-consent expire après 180 jours et doit alors être renouvelé. La préférence d’adaptation régionale commande les appels IP et de conversion ; si elle est refusée ou expire, ces appels cessent et les prix reviennent en GNF. La durée des cookies éventuels déposés par Google Tag Manager ou ses balises n’est pas connue à partir du code source et doit être relevée avant de pouvoir publier un inventaire exhaustif."
        ]
      },
      {
        heading: "Mise à jour",
        paragraphs: [
          "Politique mise à jour le " + updatedAt + ". Elle devra être complétée après audit du conteneur GTM-NP4ZWGNF, inventaire des cookies et stockages réellement utilisés, identification de chaque fournisseur et vérification des réglages de consentement de toutes les balises."
        ]
      }
    ]
  },

  "conditions-generales-d-utilisation": {
    slug: "conditions-generales-d-utilisation",
    title: "Conditions générales d’utilisation",
    description: "Règles d’accès et d’utilisation du site internet CARBONE.",
    kicker: "Conditions d’utilisation",
    updatedAt,
    intro: "Les présentes conditions encadrent l’accès au site carbone-tech.online et l’utilisation de ses contenus, formulaires et liens.",
    notice: "Version provisoire publiée à partir des informations disponibles. Les présentes conditions ne remplacent pas les contrats de prestation acceptés individuellement. Les mentions d’identification et de contact de l’exploitant restent à compléter.",
    sections: [
      {
        heading: "Objet et acceptation",
        paragraphs: [
          "Le site présente le studio CARBONE, ses services, ses réalisations et un formulaire de prise de contact. L’accès au site implique le respect des présentes conditions. Si vous ne souhaitez pas les accepter, cessez d’utiliser le site."
        ]
      },
      {
        heading: "Accès au site",
        paragraphs: [
          "CARBONE s’efforce de maintenir le site accessible et de présenter des informations à jour. L’accès peut être temporairement interrompu pour maintenance, évolution technique, incident réseau ou indisponibilité d’un service tiers.",
          "Aucune disponibilité permanente, aucun délai de rétablissement et aucun niveau de service ne sont garantis par les présentes conditions."
        ]
      },
      {
        heading: "Contenus et informations commerciales",
        paragraphs: [
          "Les descriptions de services, formules, réalisations et prix affichés ont une fonction informative. Les prix de référence et conversions de devise affichés sont indicatifs ; le périmètre, les montants et les échéances d’une prestation sont confirmés dans un devis accepté.",
          "Les informations générales du site ne constituent pas une promesse de résultat commercial, de classement dans les moteurs de recherche ou de disponibilité d’un service tiers."
        ]
      },
      {
        heading: "Utilisation autorisée",
        bullets: [
          "Ne pas tenter d’accéder sans autorisation à un compte, un système, une infrastructure ou des données.",
          "Ne pas perturber le fonctionnement du site ni tenter de contourner ses protections.",
          "Ne pas transmettre par le formulaire de contenu illicite, de secrets d’accès ou de données personnelles sans rapport avec la demande.",
          "Ne pas utiliser les formulaires à des fins de spam, de fraude, de harcèlement ou de prospection non sollicitée."
        ]
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "Les contenus, signes distinctifs, éléments graphiques, maquettes, textes et composants originaux présents sur le site sont protégés par les règles applicables. Leur reproduction, adaptation ou exploitation nécessite l’autorisation du titulaire des droits, sauf exception légale.",
          "Les noms, marques, images et logiciels de tiers restent soumis aux droits et licences de leurs titulaires."
        ]
      },
      {
        heading: "Formulaires et liens externes",
        paragraphs: [
          "Les demandes soumises via le formulaire sont transmises à Web3Forms, un prestataire externe de réception des formulaires. L’envoi d’une demande ne vaut pas acceptation d’un devis ni conclusion automatique d’un contrat.",
          "Le site peut renvoyer vers des sites tiers. CARBONE ne contrôle pas leur contenu, leur disponibilité, leur sécurité ni leurs politiques de confidentialité."
        ]
      },
      {
        heading: "Données personnelles",
        paragraphs: [
          "Les données transmises à travers le site sont décrites dans la Politique de confidentialité. Les conditions d’utilisation ne remplacent pas cette information spécifique."
        ]
      },
      {
        heading: "Responsabilité et droit applicable",
        paragraphs: [
          "Les présentes conditions n’excluent aucune responsabilité qui ne peut légalement être écartée. Les utilisateurs restent responsables de leur équipement, de leur connexion et de l’usage qu’ils font des informations disponibles.",
          "Le site est exploité depuis la République de Guinée. Les lois guinéennes s’appliquent sous réserve des règles impératives qui protègent les utilisateurs ou consommateurs et des dispositions légales éventuellement applicables à une situation transfrontalière. Toute compétence juridictionnelle doit être déterminée conformément aux règles applicables."
        ]
      },
      {
        heading: "Mise à jour",
        paragraphs: [
          "Version mise à jour le " + updatedAt + ". CARBONE peut modifier ces conditions pour refléter une évolution du site, des services ou du droit applicable. La date de mise à jour figure sur cette page."
        ]
      }
    ],
    actions: [
      { label: "Politique de confidentialité", href: "/politique-de-confidentialite/", style: "secondary" },
      { label: "Conditions générales de vente", href: "/conditions-generales-de-vente/", style: "primary" }
    ]
  },

  "conditions-generales-de-vente": {
    slug: "conditions-generales-de-vente",
    title: "Conditions générales de vente",
    description: "Conditions de référence applicables aux prestations numériques proposées par CARBONE.",
    kicker: "Prestations et contrats",
    updatedAt,
    intro: "Ces conditions décrivent le cadre commercial de référence pour les prestations de conception, de développement, de refonte et de maintenance proposées par CARBONE.",
    notice: "Version provisoire. Le devis accepté et tout contrat signé précisent le périmètre, la fiscalité, les délais, les responsabilités et les modalités particulières. Les droits impératifs des consommateurs ne sont pas supprimés par ces conditions. Une revue juridique guinéenne reste nécessaire.",
    sections: [
      {
        heading: "Champ d’application",
        paragraphs: [
          "Les présentes conditions concernent les prestations numériques proposées sous la marque CARBONE aux particuliers et aux professionnels, notamment en Guinée et en Afrique de l’Ouest. Le contrat accepté précise le client, le service, les livrables et les conditions propres à chaque commande.",
          "Le site ne permet actuellement ni de commander une prestation en ligne ni de payer directement par carte ou par portefeuille électronique. Une demande envoyée par formulaire n’est pas une commande acceptée."
        ]
      },
      {
        heading: "Demande, devis et formation du contrat",
        paragraphs: [
          "Le client décrit son besoin via le parcours « Parlons projet » ou un échange direct. CARBONE peut demander des précisions avant de remettre un devis.",
          "Le devis détaille le périmètre, les livrables, les exclusions, les délais ou jalons, le prix, la devise, les taxes applicables, les frais externes et les échéances de paiement. Sauf durée différente indiquée sur le document, le devis de référence est valable quinze jours.",
          "Le contrat prend effet après acceptation écrite du devis et accomplissement des conditions de démarrage qui y sont indiquées. Les modifications ultérieures doivent être convenues par écrit."
        ]
      },
      {
        heading: "Prix, devise et taxes",
        paragraphs: [
          "Les prix affichés sur le site sont des tarifs de référence ou des prix de départ. Le montant affiché dans une devise autre que le GNF est une estimation fondée sur un taux communiqué par un service externe ; ce montant n’est pas le prix contractuel.",
          "Le devis accepté fixe la devise de facturation et précise explicitement si les taxes sont incluses ou non, ainsi que les frais externes éventuels. Le régime fiscal et le traitement de la TVA de l’activité doivent être confirmés avant émission d’un devis ; aucune exonération ni inclusion fiscale n’est présumée dans cette page.",
          "L’hébergement, le domaine, les licences, les frais de plateformes et les autres services de tiers sont facturés séparément sauf mention contraire dans le devis."
        ]
      },
      {
        heading: "Paiement",
        paragraphs: [
          "Le calendrier commercial de référence est le suivant : 50 % du prix à la commande avant le démarrage, 30 % à un jalon intermédiaire décrit dans le devis, puis 20 % avant la livraison définitive ou la mise en production et le transfert des livrables.",
          "Les coordonnées, moyens et références de paiement sont fournis dans le devis ou le document de facturation. Ne versez jamais de fonds à partir d’une coordonnée reçue dans un commentaire public ou un compte non confirmé.",
          "Aucun paiement n’est collecté directement par le site à la date de cette version."
        ]
      },
      {
        heading: "Périmètre, révisions et changements",
        paragraphs: [
          "Le prix couvre uniquement le périmètre écrit dans le devis. Deux cycles de révisions consolidées sont inclus dans le périmètre accepté. Le client regroupe ses observations pour chaque cycle.",
          "Une nouvelle fonctionnalité, un changement de direction, un ajout de contenu important ou une demande dépassant le périmètre initial peut nécessiter un délai et un devis complémentaire. Aucune évolution supplémentaire n’est réputée incluse sans accord écrit."
        ]
      },
      {
        heading: "Obligations du client",
        bullets: [
          "Fournir à temps les informations, textes, images, validations et accès nécessaires à la prestation.",
          "S’assurer qu’il détient les droits nécessaires sur les contenus et éléments transmis à CARBONE.",
          "Vérifier les livrables et signaler les défauts reproductibles dans les conditions convenues.",
          "Protéger les identifiants et ne transmettre les accès que par un canal sécurisé convenu séparément.",
          "Respecter les échéances et obligations de paiement prévues dans le devis accepté."
        ]
      },
      {
        heading: "Délais, livraison et réception",
        paragraphs: [
          "Le calendrier dépend de la disponibilité des informations, validations, contenus, accès et services tiers. Les jalons de livraison sont indiqués dans le devis ou le plan de travail accepté.",
          "La livraison est effectuée selon le format et les modalités convenus. Les critères de réception, la procédure de signalement d’anomalies et le point de départ de la garantie corrective doivent être écrits dans le devis ou le contrat."
        ]
      },
      {
        heading: "Garantie corrective",
        paragraphs: [
          "Le cadre de référence CARBONE prévoit une garantie corrective de trente jours pour les anomalies reproductibles imputables aux livrables et au périmètre accepté. Le devis ou contrat doit préciser si le délai commence à la livraison ou à l’acceptation.",
          "Cette garantie ne couvre pas les nouvelles fonctionnalités, les changements de périmètre, les erreurs liées à des modifications effectuées par le client ou un tiers, les défaillances d’un service tiers ni les environnements non pris en charge, sauf engagement écrit contraire."
        ]
      },
      {
        heading: "Propriété intellectuelle et licences",
        paragraphs: [
          "Le modèle commercial de référence est un droit d’utilisation « client-use ». CARBONE conserve ses outils, méthodes, bibliothèques, composants préexistants et éléments techniques génériques ou réutilisables.",
          "Après paiement intégral, le client reçoit le droit d’utiliser les livrables spécifiques convenus pour les besoins définis au contrat. Toute cession exclusive, remise des fichiers sources, restriction de réutilisation ou extension particulière doit être formulée expressément dans le devis ou un accord séparé.",
          "Les composants open source et services tiers restent soumis à leurs licences et conditions propres. Le client demeure titulaire des contenus qu’il fournit, sous réserve des droits de tiers."
        ]
      },
      {
        heading: "Hébergement, maintenance et services tiers",
        paragraphs: [
          "L’hébergement, le nom de domaine, les licences, les outils externes et les frais récurrents sont séparés du coût de développement sauf s’ils sont expressément inclus dans le devis.",
          "La maintenance est facultative et fait l’objet d’un périmètre et d’un tarif distincts. Les engagements de disponibilité, de sauvegarde, de délai de réponse et de support ne sont applicables que s’ils sont indiqués dans l’accord correspondant."
        ]
      },
      {
        heading: "Annulation, suspension et remboursement",
        paragraphs: [
          "Toute demande d’annulation ou de suspension doit être formulée par écrit par un canal privé convenu avec CARBONE. Les conséquences financières dépendent de l’avancement réel, des livrables déjà réalisés, des frais tiers engagés et des dispositions du devis accepté.",
          "Aucun acompte n’est déclaré automatiquement non remboursable par cette page. Aucun remboursement automatique n’est promis non plus : le calcul éventuel doit être établi au regard du contrat et des règles impératives applicables.",
          "Les droits dont un consommateur ne peut légalement être privé restent applicables."
        ]
      },
      {
        heading: "Responsabilité et litiges",
        paragraphs: [
          "CARBONE répond des obligations prévues par le contrat et par les règles légales applicables. Les interruptions ou retards imputables à un cas de force majeure, au client ou à un prestataire externe sont appréciés selon le contrat et le droit applicable.",
          "Les parties privilégient une résolution amiable documentée. À défaut, le litige relève des juridictions compétentes déterminées par les règles applicables, sans priver un consommateur des protections impératives de son lieu de résidence."
        ]
      },
      {
        heading: "Mise à jour",
        paragraphs: [
          "Version mise à jour le " + updatedAt + ". Les conditions particulières du devis accepté prévalent pour le projet concerné lorsqu’elles dérogent expressément aux présentes conditions et que cette dérogation est légalement valable."
        ]
      }
    ],
    actions: [
      { label: "Politique de remboursement", href: "/politique-de-remboursement/", style: "secondary" },
      { label: "Demander un devis (parlons projet)", href: "/parlons-projet/", style: "primary" }
    ]
  },

  "politique-de-remboursement": {
    slug: "politique-de-remboursement",
    title: "Politique de remboursement",
    description: "Règles de référence sur les annulations, acomptes et remboursements des prestations CARBONE.",
    kicker: "Annulation et remboursement",
    updatedAt,
    intro: "Cette politique explique comment les annulations et demandes de remboursement sont traitées pour les prestations numériques de CARBONE.",
    notice: "Aucun paiement en ligne n’est actuellement activé sur le site. Les modalités ci-dessous sont un cadre provisoire : elles ne créent ni une règle générale d’acompte non remboursable, ni une garantie de remboursement automatique. Le devis accepté et les droits impératifs applicables restent déterminants.",
    sections: [
      {
        heading: "Absence de paiement en ligne",
        paragraphs: [
          "Le site CARBONE permet de présenter une demande et de solliciter un devis. Il ne collecte pas directement de paiement en ligne à la date de cette version. Les moyens de paiement, montants et échéances sont communiqués dans le devis ou le document contractuel accepté."
        ]
      },
      {
        heading: "Annulation avant le démarrage",
        paragraphs: [
          "Une demande d’annulation doit être transmise par écrit à travers le canal privé convenu lors de la commande. Si le travail n’a pas commencé, les montants versés et les éventuels frais déjà engagés sont examinés selon le devis accepté, les faits et le droit applicable.",
          "Aucune règle générale ne déclare l’acompte automatiquement perdu ou systématiquement remboursable."
        ]
      },
      {
        heading: "Annulation après le démarrage",
        paragraphs: [
          "Lorsque le travail a commencé, le décompte tient compte des prestations effectivement réalisées, des étapes validées, des livrables remis, des frais externes engagés avec l’accord du client et des sommes déjà encaissées.",
          "Les modalités de calcul et de règlement doivent être convenues par écrit. Les droits légaux impératifs du client ou du consommateur prévalent sur toute clause incompatible."
        ]
      },
      {
        heading: "Demande de remboursement",
        bullets: [
          "Identifier le devis, la facture ou le projet concerné.",
          "Indiquer le motif de la demande et la date de paiement, le cas échéant.",
          "Préciser les étapes ou livrables déjà réalisés et les éléments contestés.",
          "Joindre uniquement les justificatifs nécessaires, sans publier d’informations bancaires complètes ni de documents sensibles dans un espace public."
        ],
        paragraphs: [
          "Le traitement de la demande et toute décision sont confirmés par écrit. Lorsqu’un remboursement est dû, son montant, son calendrier et le moyen de règlement sont convenus en tenant compte des moyens de paiement effectivement utilisés."
        ]
      },
      {
        heading: "Défauts après livraison",
        paragraphs: [
          "Le cadre commercial de référence prévoit une garantie corrective de trente jours pour les anomalies reproductibles imputables aux livrables et comprises dans le périmètre accepté. Le devis ou contrat précise le point de départ et la procédure de signalement.",
          "Une demande de correction dans le cadre de cette garantie ne constitue pas automatiquement une demande de remboursement. Les solutions possibles dépendent de la nature du défaut, du contrat et des règles légales applicables."
        ]
      },
      {
        heading: "Ce qui n’est pas décidé par cette politique",
        paragraphs: [
          "Aucune durée uniforme de traitement d’un remboursement, aucun seuil automatique de retenue et aucune règle d’annulation forfaitaire n’ont été confirmés pour toutes les prestations. Ces éléments doivent être définis dans le devis ou le contrat avant acceptation."
        ]
      },
      {
        heading: "Mise à jour et contrat applicable",
        paragraphs: [
          "Version mise à jour le " + updatedAt + ". Consultez également les Conditions générales de vente. Les conditions particulières acceptées par écrit s’appliquent au projet, sous réserve des règles impératives protégeant le client."
        ]
      }
    ],
    actions: [
      { label: "Consulter les CGV", href: "/conditions-generales-de-vente/", style: "secondary" },
      { label: "Demande de remboursement (e-mail)", href: "mailto:contact@carbone-tech.online?subject=Demande%20de%20remboursement", style: "primary" }
    ]
  }
};
