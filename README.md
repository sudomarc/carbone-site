# CARBONE — site vitrine

Site statique du studio CARBONE (Conakry), exporté avec Next.js
(`output: "export"`) et servi sur https://carbone-tech.online.
Le domaine historique carbone.page.gd redirige en 301 vers le domaine
canonique (voir `deploy/infinityfree.htaccess`) : ne pas casser cette
redirection, d'anciens QR codes pointent dessus.

## Développement

```bash
npm ci
npm run dev
```

## Vérification (avant tout déploiement)

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run validate:seo
```

Aucun déploiement automatique depuis ce dépôt de travail : la publication
reste manuelle et validée. Le proxy du chat support est un Cloudflare
Worker déployé manuellement, voir `chat-proxy/README.md`.

## Contenu

- Prix et formules : `src/content/pricing.ts`
- Textes du site et projets présentés : `src/content/site.ts`
- Pages d'information et légales : `src/content/information-pages.ts`,
  `src/content/legal-pages.ts` (versions provisoires, rien d'inventé)
- Variables d'environnement documentées dans `.env.example`
