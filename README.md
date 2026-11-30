# CARBONE — Site institutionnel

Site web du collectif technologique CARBONE.

## Positionnement

CARBONE conçoit et développe des produits numériques et mène des collaborations technologiques ciblées. Le site présente le collectif, ses projets et ses moyens de contact.

## Projets présentés

- **UNIVIA** : système de gestion des présences scolaires par QR code, composé d'un tableau de bord web, d'un scanner PWA et d'une application mobile.
- **BamanaShop** : marketplace généraliste pensée pour Conakry, avec des espaces client, vendeur/livreur et administration.

Les descriptions publiques doivent rester alignées sur les fonctionnalités effectivement disponibles dans les dépôts des projets.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion (dépendance disponible pour les animations spécifiques)

## Développement local

Prérequis : Node.js compatible avec la version Next.js du projet et npm.

```bash
npm ci
npm run dev
```

Le site est disponible sur http://localhost:3000.

## Vérifications

```bash
npm run lint
npm run build
```

## Structure

```text
src/
├── app/          # Layout, styles globaux, métadonnées et sitemap
├── components/   # Sections et composants d'interface
├── content/      # Contenus centralisés du site
└── lib/          # Utilitaires
public/           # Icônes et ressources statiques
```

## Contenu et contacts

Les informations de présentation, les projets, les coordonnées WhatsApp et les adresses email sont centralisés dans `src/content/site.ts`. Modifier ce fichier plutôt que de dupliquer les coordonnées dans les composants.

Aucune licence générale n'est annoncée pour les produits du collectif ; les informations publiques restent limitées aux caractéristiques vérifiées de chaque projet.
