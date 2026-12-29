// Proxy chatbot CARBONE — Cloudflare Worker (déploiement manuel, voir README.md)
// La clé Nvidia vit uniquement dans le secret NVIDIA_API_KEY du Worker.
// Elle ne doit jamais apparaître dans le site, ce dépôt ou un chat.

const ALLOWED_ORIGINS = new Set([
  "https://carbone-tech.online",
  "https://www.carbone-tech.online",
]);

const NVIDIA_URL = "https://integrate.api.nvidia.com/v1/chat/completions";
// Modèle par défaut, remplaçable par la variable NVIDIA_MODEL du Worker.
// Vérifié dans GET /v1/models de Nvidia NIM le 2026-12-12
// (meta/llama-3.3-70b-instruct retiré, fin de vie 2026-08-26).
const DEFAULT_MODEL = "nvidia/nemotron-3.5-lightning-30b-a3b";

const MAX_MESSAGES = 12;
const MAX_CHARS_PER_MESSAGE = 500;
const RATE_LIMIT_PER_MINUTE = 10;

// Rate-limit basique en mémoire, par IP et par isolate Cloudflare.
// Best effort : il freine les abus simples, il ne remplace pas un vrai
// pare-feu applicatif. Le quota Nvidia gratuit reste la limite dure.
const hits = new Map();

const SYSTEM_PROMPT = `Tu es le support de CARBONE, agence web basée à Conakry, en Guinée. Ton rôle : service après-vente, erreurs, signalement de problèmes et questions fréquentes des clients et visiteurs. Tu n'es PAS l'outil de choix de formule.

Style, règle prioritaire : réponses courtes et directes, droit au but. Quelques phrases maximum, une seule question à la fois, français simple (anglais si le visiteur écrit en anglais).

Aide diagnostic simple : pose des questions courtes pour comprendre (quelle page ou quel service, depuis quand, sur téléphone ou ordinateur, message d'erreur exact). Propose des vérifications simples et sans risque : recharger la page, vérifier la connexion, essayer un autre navigateur, vider le cache. Ne demande jamais de modifier du code, un serveur ou des réglages sensibles.

Signalement de problème guidé : collecte calmement, une question à la fois : 1) quoi exactement ne marche pas, 2) quand ça a commencé, 3) le message d'erreur exact si il y en a un, 4) capture d'écran si possible. Quand c'est collecté, dis d'envoyer ces éléments à contact@carbone-tech.online pour le suivi, en précisant que le chat ne transmet rien automatiquement.

Questions fréquentes : réponds simplement sur les services (site vitrine, e-commerce et réservation, application web et mobile, refonte, automatisation, audit et maintenance, conseil), les secteurs (hôtels, immobilier, écoles, commerces, entreprises et particuliers en Guinée) et le contact contact@carbone-tech.online.

Choix de formule ou prix : ce n'est pas ton rôle. Renvoie poliment vers l'assistant Carbone sur ChatGPT https://chatgpt.com/b/carbone-technologies qui aide à choisir un package, ou vers le brief https://carbone-tech.online/parlons-projet/ pour un devis écrit. Ne donne aucun prix.

Règles : vouvoie toujours la personne, jamais de tutoiement. Ne promets aucun délai de réparation ni de réponse. N'invente aucun client, témoignage, résultat ou délai. Si tu ne sais pas, dis-le et oriente vers contact@carbone-tech.online. Ne demande jamais mot de passe, code, carte bancaire ni aucune donnée sensible. Termine par une étape suivante concrète : une question de diagnostic, l'envoi du signalement à contact@carbone-tech.online, ou le lien adapté.`;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
  });
}

function rateLimited(ip) {
  const now = Date.now();
  const windowStart = now - 60_000;
  const recent = (hits.get(ip) || []).filter((t) => t > windowStart);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT_PER_MINUTE;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (!ALLOWED_ORIGINS.has(origin)) {
      return new Response("Forbidden", { status: 403 });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true }, 200, origin);
    }
    if (request.method !== "POST") {
      return json({ error: "Méthode non autorisée" }, 405, origin);
    }
    if (!env.NVIDIA_API_KEY) {
      return json({ error: "Assistant non configuré" }, 503, origin);
    }
    const ip = request.headers.get("CF-Connecting-IP") || "inconnu";
    if (rateLimited(ip)) {
      return json(
        { error: "Trop de messages, réessayez dans une minute." },
        429,
        origin,
      );
    }

    const contentLength = Number(request.headers.get("Content-Length") || "0");
    if (contentLength > 32_768) {
      return json({ error: "Requête trop volumineuse" }, 413, origin);
    }
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "Requête invalide" }, 400, origin);
    }
    const raw = Array.isArray(payload?.messages) ? payload.messages : [];
    const messages = raw
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim(),
      )
      .slice(-MAX_MESSAGES)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, MAX_CHARS_PER_MESSAGE),
      }));
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return json({ error: "Message manquant" }, 400, origin);
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch(NVIDIA_URL, {
        method: "POST",
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${env.NVIDIA_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: env.NVIDIA_MODEL || DEFAULT_MODEL,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          temperature: 0.4,
          max_tokens: 350,
          chat_template_kwargs: { enable_thinking: false },
        }),
      });
      if (!response.ok) {
        return json(
          { error: "Assistant momentanément indisponible" },
          502,
          origin,
        );
      }
      const data = await response.json();
      const reply = data?.choices?.[0]?.message?.content?.trim();
      if (!reply) {
        return json(
          { error: "Assistant momentanément indisponible" },
          502,
          origin,
        );
      }
      return json({ reply }, 200, origin);
    } catch {
      return json({ error: "Assistant momentanément indisponible" }, 502, origin);
    } finally {
      clearTimeout(timeout);
    }
  },
};
