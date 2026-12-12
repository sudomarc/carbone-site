import styles from "./assistant-button.module.css";

export function AssistantButton() {
  return (
    <a
      className={styles.button}
      href="https://chatgpt.com/b/carbone-technologies"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec l’assistant Carbone sur ChatGPT (nouvel onglet)"
    >
      <svg
        className={styles.icon}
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
      <span className={styles.label}>Assistant Carbone</span>
    </a>
  );
}
