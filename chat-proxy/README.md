# Chatbot CARBONE — proxy Nvidia (Cloudflare Worker)

Le site carbone-tech.online est statique (GitHub Pages). La clé Nvidia ne
peut donc **jamais** être dans le code du site : n'importe qui pourrait la
lire et l'utiliser. Ce petit Worker Cloudflare sert d'intermédiaire :

```
Visiteur → widget chat du site → ce Worker (clé Nvidia en secret) → API Nvidia NIM
```

Le Worker limite les appels au domaine carbone-tech.online (CORS), applique
un rate-limit basique par IP (10 messages/minute) et porte le prompt système
Carbone (court, direct, guidage formule, budget jamais refusé sec).

## Déploiement manuel (une seule fois, ~5 minutes)

Aucun déploiement automatique : ne connecte **pas** ce Worker à GitHub.
Tu le crées une fois à la main, il ne consomme pas de déploiements ensuite.

1. Va sur https://dash.cloudflare.com → **Workers & Pages** → **Create** →
   **Create Worker**. Nomme-le par exemple `carbone-chat`. Déploie le
   Worker par défaut.
2. Ouvre le Worker → **Edit code**, efface le code par défaut, colle tout le
   contenu de `worker.js` (dans ce dossier), puis **Deploy**.
3. Dans le Worker → **Settings** → **Variables and Secrets** → **Add** :
   - Nom : `NVIDIA_API_KEY`
   - Valeur : ta clé Nvidia (celle de build.nvidia.com, commence par
     `nvapi-`). Choisis le type **Secret** (chiffré).
   - Ne colle cette clé **jamais** dans un chat, un fichier du site ou ce
     dépôt. Uniquement ici, dans le secret Cloudflare.
   - Optionnel : variable `NVIDIA_MODEL` pour changer de modèle sans toucher
     au code (défaut : `meta/llama-3.3-70b-instruct`). Si Nvidia retire un
     modèle, change cette variable après vérification sur build.nvidia.com.
4. Note l'URL du Worker, du type
   `https://carbone-chat.<ton-compte>.workers.dev`.
   L'endpoint du chat est cette URL + `/chat` (le chemin exact n'a pas
   d'importance pour le Worker, mais garde `/chat` pour la clarté).
5. Donne cette URL à Marco, ou mets-la toi-même dans
   `src/components/chatbot-widget.tsx` (constante `CHAT_ENDPOINT`), puis
   pousse sur `main` : GitHub Pages redéploie le site et le bouton
   « Assistant Carbone » ouvre le vrai chatbot intégré au lieu du lien
   ChatGPT.

Tant que l'étape 5 n'est pas faite, le site garde le bouton actuel vers
l'assistant ChatGPT : aucun chat cassé n'est visible.

## Test rapide

Depuis le site déployé uniquement (le CORS bloque les autres origines) :
ouvre carbone-tech.online, clique « Assistant Carbone », envoie
« Je veux un site pour mon commerce ». Réponse attendue : courte, une
question ou une formule recommandée avec prix de référence.

## Coûts et limites honnêtes

- Cloudflare Workers gratuit : 100 000 requêtes/jour, largement assez.
- Nvidia NIM : la clé gratuite a un quota et des limites de débit propres à
  ton compte build.nvidia.com. Si le quota est épuisé, le widget affiche un
  message de repli avec contact@ et le lien du brief.
- Le rate-limit en mémoire freine les abus simples mais n'est pas un
  pare-feu complet : un abus déterminé peut consommer du quota Nvidia.
  Le CORS empêche les autres sites d'utiliser ton proxy depuis un
  navigateur, mais pas les appels directs hors navigateur.
- Aucune conversation n'est stockée par le Worker ni par le site.
