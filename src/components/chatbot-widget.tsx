"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./chatbot-widget.module.css";
import buttonStyles from "./assistant-button.module.css";

/**
 * Endpoint du proxy chatbot (Cloudflare Worker, voir chat-proxy/README.md).
 * Vide tant que le proxy n'est pas déployé : le bouton garde alors son
 * comportement actuel (lien vers l'assistant ChatGPT), aucun chat cassé.
 * Une fois le Worker déployé, mettre son URL ici, par exemple :
 * "https://carbone-chat.<compte>.workers.dev/chat"
 * La clé Nvidia ne doit JAMAIS apparaître dans ce fichier ni dans le site.
 */
const CHAT_ENDPOINT =
  process.env.NEXT_PUBLIC_CARBONE_CHAT_ENDPOINT?.trim() || "";

const CHATGPT_URL = "https://chatgpt.com/b/carbone-technologies";
const MAX_INPUT = 500;
const MAX_HISTORY = 12;

type Message = { role: "user" | "assistant"; content: string };

const GREETING: Message = {
  role: "assistant",
  content:
    "Bonjour, je suis l’assistant Carbone. Dites-moi votre activité et ce que vous voulez faire, je vous guide vers la bonne formule.",
};

const QUICK_PROMPTS = [
  "Je veux un site pour mon commerce",
  "Combien coûte un site vitrine ?",
  "Je veux vendre en ligne",
  "Mon budget est limité",
];

function ChatIcon() {
  return (
    <svg
      className={buttonStyles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, busy, open]);

  // Proxy pas encore déployé : dégradation propre, bouton actuel inchangé.
  if (!CHAT_ENDPOINT) {
    return (
      <a
        className={buttonStyles.button}
        href={CHATGPT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discuter avec l’assistant Carbone sur ChatGPT (nouvel onglet)"
      >
        <ChatIcon />
        <span className={buttonStyles.label}>Assistant Carbone</span>
      </a>
    );
  }

  async function send(text: string) {
    const content = text.trim().slice(0, MAX_INPUT);
    if (!content || busy) return;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .filter((m) => m !== GREETING)
            .slice(-MAX_HISTORY)
            .map(({ role, content: c }) => ({ role, content: c })),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        error?: string;
      } | null;
      if (!response.ok || !data?.reply) {
        throw new Error(data?.error || "Réponse invalide");
      }
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "Je n’arrive pas à répondre pour le moment. Écrivez-nous à contact@carbone-tech.online ou remplissez le brief sur carbone-tech.online/parlons-projet, on vous répond vite.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section
          className={styles.panel}
          role="dialog"
          aria-label="Assistant Carbone"
        >
          <header className={styles.header}>
            <div>
              <strong>Assistant Carbone</strong>
              <span>Réponses courtes, guidage formule</span>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label="Fermer le chat"
            >
              ×
            </button>
          </header>

          <div className={styles.messages} ref={listRef} aria-live="polite">
            {messages.map((message, index) => (
              <p
                key={index}
                className={
                  message.role === "user" ? styles.user : styles.assistant
                }
              >
                {message.content}
              </p>
            ))}
            {busy && <p className={styles.assistant}>Je réfléchis…</p>}
          </div>

          {messages.length <= 1 && (
            <div className={styles.quick}>
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => send(prompt)}
                  disabled={busy}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
          >
            <label className={styles.srOnly} htmlFor="carbone-chat-input">
              Votre message
            </label>
            <textarea
              id="carbone-chat-input"
              ref={inputRef}
              value={input}
              maxLength={MAX_INPUT}
              rows={2}
              placeholder="Votre activité, votre besoin…"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  send(input);
                }
              }}
            />
            <button type="submit" disabled={busy || !input.trim()}>
              Envoyer
            </button>
          </form>
          <p className={styles.note}>
            Prix de référence, devis écrit après brief. Ne partagez pas
            d’informations sensibles.{" "}
            <a href={CHATGPT_URL} target="_blank" rel="noopener noreferrer">
              Aussi sur ChatGPT
            </a>
          </p>
        </section>
      )}

      <button
        type="button"
        className={buttonStyles.button}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={
          open ? "Fermer l’assistant Carbone" : "Ouvrir l’assistant Carbone"
        }
      >
        <ChatIcon />
        <span className={buttonStyles.label}>Assistant Carbone</span>
      </button>
    </>
  );
}
