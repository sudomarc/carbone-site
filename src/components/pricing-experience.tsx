"use client";

import { useEffect, useState } from "react";
import {
  customOffers,
  maintenancePlans,
  websiteOffers,
  type PricingOffer,
} from "@/content/pricing";

type RateEntry = {
  date: string;
  base: string;
  quote: string;
  rate: number;
};

type RateInfo = {
  value: number | null;
  date: string | null;
};

type CountryCurrencyEntry = {
  alpha2: string;
  currency: string | null;
};


function formatCurrency(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "GNF" ? 0 : 2,
    }).format(amount);
  } catch {
    return new Intl.NumberFormat("fr-FR", {
      maximumFractionDigits: currency === "GNF" ? 0 : 2,
    }).format(amount) + " " + currency;
  }
}

function formatPrice(offer: PricingOffer, currency: string, rate: RateInfo) {
  const prefix = offer.amounts.from ? "À partir de " : "";
  if (currency !== "GNF" && rate.value === null) {
    return prefix + formatCurrency(offer.amounts.gnf, "GNF");
  }
  return prefix + formatCurrency(
    offer.amounts.gnf * (currency === "GNF" ? 1 : rate.value ?? 1),
    currency,
  );
}

function quoteHref(
  mode: "package" | "custom" | "maintenance",
  offer: PricingOffer | undefined,
  currency: string,
  rate: RateInfo,
) {
  const conversionAvailable = currency === "GNF" || rate.value !== null;
  const displayedCurrency = conversionAvailable ? currency : "GNF";
  const displayedRate = displayedCurrency === "GNF" ? 1 : rate.value;
  const params = new URLSearchParams({
    carbone_request: mode,
    currency: displayedCurrency,
    rate: String(displayedRate ?? 1),
  });
  if (displayedCurrency !== "GNF" && rate.date) params.set("rate_date", rate.date);
  if (offer) params.set("offer", offer.code);
  return "/parlons-projet/?" + params.toString();
}

function PriceValue({
  offer,
  currency,
  rate,
  monthly = false,
}: {
  offer: PricingOffer;
  currency: string;
  rate: RateInfo;
  monthly?: boolean;
}) {
  return (
    <div className="pricing-price-single">
      <span>
        {monthly
          ? "Tarif mensuel"
          : currency === "GNF"
            ? "Prix de référence"
            : "Estimation convertie"}
      </span>
      <strong>{formatPrice(offer, currency, rate)}</strong>
      {monthly && <small>Par mois, selon le périmètre du contrat.</small>}
    </div>
  );
}

function OfferCard({
  offer,
  featured,
  currency,
  rate,
}: {
  offer: PricingOffer;
  featured: boolean;
  currency: string;
  rate: RateInfo;
}) {
  return (
    <article className={featured ? "pricing-card is-featured" : "pricing-card"}>
      <div className="pricing-card-topline">
        <span className="pricing-number">{offer.code}</span>
        {featured && <span className="pricing-featured-label">OFFRE PRINCIPALE</span>}
      </div>
      <span className="pricing-category">{offer.audience}</span>
      <h3>{offer.name}</h3>
      <p className="pricing-card-description">{offer.summary}</p>
      <PriceValue offer={offer} currency={currency} rate={rate} />
      <ul className="pricing-feature-list">
        {offer.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      <a
        className="pricing-card-link pricing-package-link"
        href={quoteHref("package", offer, currency, rate)}
      >
        Choisir ce package <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

type PackageNeed = {
  id: string;
  label: string;
  offerCode: string | null;
  reason: string;
};

const packageNeeds: PackageNeed[] = [
  {
    id: "presenter-offre",
    label: "Présenter mon activité ou une offre",
    offerCode: "01",
    reason: "Une seule page claire suffit pour présenter votre activité et guider les visiteurs vers un contact ou une action.",
  },
  {
    id: "presenter-services",
    label: "Présenter mes services et être contacté",
    offerCode: "02",
    reason: "Quelques pages pour vos services, un formulaire de contact et les liens utiles comme WhatsApp ou Google Maps.",
  },
  {
    id: "demandes-reservations",
    label: "Recevoir des demandes ou réservations",
    offerCode: "03",
    reason: "Un site plus structuré, avec des formulaires personnalisés pour recevoir des demandes ou des réservations, et un blog si besoin. Le périmètre exact est confirmé dans le devis.",
  },
  {
    id: "vendre-en-ligne",
    label: "Vendre en ligne",
    offerCode: "05",
    reason: "Catalogue, panier, parcours de commande et administration des produits et des commandes.",
  },
  {
    id: "espace-client",
    label: "Espace client ou application métier",
    offerCode: "06",
    reason: "Des comptes utilisateurs, des rôles et des tableaux de bord : c’est une application web, cadrée selon vos règles métier.",
  },
  {
    id: "image-premium",
    label: "Un grand site, image premium",
    offerCode: "04",
    reason: "Plus de pages, une direction artistique approfondie et des interactions sur mesure pour une image de marque forte.",
  },
  {
    id: "refonte",
    label: "Refaire mon site existant",
    offerCode: null,
    reason: "Une refonte dépend de l’existant : décrivez votre site actuel dans le brief, ou laissez l’assistant Carbone vous aider à choisir la formule adaptée.",
  },
  {
    id: "je-ne-sais-pas",
    label: "Je ne sais pas encore",
    offerCode: null,
    reason: "Pas de souci : l’assistant Carbone peut vous poser quelques questions sur votre activité et vous recommander une formule, sans engagement.",
  },
];

function PackageGuide({ currency, rate }: { currency: string; rate: RateInfo }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = packageNeeds.find((need) => need.id === selectedId) ?? null;
  const recommended = selected?.offerCode
    ? [...websiteOffers, ...customOffers].find((offer) => offer.code === selected.offerCode)
    : undefined;

  return (
    <div className="package-guide">
      <h3 className="package-guide-title">Vous hésitez ? Dites-nous votre besoin.</h3>
      <p className="package-guide-intro">
        Choisissez ce qui ressemble le plus à votre projet, on vous recommande la formule adaptée.
      </p>
      <div className="package-guide-options" role="group" aria-label="Votre besoin principal">
        {packageNeeds.map((need) => (
          <button
            key={need.id}
            type="button"
            className={need.id === selectedId ? "package-guide-option is-selected" : "package-guide-option"}
            aria-pressed={need.id === selectedId}
            onClick={() => setSelectedId(need.id)}
          >
            {need.label}
          </button>
        ))}
      </div>
      {selected && (
        <div className="package-guide-result" aria-live="polite">
          {recommended ? (
            <>
              <p className="package-guide-recommendation">
                Formule recommandée : <strong>{recommended.name}</strong> ({recommended.audience}) —{" "}
                {formatPrice(recommended, currency, rate)}
                {currency === "GNF" ? ", prix de référence" : ", estimation convertie"}.
              </p>
              <p>{selected.reason}</p>
              <p className="package-guide-note">
                Le prix final est confirmé par un devis écrit après votre brief.
              </p>
              <div className="package-guide-actions">
                <a
                  className="pricing-card-link pricing-package-link"
                  href={quoteHref("package", recommended, currency, rate)}
                >
                  Partir avec cette formule <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="package-guide-assistant"
                  href="https://chatgpt.com/b/carbone-technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Être guidé par l’assistant Carbone <span aria-hidden="true">↗</span>
                </a>
              </div>
            </>
          ) : (
            <>
              <p>{selected.reason}</p>
              <div className="package-guide-actions">
                <a
                  className="pricing-card-link pricing-package-link"
                  href="https://chatgpt.com/b/carbone-technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Être guidé par l’assistant Carbone <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="package-guide-assistant"
                  href={quoteHref("custom", undefined, currency, rate)}
                >
                  Décrire mon projet dans le brief <span aria-hidden="true">↗</span>
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function PricingExperience({ view = "project" }: { view?: "project" | "maintenance" }) {
  const [currency, setCurrency] = useState("GNF");
  const [rate, setRate] = useState<RateInfo>({ value: null, date: null });

  useEffect(() => {
    const consentStorageKey = "carbone-cookie-consent";
    const consentChangeEvent = "carbone:cookie-consent-change";
    let active = true;
    let controller: AbortController | null = null;
    let timeoutId: number | null = null;

    const keepReferenceCurrency = () => {
      setCurrency("GNF");
      setRate({ value: 1, date: null });
    };

    const hasRegionalConsent = () => {
      try {
        const raw = window.localStorage.getItem(consentStorageKey);
        if (!raw) return false;
        const saved = JSON.parse(raw) as {
          version?: unknown;
          regionalPersonalization?: unknown;
          expiresAt?: unknown;
        };
        return (
          saved.version === 2 &&
          saved.regionalPersonalization === true &&
          typeof saved.expiresAt === "number" &&
          saved.expiresAt > Date.now()
        );
      } catch {
        return false;
      }
    };

    const detectCurrency = async () => {
      controller?.abort();
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      controller = new AbortController();
      const requestController = controller;
      const requestTimeoutId = window.setTimeout(() => requestController.abort(), 10_000);
      timeoutId = requestTimeoutId;

      try {
        // This request runs only after the visitor enables regional adaptation.
        // The provider receives the connection IP; browser GPS is never requested.
        const locationResponse = await fetch(
          "https://ipaddress.you/api/ip",
          { cache: "no-store", signal: requestController.signal },
        );
        if (!locationResponse.ok) {
          throw new Error("Le pays n’a pas pu être estimé à partir de la connexion.");
        }

        const location = await locationResponse.json() as {
          geo_city?: { country?: { iso_code?: string } | null } | null;
        };
        const countryCode = location.geo_city?.country?.iso_code?.toUpperCase();
        if (!countryCode || !/^[A-Z]{2}$/.test(countryCode)) {
          throw new Error("La localisation réseau n’a pas fourni de pays exploitable.");
        }

        const countriesResponse = await fetch(
          "https://staticdata.dev/v1/countries.min.json",
          { cache: "force-cache", signal: requestController.signal },
        );
        if (!countriesResponse.ok) {
          throw new Error("Le catalogue des devises est indisponible.");
        }

        const countryCatalog = await countriesResponse.json() as CountryCurrencyEntry[];
        const countryRecord = countryCatalog.find((entry) => entry.alpha2 === countryCode);
        const currencyCode = countryRecord?.currency?.toUpperCase() ??
          (countryCode === "XK" ? "EUR" : undefined);
        if (!currencyCode || !/^[A-Z]{3}$/.test(currencyCode)) {
          throw new Error("Aucune devise de référence n’est disponible pour ce pays.");
        }

        if (!active || requestController.signal.aborted) return;
        setCurrency(currencyCode);

        if (currencyCode === "GNF") {
          setRate({ value: 1, date: null });
          return;
        }

        setRate({ value: null, date: null });
        const rateUrl = new URL("https://api.frankfurter.dev/v2/rates");
        rateUrl.searchParams.set("base", "GNF");
        rateUrl.searchParams.set("quotes", currencyCode);
        const rateResponse = await fetch(rateUrl.toString(), {
          cache: "no-store",
          signal: requestController.signal,
        });
        if (!rateResponse.ok) {
          throw new Error("Le taux de conversion n’est pas disponible.");
        }

        const entries = await rateResponse.json() as RateEntry[] | RateEntry;
        const rows = Array.isArray(entries) ? entries : [entries];
        const entry = rows.find((item) => item.quote === currencyCode);
        if (!entry || !Number.isFinite(entry.rate) || entry.rate <= 0) {
          throw new Error("Aucun taux de conversion fiable n’a été retourné.");
        }

        if (!active || requestController.signal.aborted) return;
        setRate({ value: entry.rate, date: entry.date });
      } catch {
        if (!active || requestController.signal.aborted) return;
        keepReferenceCurrency();
      } finally {
        if (timeoutId === requestTimeoutId) {
          window.clearTimeout(requestTimeoutId);
          timeoutId = null;
        }
      }
    };

    const syncRegionalPreference = () => {
      if (!hasRegionalConsent()) {
        controller?.abort();
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        timeoutId = null;
        keepReferenceCurrency();
        return;
      }
      void detectCurrency();
    };

    const syncRegionalPreferenceFromStorage = (event: StorageEvent) => {
      if (event.key === consentStorageKey || event.key === null) {
        syncRegionalPreference();
      }
    };

    window.addEventListener(consentChangeEvent, syncRegionalPreference);
    window.addEventListener("storage", syncRegionalPreferenceFromStorage);
    syncRegionalPreference();

    return () => {
      active = false;
      controller?.abort();
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      window.removeEventListener(consentChangeEvent, syncRegionalPreference);
      window.removeEventListener("storage", syncRegionalPreferenceFromStorage);
    };
  }, []);

  const displayedCurrency = rate.value === null ? "GNF" : currency;
  const allOffers = [...websiteOffers, ...customOffers];

  return (
    <>
      {view === "project" && (
        <section className="pricing-section container" id="offres" aria-labelledby="offers-title">
          <div className="pricing-section-heading">
            <h2 id="offers-title">Choisissez une formule.</h2>
          </div>

          <PackageGuide currency={displayedCurrency} rate={rate} />

          <div className="pricing-grid">
            {allOffers.map((offer) => (
              <OfferCard
                key={offer.code}
                offer={offer}
                featured={offer.code === "03"}
                currency={displayedCurrency}
                rate={rate}
              />
            ))}
          </div>
        </section>
      )}

      {view === "maintenance" ? (
        <section className="pricing-care-section" id="maintenance" aria-labelledby="care-title">
          <div className="container">
            <div className="pricing-section-heading">
              <h2 id="care-title">Comparez les trois forfaits.</h2>
            </div>
            <div className="pricing-care-grid">
              {maintenancePlans.map((plan, index) => (
                <article
                  className={index === 1 ? "pricing-care-card is-featured" : "pricing-care-card"}
                  key={plan.code}
                >
                  <span className="pricing-category">{plan.audience}</span>
                  <h3>{plan.name}</h3>
                  <p className="pricing-care-description">{plan.summary}</p>
                  <PriceValue offer={plan} currency={displayedCurrency} rate={rate} monthly />
                  <ul className="pricing-feature-list">
                    {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <a
                    className="pricing-card-link pricing-package-link"
                    href={quoteHref("package", plan, currency, rate)}
                  >
                    Choisir ce forfait <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
            <p className="pricing-disclaimer">
              Les heures incluses ne sont pas cumulables. Les développements, nouvelles
              fonctionnalités et interventions hors périmètre font l’objet d’un devis distinct.
              L’hébergement, le domaine et les licences sont facturés séparément sauf mention contraire.
            </p>
          </div>
        </section>
      ) : (
        <div className="container pricing-discussion-choice">
          <a
            className="pricing-choice-link pricing-choice-link--maintenance"
            href={quoteHref("maintenance", undefined, currency, rate)}
          >
            Je préfère la maintenance <span aria-hidden="true">↗</span>
          </a>
          <a
            className="pricing-choice-link pricing-choice-link--custom"
            href={quoteHref("custom", undefined, currency, rate)}
          >
            Je préfère discuter du prix <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </>
  );
}
