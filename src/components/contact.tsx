"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { siteConfig } from "@/content/site";
import {
  customOffers,
  maintenancePlans,
  websiteOffers,
  type PricingOffer,
} from "@/content/pricing";

type ServiceType =
  | "site-vitrine" | "ecommerce" | "application-web" | "application-mobile"
  | "plateforme" | "refonte" | "automatisation" | "audit" | "conseil" | "autre";

type Web3FormsResponse = { success?: boolean | string; message?: string };

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ADMIN_LEADS_ENDPOINT = "https://admin.carbone-tech.online/api/leads";
// Web3Forms documents this access key as public; it routes submissions to the
// recipient configured when the key is created. The build-time variable can
// override it; the public key below is the fallback so the form keeps working
// even if the GitHub Actions variable is missing.
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
  "561a9b65-13bd-4d5f-8936-69488320797a";

// Parcours court adapté : un besoin, un budget facultatif, un numéro WhatsApp.
// Le brief complet se fait après le premier échange, pas avant.
const services: { value: ServiceType; title: string; detail: string }[] = [
  { value: "site-vitrine", title: "Présenter mon activité", detail: "Un site qui présente votre activité, votre marque ou vos services" },
  { value: "ecommerce", title: "Vendre ou recevoir des réservations", detail: "Vendre, réserver ou prendre des commandes en ligne" },
  { value: "refonte", title: "Refaire mon site actuel", detail: "Moderniser le design, les contenus ou les fonctionnalités" },
  { value: "application-web", title: "Un espace client ou une application", detail: "Un outil interactif pour vos clients ou votre équipe" },
  { value: "audit", title: "Corriger ou entretenir l’existant", detail: "Bugs, lenteurs, mises à jour, évolutions" },
  { value: "conseil", title: "Je ne sais pas encore", detail: "On clarifie le besoin ensemble, sans engagement" },
];

const budgetRanges = [
  "Moins de 2 500 000 GNF",
  "2 500 000 à 5 000 000 GNF",
  "Plus de 5 000 000 GNF",
  "Je préfère en discuter",
];

const emailFieldLabels: Record<string, string> = {
  service: "Type de demande",
  project_name: "Projet / activité",
  budget_range: "Budget envisagé",
  name: "Nom du contact",
  email: "E-mail de réponse",
  phone: "Téléphone / WhatsApp",
  preferred_contact: "Moyen de contact préféré",
  data_consent: "Consentement",
  inquiry_mode: "Mode de demande",
  selected_offer: "Package choisi",
  reference_price_gnf: "Prix de référence en GNF",
  displayed_price: "Prix affiché au visiteur",
  displayed_currency: "Devise d’affichage",
  reference_rate: "Taux de référence",
  reference_rate_date: "Date du taux de référence",
  initial_package: "Package initial avant adaptation",
  package_choice: "Package ou discussion",
};

function FormField({ label, htmlFor, children, hint, required = false }: {
  label: string; htmlFor: string; children: ReactNode; hint?: string; required?: boolean;
}) {
  return (
    <div className="form-field">
      <label className="form-label" htmlFor={htmlFor}>{label}{required && <span className="form-required"> *</span>}</label>
      {children}
      {hint && <small className="form-hint">{hint}</small>}
    </div>
  );
}

type InquiryContext = {
  mode: "package" | "custom";
  offerCode: string;
  sourceOfferCode: string;
  currency: string;
  rate: number;
  rateDate: string;
};

const allPricingOffers: PricingOffer[] = [
  ...websiteOffers,
  ...customOffers,
  ...maintenancePlans,
];

const wizardStepTitles = [
  "De quoi avez-vous besoin ?",
  "Vous avez un budget en tête ?",
  "On vous répond sur WhatsApp ?",
] as const;

const TOTAL_STEPS = wizardStepTitles.length;

function subscribeToLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("carbone:locationchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("carbone:locationchange", callback);
  };
}

function getLocationSearch() {
  return window.location.search;
}

function getServerLocationSearch() {
  return "";
}

function parseInquiryContext(search: string): InquiryContext | null {
  const params = new URLSearchParams(search);
  const mode = params.get("carbone_request");
  if (mode !== "package" && mode !== "custom") return null;

  const offerCode = params.get("offer") ?? "";
  const offer = allPricingOffers.find((item) => item.code === offerCode);
  if (mode === "package" && !offer) return null;

  const sourceOfferCode = params.get("source_offer") ?? "";
  const sourceOffer = allPricingOffers.find((item) => item.code === sourceOfferCode);

  const requestedCurrency = params.get("currency")?.toUpperCase() ?? "GNF";
  const requestedRate = Number(params.get("rate") ?? "1");
  const validCurrency = /^[A-Z]{3}$/.test(requestedCurrency);
  const validRate = Number.isFinite(requestedRate) && requestedRate > 0 && requestedRate < 1000;
  const currency = validCurrency && validRate ? requestedCurrency : "GNF";
  const requestedRateDate = params.get("rate_date") ?? "";

  return {
    mode,
    offerCode: offer?.code ?? "",
    sourceOfferCode: sourceOffer?.code ?? "",
    currency,
    rate: currency === "GNF" ? 1 : requestedRate,
    rateDate: /^\d{4}-\d{2}-\d{2}$/.test(requestedRateDate) ? requestedRateDate : "",
  };
}

function updateInquiryUrlToCustom(sourceOfferCode?: string) {
  const params = new URLSearchParams(window.location.search);
  params.set("carbone_request", "custom");
  params.delete("offer");
  if (sourceOfferCode) params.set("source_offer", sourceOfferCode);
  const query = params.toString();
  window.history.replaceState(
    {},
    "",
    window.location.pathname + (query ? "?" + query : "") + window.location.hash,
  );
  window.dispatchEvent(new Event("carbone:locationchange"));
}

function formatMoney(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "GNF" ? 0 : 2,
    }).format(amount);
  } catch {
    return new Intl.NumberFormat("fr-FR").format(amount) + " " + currency;
  }
}

function formatOfferChoice(offer: PricingOffer, currency: string, rate: number) {
  const amount = formatMoney(
    offer.amounts.gnf * (currency === "GNF" ? 1 : rate),
    currency,
  );
  const startingAt = offer.amounts.from ? "À partir de " : "";
  const billingPeriod = offer.audience === "Maintenance mensuelle" ? " / mois" : "";
  return offer.name + " — " + startingAt + amount + billingPeriod;
}

function serviceForOffer(code: string): ServiceType {
  if (code === "05") return "ecommerce";
  if (code === "06") return "application-web";
  if (code.startsWith("CARE_")) return "audit";
  return "site-vitrine";
}

export function Contact({ projectWizard = false }: { projectWizard?: boolean }) {
  const locationSearch = useSyncExternalStore(
    subscribeToLocation,
    getLocationSearch,
    getServerLocationSearch,
  );
  const inquiryContext = useMemo(
    () => parseInquiryContext(locationSearch),
    [locationSearch],
  );
  const [manualSelectedService, setManualSelectedService] = useState<ServiceType | "">("");
  const [manualSelectedOfferCode, setManualSelectedOfferCode] = useState<string | null>(null);
  const [budgetChoice, setBudgetChoice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<"idle" | "success" | "error">("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

  const selectedOfferCode =
    manualSelectedOfferCode ?? inquiryContext?.offerCode ?? "discussion";
  const selectedOffer = selectedOfferCode === "discussion"
    ? undefined
    : allPricingOffers.find((offer) => offer.code === selectedOfferCode);
  const packageSelectedService = selectedOffer
    ? serviceForOffer(selectedOffer.code)
    : "";
  const sourceOffer = allPricingOffers.find(
    (offer) => offer.code === inquiryContext?.sourceOfferCode,
  );
  const sourceOfferService =
    projectWizard && inquiryContext?.mode === "custom" && sourceOffer
      ? serviceForOffer(sourceOffer.code)
      : "";
  const selectedService = manualSelectedService || packageSelectedService || sourceOfferService;
  const [modifiedPackageName, setModifiedPackageName] = useState("");
  const originalPackageName = sourceOffer?.name ?? modifiedPackageName;
  const showNeedSelectionStep = !projectWizard || inquiryContext?.mode !== "package";
  const [activeWizardStep, setActiveWizardStep] = useState(1);
  const currentWizardStep = Math.min(activeWizardStep, TOTAL_STEPS);
  const formRef = useRef<HTMLFormElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const previousWizardStep = useRef(currentWizardStep);

  useEffect(() => {
    if (projectWizard && previousWizardStep.current !== currentWizardStep) {
      stepHeadingRef.current?.focus();
    }
    previousWizardStep.current = currentWizardStep;
  }, [currentWizardStep, projectWizard]);

  const advanceWizard = () => {
    const panel = formRef.current?.querySelector<HTMLElement>(`[data-wizard-step="${currentWizardStep}"]`);
    const invalidField = panel?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      "input:invalid, select:invalid, textarea:invalid",
    );
    if (invalidField) {
      invalidField.reportValidity();
      invalidField.focus();
      return;
    }
    setActiveWizardStep((current) => Math.min(current + 1, TOTAL_STEPS));
  };

  const goBackWizard = () => {
    setActiveWizardStep((current) => Math.max(current - 1, 1));
  };

  const beginNeedModification = () => {
    if (!selectedOffer) return;
    setModifiedPackageName(selectedOffer.name);
    setManualSelectedService(packageSelectedService);
    setManualSelectedOfferCode("discussion");
    setBudgetChoice("");
    setActiveWizardStep(1);
    updateInquiryUrlToCustom(selectedOffer.code);
    setSubmissionState("idle");
    setSubmissionMessage("");
  };

  const inquiryCurrency = inquiryContext?.currency ?? "GNF";
  const inquiryRate = inquiryContext?.rate ?? 1;
  const convertedOfferPrice = selectedOffer
    ? formatMoney(
        selectedOffer.amounts.gnf * (inquiryCurrency === "GNF" ? 1 : inquiryRate),
        inquiryCurrency,
      )
    : "";

  const budgetOptions = selectedOffer
    ? [
        "Le prix de référence du package me convient",
        "Je préfère discuter du prix et du périmètre",
      ]
    : budgetRanges;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmissionState("error");
      setSubmissionMessage(
        "Le formulaire est temporairement indisponible. Consultez le lien GitHub affiché sous le formulaire.",
      );
      return;
    }

    setSubmitting(true);
    setSubmissionState("idle");
    setSubmissionMessage("");

    const formData = new FormData(form);
    const payload: Record<string, string> = {};

    for (const [key, value] of formData.entries()) {
      if (typeof value === "string" && value.trim() !== "") {
        // Web3Forms uses the reserved "email" field as the reply-to address.
        payload[key === "email" ? "email" : emailFieldLabels[key] ?? key] = value;
      }
    }

    const selectedServiceLabel = services.find((service) => service.value === payload["Type de demande"])?.title;
    if (selectedServiceLabel) payload["Type de demande"] = selectedServiceLabel;

    const packageChoice = formData.get("package_choice");
    if (typeof packageChoice === "string") {
      const submittedOffer = allPricingOffers.find((offer) => offer.code === packageChoice);
      payload["Package ou discussion"] = submittedOffer
        ? formatOfferChoice(submittedOffer, inquiryCurrency, inquiryRate)
        : "Je préfère discuter du prix";
    }

    payload.access_key = WEB3FORMS_ACCESS_KEY;
    payload.subject = selectedOffer
      ? "Demande de package " + selectedOffer.name + " — CARBONE"
      : "Nouvelle demande courte — CARBONE";
    payload.from_name = "CARBONE — Site web";
    payload.source_page = siteConfig.url + "/parlons-projet/";

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      // Envoi en parallèle : Web3Forms (email) + dashboard admin Carbone.
      // Succès si au moins un des deux reçoit la demande.
      const leadDetails = { ...payload };
      delete leadDetails.access_key;
      const leadMessage = [
        payload["Type de demande"] ? "Besoin : " + payload["Type de demande"] : "",
        payload["Projet / activité"] ? "Activité : " + payload["Projet / activité"] : "",
        payload["Budget envisagé"] ? "Budget : " + payload["Budget envisagé"] : "",
        payload["Package ou discussion"] ? "Package : " + payload["Package ou discussion"] : "",
      ].filter(Boolean).join("\n") || "Demande depuis le site Carbone.";
      const adminPromise = fetch(ADMIN_LEADS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: selectedService === "audit" ? "support" : "contact",
          name: payload["Nom du contact"] || "Visiteur du site",
          contact: payload["Téléphone / WhatsApp"] || payload.email || "",
          message: leadMessage,
          details: leadDetails,
          botcheck: formData.get("botcheck") ? "1" : "",
        }),
        signal: controller.signal,
      }).then((r) => r.ok).catch(() => false);
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }).catch(() => null);
      const result = response
        ? ((await response.json().catch(() => null)) as Web3FormsResponse | null)
        : null;
      const adminAccepted = await adminPromise;

      const accepted = result?.success === true || result?.success === "true";
      if ((!response || !response.ok || !accepted) && !adminAccepted) {
        throw new Error("Le service de réception n’a pas accepté la demande. Réessayez dans un instant.");
      }

      setSubmissionState("success");
      setSubmissionMessage("C’est envoyé. On vous écrit sur WhatsApp dès que possible.");
      form.reset();
    } catch (error) {
      setSubmissionState("error");
      // Ne jamais afficher le message technique du navigateur ou du prestataire.
      setSubmissionMessage(
        error instanceof Error && error.message.startsWith("Le service de réception")
          ? error.message
          : "L’envoi n’a pas abouti. Vérifiez votre connexion, puis réessayez.",
      );
    } finally {
      window.clearTimeout(timeout);
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className={projectWizard ? "contact-section project-intake-form" : "contact-section"} aria-labelledby="project-form-title">
      <div className="container contact-layout">
        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <div><span className="section-index">DEMANDE COURTE</span><h3 ref={stepHeadingRef} tabIndex={-1} id="project-form-title">{submissionState === "success" ? "C’est envoyé." : wizardStepTitles[currentWizardStep - 1]}</h3></div>
            <span className="form-required-note">3 étapes, 1 minute</span>
          </div>
          {submissionState !== "success" && (
            <div className="project-form-progress" aria-live="polite">
              <div className="project-form-progress-copy">
                <span className="project-form-progress-label">ÉTAPE {currentWizardStep} / {TOTAL_STEPS}</span>
                <span className="project-form-progress-title">{wizardStepTitles[currentWizardStep - 1]}</span>
              </div>
              <div
                className="project-form-progress-track"
                role="progressbar"
                aria-label="Progression de la demande"
                aria-valuemin={1}
                aria-valuemax={TOTAL_STEPS}
                aria-valuenow={currentWizardStep}
              >
                <span style={{ width: `${(currentWizardStep / TOTAL_STEPS) * 100}%` }} />
              </div>
            </div>
          )}

          {submissionState === "success" ? (
            <div className="contact-inquiry-summary" role="status">
              <span>DEMANDE TRANSMISE</span>
              <strong>{submissionMessage}</strong>
              <p>Le détail du projet se fera dans l’échange, pas dans un long formulaire.</p>
              <small>
                <Link href="/#projets">Voir nos réalisations en attendant</Link>
                {" · "}
                <Link href="/signaler-un-probleme/">Un problème sur un site déjà livré ?</Link>
              </small>
            </div>
          ) : (
          <form ref={formRef} className="brief-form" method="POST" action={WEB3FORMS_ENDPOINT} onSubmit={handleSubmit}>
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="carbone-company-website">Ne pas remplir</label>
              <input id="carbone-company-website" type="checkbox" name="botcheck" tabIndex={-1} />
            </div>

            <input type="hidden" name="inquiry_mode" value={
              selectedOffer ? "Package choisi" : "Discussion du prix"
            } />
            <input type="hidden" name="package_choice" value={selectedOffer?.code ?? "discussion"} />
            {!showNeedSelectionStep && selectedService && (
              <input type="hidden" name="service" value={selectedService} />
            )}
            <input type="hidden" name="initial_package" value={originalPackageName} />
            <input type="hidden" name="selected_offer" value={selectedOffer?.name ?? ""} />
            <input
              type="hidden"
              name="reference_price_gnf"
              value={selectedOffer
                ? (selectedOffer.amounts.from ? "À partir de " : "") +
                  formatMoney(selectedOffer.amounts.gnf, "GNF") +
                  (selectedOffer.audience === "Maintenance mensuelle" ? " / mois" : "")
                : ""}
            />
            <input
              type="hidden"
              name="displayed_price"
              value={selectedOffer
                ? (selectedOffer.amounts.from ? "À partir de " : "") +
                  convertedOfferPrice +
                  (selectedOffer.audience === "Maintenance mensuelle" ? " / mois" : "")
                : ""}
            />
            <input type="hidden" name="displayed_currency" value={selectedOffer ? inquiryCurrency : ""} />
            <input type="hidden" name="reference_rate" value={inquiryRate} />
            <input type="hidden" name="reference_rate_date" value={inquiryContext?.rateDate ?? ""} />
            <input type="hidden" name="preferred_contact" value="WhatsApp" />

            {(selectedOffer || inquiryContext?.mode === "custom") && (
              <div className="contact-inquiry-summary" role="status">
                <span>{selectedOffer ? "PACKAGE SÉLECTIONNÉ" : "DISCUSSION DU PRIX"}</span>
                <strong>{selectedOffer?.name ?? "Un budget à définir ensemble"}</strong>
                {selectedOffer && (
                  <p>
                    {selectedOffer.amounts.from ? "À partir de " : ""}
                    {convertedOfferPrice}
                    {" · Référence : "}
                    {formatMoney(selectedOffer.amounts.gnf, "GNF")}.
                  </p>
                )}
                <small>
                  Le prix affiché est indicatif ; le devis accepté fixera les conditions contractuelles.
                </small>
              </div>
            )}

            <div className="project-form-step project-need-step" data-wizard-step="1" hidden={currentWizardStep !== 1}>
              {originalPackageName && inquiryContext?.mode === "custom" && (
                <div className="project-need-change-note" role="status">
                  <span>ADAPTATION DU PACKAGE</span>
                  <strong>Le package {originalPackageName} n’est plus sélectionné.</strong>
                  <p>Votre demande est passée en discussion sur le prix. Précisez votre besoin ; le devis sera étudié selon ce nouveau besoin.</p>
                </div>
              )}
              {showNeedSelectionStep ? (
                <fieldset className="form-section">
                  <legend><span>01</span> De quoi avez-vous besoin ?</legend>
                  <p className="form-section-intro">Une seule réponse. On s’occupe du reste.</p>
                  <div className="form-service-grid">
                    {services.map((service, index) => (
                      <label className={selectedService === service.value ? "form-service-option selected" : "form-service-option"} key={service.value}>
                        <input
                          type="radio"
                          name="service"
                          value={service.value}
                          required
                          checked={selectedService === service.value}
                          onChange={() => {
                            setManualSelectedService(service.value);
                            setSubmissionState("idle");
                            setSubmissionMessage("");
                            setActiveWizardStep(2);
                          }}
                        />
                        <span className="form-service-number">{String(index + 1).padStart(2, "0")}</span>
                        <span className="form-service-copy"><strong>{service.title}</strong><small>{service.detail}</small></span>
                        <span className="form-service-indicator" aria-hidden="true">↗</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                selectedOffer && packageSelectedService && (
                  <div className="project-package-need">
                    <div className="project-package-need-copy">
                      <span>BESOIN ASSOCIÉ AU PACKAGE</span>
                      <strong>{services.find((service) => service.value === packageSelectedService)?.title}</strong>
                      <small>Prérempli à partir du package choisi. Encore deux étapes courtes.</small>
                    </div>
                    <button type="button" onClick={beginNeedModification}>
                      Modifier mon besoin <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                )
              )}
              <div className="project-form-step-navigation">
                <button type="button" className="project-form-step-next" disabled={!selectedService} onClick={advanceWizard}>
                  Continuer <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="project-form-step" data-wizard-step="2" hidden={currentWizardStep !== 2}>
              <fieldset className="form-section">
                <legend><span>02</span> Vous avez un budget en tête ?</legend>
                <p className="form-section-intro">
                  {selectedOffer
                    ? "Le prix du package est une référence. Le prix et le périmètre se discutent."
                    : "Notre entrée est à 2 500 000 GNF, à titre de référence. Le prix et le périmètre se discutent, quel que soit votre budget."}
                </p>
                <div className="form-service-grid" role="group" aria-label="Budget envisagé">
                  {budgetOptions.map((option) => (
                    <label className={budgetChoice === option ? "form-service-option selected" : "form-service-option"} key={option}>
                      <input
                        type="radio"
                        name="budget_range"
                        value={option}
                        checked={budgetChoice === option}
                        onChange={() => {
                          setBudgetChoice(option);
                          setActiveWizardStep(3);
                        }}
                      />
                      <span className="form-service-copy"><strong>{option}</strong></span>
                      <span className="form-service-indicator" aria-hidden="true">↗</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="project-form-step-navigation">
                <button type="button" className="project-form-step-back" onClick={goBackWizard}>
                  Retour
                </button>
                <button
                  type="button"
                  className="project-form-step-next"
                  onClick={() => {
                    setBudgetChoice("Je préfère en discuter");
                    setActiveWizardStep(3);
                  }}
                >
                  Passer cette étape <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="project-form-step" data-wizard-step="3" hidden={currentWizardStep !== 3}>
              <fieldset className="form-section">
                <legend><span>03</span> On vous répond sur WhatsApp ?</legend>
                <FormField label="Numéro WhatsApp" htmlFor="carbone-phone" required hint="C’est le seul champ obligatoire. On vous écrit, on ne vous appelle pas sans prévenir.">
                  <input
                    type="tel"
                    id="carbone-phone"
                    name="phone"
                    aria-label="Numéro WhatsApp"
                    autoComplete="tel"
                    required
                    pattern="(?=(?:\D*\d){8,})\+?[0-9 .\(\)\-]{8,}"
                    title="Entrez un numéro valide, par exemple +224 6XX XX XX XX"
                    placeholder="+224 ..."
                  />
                </FormField>
                <FormField label="Votre activité, en quelques mots (facultatif)" htmlFor="carbone-project-name">
                  <input id="carbone-project-name" type="text" name="project_name" aria-label="Votre activité, en quelques mots" placeholder="Ex. : Hôtel à Conakry, 12 chambres" />
                </FormField>
                <div className="form-grid-two">
                  <FormField label="Votre nom (facultatif)" htmlFor="carbone-name">
                    <input id="carbone-name" type="text" name="name" aria-label="Votre nom" autoComplete="name" placeholder="Votre nom" />
                  </FormField>
                  <FormField label="E-mail (facultatif)" htmlFor="carbone-email">
                    <input id="carbone-email" type="email" name="email" aria-label="Adresse e-mail" autoComplete="email" placeholder="vous@exemple.com" />
                  </FormField>
                </div>
                <label className="form-consent">
                  <input type="checkbox" name="data_consent" value="Oui" required />
                  <span>J’accepte d’être recontacté sur ce numéro pour traiter ma demande. Consultez notre <Link href="/politique-de-confidentialite/">politique de confidentialité</Link>.</span>
                </label>
              </fieldset>
              <div className="project-form-step-navigation project-form-step-navigation--final">
                <button type="button" className="project-form-step-back" onClick={goBackWizard}>
                  Retour
                </button>
              </div>
            </div>

            {submissionState === "error" && (
              <p className="form-feedback error" role="status" aria-live="polite">
                {submissionMessage}
              </p>
            )}

            {currentWizardStep === TOTAL_STEPS && (
              <div className="form-footer">
                <p>Vos coordonnées servent uniquement à traiter votre demande.</p>
                <button className="neo-button form-submit" type="submit" disabled={!selectedService || submitting}>
                  {submitting ? "Envoi en cours..." : "Envoyer ma demande"}
                  <span aria-hidden="true">{submitting ? "…" : "↗"}</span>
                </button>
              </div>
            )}
          </form>
          )}
          <p className="form-provider-note">
            L’envoi arrive dans le tableau de bord CARBONE et par e-mail via Web3Forms, un prestataire externe de réception des formulaires. Consultez aussi le <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">profil GitHub public de CARBONE (@carbonegroup)</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
