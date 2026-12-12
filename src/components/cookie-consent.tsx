"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import styles from "./cookie-consent.module.css";

const CONSENT_STORAGE_KEY = "carbone-cookie-consent";
const CONSENT_VERSION = 2;
const CONSENT_DURATION_MS = 180 * 24 * 60 * 60 * 1000;
const GOOGLE_TAG_MANAGER_ID = "GTM-NP4ZWGNF";
const OPEN_PREFERENCES_EVENT = "carbone:open-cookie-preferences";
const CONSENT_CHANGE_EVENT = "carbone:cookie-consent-change";

type ConsentChoices = {
  analytics: boolean;
  marketing: boolean;
  regionalPersonalization: boolean;
};

type StoredConsent = ConsentChoices & {
  version: number;
  savedAt: number;
  expiresAt: number;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    __carboneGtmRequested?: boolean;
    __carboneGtmLoaded?: boolean;
  }
}

const DEFAULT_CHOICES: ConsentChoices = {
  analytics: false,
  marketing: false,
  regionalPersonalization: false,
};

function parseStoredConsent(raw: string | null): StoredConsent | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;

    const candidate = value as Partial<StoredConsent>;
    if (
      candidate.version !== CONSENT_VERSION ||
      typeof candidate.analytics !== "boolean" ||
      typeof candidate.marketing !== "boolean" ||
      typeof candidate.regionalPersonalization !== "boolean" ||
      typeof candidate.savedAt !== "number" ||
      typeof candidate.expiresAt !== "number" ||
      candidate.expiresAt <= Date.now()
    ) {
      return null;
    }

    return {
      version: CONSENT_VERSION,
      analytics: candidate.analytics,
      marketing: candidate.marketing,
      regionalPersonalization: candidate.regionalPersonalization,
      savedAt: candidate.savedAt,
      expiresAt: candidate.expiresAt,
    };
  } catch {
    return null;
  }
}

function readSavedConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    const saved = parseStoredConsent(raw);
    if (!saved && raw) window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    return saved;
  } catch {
    return null;
  }
}

function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  };
}

function getConsentSnapshot() {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return parseStoredConsent(raw) ? raw ?? "none" : "none";
  } catch {
    return "none";
  }
}

function getServerConsentSnapshot() {
  return "pending";
}

function createStoredConsent(choices: ConsentChoices): StoredConsent {
  const savedAt = Date.now();
  return {
    version: CONSENT_VERSION,
    analytics: choices.analytics,
    marketing: choices.marketing,
    regionalPersonalization: choices.regionalPersonalization,
    savedAt,
    expiresAt: savedAt + CONSENT_DURATION_MS,
  };
}

function googleConsentState(choices: ConsentChoices) {
  return {
    analytics_storage: choices.analytics ? "granted" : "denied",
    ad_storage: choices.marketing ? "granted" : "denied",
    ad_user_data: choices.marketing ? "granted" : "denied",
    ad_personalization: choices.marketing ? "granted" : "denied",
    personalization_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  };
}

function applyGoogleTagManagerConsent(choices: ConsentChoices) {
  const hasOptionalConsent = choices.analytics || choices.marketing;
  const isRequested = window.__carboneGtmRequested === true;

  if (!isRequested && !hasOptionalConsent) return;

  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  const gtag = (...args: unknown[]) => {
    dataLayer.push(args);
  };

  if (!hasOptionalConsent) {
    if (isRequested && !window.__carboneGtmLoaded) {
      // Remove stale grants and the pending start event before cancelling a load.
      for (let index = dataLayer.length - 1; index >= 0; index -= 1) {
        const item = dataLayer[index];
        if (
          (Array.isArray(item) && item[0] === "consent" && item[1] === "update") ||
          (typeof item === "object" &&
            item !== null &&
            "event" in item &&
            item.event === "gtm.js")
        ) {
          dataLayer.splice(index, 1);
        }
      }

      const deniedUpdate = ["consent", "update", googleConsentState(choices)];
      dataLayer.push(deniedUpdate);
      document.querySelector<HTMLScriptElement>("script[data-carbone-gtm]")?.remove();
      window.__carboneGtmRequested = false;
    } else if (isRequested) {
      gtag("consent", "update", googleConsentState(choices));
    }
    return;
  }

  if (!isRequested) {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      personalization_storage: "denied",
      functionality_storage: "granted",
      security_storage: "granted",
    });
  }

  gtag("consent", "update", googleConsentState(choices));

  if (isRequested) return;

  gtag("js", new Date());
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtm.js?id=" + GOOGLE_TAG_MANAGER_ID;
  script.dataset.carboneGtm = "true";
  script.addEventListener(
    "load",
    () => {
      if (script.isConnected) window.__carboneGtmLoaded = true;
    },
    { once: true }
  );
  script.addEventListener(
    "error",
    () => {
      if (!script.isConnected) return;
      window.__carboneGtmRequested = false;
      window.__carboneGtmLoaded = false;
      script.remove();
    },
    { once: true }
  );

  window.__carboneGtmRequested = true;
  document.head.appendChild(script);
}

export function CookiePreferencesButton() {
  return (
    <button
      className={styles.footerSettingsButton}
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
    >
      Gérer mes préférences
    </button>
  );
}

export function CookieConsent() {
  const consentSnapshot = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );
  const [modeOverride, setMode] = useState<"banner" | "settings" | "hidden" | null>(null);
  const [choices, setChoices] = useState<ConsentChoices>(DEFAULT_CHOICES);
  const mode =
    modeOverride ??
    (consentSnapshot === "none" ? "banner" : null);
  const titleId = useId();
  const descriptionId = useId();
  const analyticsId = useId();
  const marketingId = useId();
  const regionalPersonalizationId = useId();

  useEffect(() => {
    const openPreferences = () => {
      const current = readSavedConsent();
      setChoices(
        current
          ? {
              analytics: current.analytics,
              marketing: current.marketing,
              regionalPersonalization: current.regionalPersonalization,
            }
          : DEFAULT_CHOICES
      );
      setMode("settings");
    };

    const syncFromStorage = (event: StorageEvent) => {
      if (event.key !== CONSENT_STORAGE_KEY && event.key !== null) return;
      setMode(readSavedConsent() ? "hidden" : "banner");
    };

    window.addEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  useEffect(() => {
    if (consentSnapshot === "pending") return;
    const saved = readSavedConsent();
    applyGoogleTagManagerConsent(
      saved
        ? {
            analytics: saved.analytics,
            marketing: saved.marketing,
            regionalPersonalization: saved.regionalPersonalization,
          }
        : DEFAULT_CHOICES
    );
  }, [consentSnapshot]);

  function saveChoices(nextChoices: ConsentChoices) {
    const consent = createStoredConsent(nextChoices);

    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify(consent)
      );
    } catch {
      // The selection still applies to the current page when storage is unavailable.
    }

    setChoices(nextChoices);
    applyGoogleTagManagerConsent(nextChoices);
    setMode("hidden");
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  }

  if (!mode || mode === "hidden") return null;

  return (
    <div className={styles.root}>
      <section
        className={styles.panel}
        role="region"
        aria-labelledby={titleId}
        aria-describedby={mode === "banner" ? descriptionId : undefined}
      >
        {mode === "banner" ? (
          <div className={styles.bannerLayout}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}>CARBONE / CONFIDENTIALITÉ</p>
              <h2 className={styles.title} id={titleId}>
                Vos choix de confidentialité
              </h2>
              <p className={styles.description} id={descriptionId}>
                Les outils de mesure d’audience et de marketing, ainsi que
                l’adaptation régionale des devises, restent désactivés sans votre
                choix explicite : ignorer ce bandeau ne vaut pas acceptation.
                Vous pouvez accepter, refuser ou régler chaque préférence
                séparément. Ce choix concerne les cookies uniquement, pas les
                conditions d’utilisation du site.
              </p>
              <div className={styles.policyLinks}>
                <Link href="/politique-de-cookies/">Politique de cookies</Link>
                <span aria-hidden="true">·</span>
                <Link href="/politique-de-confidentialite/">Confidentialité</Link>
                <span aria-hidden="true">·</span>
                <Link href="/conditions-generales-d-utilisation/">Conditions d’utilisation</Link>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.choiceButton}
                type="button"
                onClick={() =>
                  saveChoices({
                    analytics: true,
                    marketing: true,
                    regionalPersonalization: true,
                  })
                }
              >
                Tout accepter
              </button>
              <button
                className={styles.choiceButton}
                type="button"
                onClick={() => saveChoices(DEFAULT_CHOICES)}
              >
                Tout refuser
              </button>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => setMode("settings")}
              >
                Personnaliser
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.settingsLayout}>
            <div className={styles.settingsHeader}>
              <div>
                <p className={styles.eyebrow}>CARBONE / PRÉFÉRENCES</p>
                <h2 className={styles.title} id={titleId}>
                  Gérer mes préférences
                </h2>
              </div>
              <button
                className={styles.closeButton}
                type="button"
                onClick={() => setMode(readSavedConsent() ? "hidden" : "banner")}
                aria-label="Fermer les préférences"
              >
                ×
              </button>
            </div>

            <p className={styles.description}>
              Les fonctions indispensables restent actives. La mesure d’audience,
              le marketing et l’adaptation régionale sont facultatifs et désactivés
              par défaut.
            </p>

            <div className={styles.categories}>
              <div className={styles.category}>
                <div className={styles.categoryCopy}>
                  <span className={styles.categoryTitle}>
                    Fonctionnement et préférences
                  </span>
                  <p>
                    Mémorisation de votre choix de consentement et fonctions
                    indispensables au service.
                  </p>
                </div>
                <span className={styles.alwaysOn}>Toujours actifs</span>
              </div>

              <label className={styles.category} htmlFor={analyticsId}>
                <span className={styles.categoryCopy}>
                  <span className={styles.categoryTitle}>Mesure d’audience</span>
                  <span className={styles.categoryDescription}>
                    Autorise les outils d’analyse à mesurer la fréquentation et
                    l’utilisation du site.
                  </span>
                </span>
                <input
                  className={styles.toggle}
                  id={analyticsId}
                  type="checkbox"
                  checked={choices.analytics}
                  onChange={(event) =>
                    setChoices((current) => ({
                      ...current,
                      analytics: event.target.checked,
                    }))
                  }
                />
              </label>

              <label className={styles.category} htmlFor={marketingId}>
                <span className={styles.categoryCopy}>
                  <span className={styles.categoryTitle}>Marketing</span>
                  <span className={styles.categoryDescription}>
                    Autorise les balises marketing et publicitaires éventuellement
                    configurées dans Google Tag Manager.
                  </span>
                </span>
                <input
                  className={styles.toggle}
                  id={marketingId}
                  type="checkbox"
                  checked={choices.marketing}
                  onChange={(event) =>
                    setChoices((current) => ({
                      ...current,
                      marketing: event.target.checked,
                    }))
                  }
                />
              </label>

              <label className={styles.category} htmlFor={regionalPersonalizationId}>
                <span className={styles.categoryCopy}>
                  <span className={styles.categoryTitle}>Adaptation régionale</span>
                  <span className={styles.categoryDescription}>
                    Autorise l’estimation approximative du pays à partir de l’adresse IP
                    pour adapter la devise des tarifs. Aucun accès GPS n’est demandé.
                    Sans cette autorisation, les prix restent affichés en GNF.
                  </span>
                </span>
                <input
                  className={styles.toggle}
                  id={regionalPersonalizationId}
                  type="checkbox"
                  checked={choices.regionalPersonalization}
                  onChange={(event) =>
                    setChoices((current) => ({
                      ...current,
                      regionalPersonalization: event.target.checked,
                    }))
                  }
                />
              </label>
            </div>

            <div className={styles.settingsActions}>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => saveChoices(DEFAULT_CHOICES)}
              >
                Tout refuser
              </button>
              <button
                className={styles.choiceButton}
                type="button"
                onClick={() => saveChoices(choices)}
              >
                Enregistrer mes choix
              </button>
            </div>

            <div className={styles.policyLinks}>
              <Link href="/politique-de-cookies/">Politique de cookies</Link>
              <span aria-hidden="true">·</span>
              <button type="button" onClick={() => setMode("banner")}>
                Retour
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
