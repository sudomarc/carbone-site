import { ChatbotWidget } from "./chatbot-widget";

/**
 * Bouton flottant « Assistant Carbone ».
 * Ouvre le chatbot intégré dès que le proxy Nvidia est configuré
 * (voir chatbot-widget.tsx et chat-proxy/README.md) ; en attendant,
 * garde le lien vers l'assistant ChatGPT, qui reste aussi en footer/contact.
 */
export function AssistantButton() {
  return <ChatbotWidget />;
}
