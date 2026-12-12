"use client";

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
// Web3Forms documents this access key as public; it routes submissions to the
// recipient configured when the key is created. The build-time variable can
// override it; the public key below is the fallback so the form keeps working
// even if the GitHub Actions variable is missing.
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
  "561a9b65-13bd-4d5f-8936-69488320797a";

const services: { value: ServiceType; title: string; detail: string }[] = [
  { value: "site-vitrine", title: "Site web vitrine", detail: "Présenter une activité, une marque ou des services" },
  { value: "ecommerce", title: "E-commerce / réservation", detail: "Vendre, réserver ou prendre des commandes en ligne" },
  { value: "application-web", title: "Application web", detail: "Créer un outil interactif accessible par navigateur" },
  { value: "application-mobile", title: "Application mobile", detail: "Développer une application Android ou iOS" },
  { value: "plateforme", title: "Plateforme métier / SaaS", detail: "Centraliser une activité et ses opérations" },
  { value: "refonte", title: "Refonte de site existant", detail: "Moderniser le design, les contenus ou les fonctionnalités" },
  { value: "automatisation", title: "Automatisation / intégration", detail: "Connecter des outils et supprimer les tâches répétitives" },
  { value: "audit", title: "Audit / maintenance", detail: "Corriger ou améliorer un produit existant" },
  { value: "conseil", title: "Conseil / cadrage", detail: "Clarifier le besoin et définir la bonne solution" },
  { value: "autre", title: "Autre demande", detail: "Un besoin spécifique qui ne figure pas dans la liste" },
];

const websitePages = ["Accueil", "À propos", "Services", "Catalogue / portfolio", "Actualités / blog", "Contact", "Espace client", "Espace membre"];
const websiteFeatures = ["Formulaire de contact avancé", "Prise de rendez-vous", "Multilingue", "Galerie / portfolio", "Actualités / blog", "Espace d'administration", "Statistiques de fréquentation", "Chat / WhatsApp"];
const ecommerceFeatures = ["Catalogue de produits ou services", "Panier et commande", "Paiement en ligne", "Livraison / suivi de commande", "Gestion des stocks", "Réservation de créneaux", "Codes promo / réductions", "Espace client et historique"];
const applicationFeatures = ["Création de comptes et connexion", "Rôles et permissions", "Tableau de bord", "Notifications e-mail / push", "Messagerie / chat", "Paiements et abonnements", "Géolocalisation / cartes", "QR codes / codes-barres", "Rapports et statistiques", "Import / export de données"];
const integrations = ["Paiement mobile / passerelle de paiement", "WhatsApp / SMS", "Comptabilité / facturation", "CRM / gestion commerciale", "Google Workspace / Microsoft 365", "API d'un service existant", "Automatisation de tâches", "Synchronisation de données"];
const auditNeeds = ["Corrections de bugs", "Amélioration des performances", "Mises à jour et dépendances", "Responsive / affichage mobile", "Référencement naturel (SEO)", "Maintenance et évolutions"];
const designStyles = ["Moderne et minimaliste", "Professionnel / institutionnel", "Premium / élégant", "Créatif / audacieux", "Neobrutaliste", "Je ne sais pas encore"];
const deadlines = ["Dès que possible", "Dans le mois", "Sous 1 à 3 mois", "Sous 3 à 6 mois", "Plus tard / flexible", "Je ne sais pas encore"];
const multiValueFields = ["website_pages", "website_features", "ecommerce_features", "application_features", "integrations", "audit_needs", "design_style"];

const emailFieldLabels: Record<string, string> = {
  service: "Type de demande",
  project_name: "Projet / activité",
  current_website: "Site actuel",
  website_pages: "Pages souhaitées",
  website_features: "Fonctionnalités du site",
  catalogue_size: "Taille du catalogue",
  sales_model: "Mode de vente",
  ecommerce_features: "Fonctionnalités e-commerce",
  target_platform: "Plateforme souhaitée",
  estimated_users: "Nombre d’utilisateurs estimé",
  application_features: "Fonctionnalités de l’application",
  existing_tools: "Outils utilisés actuellement",
  integrations: "Intégrations / automatisations",
  audit_needs: "Points à traiter",
  project_description: "Description du projet",
  references: "Sites de référence",
  budget: "Budget envisagé",
  package_choice: "Package ou discussion",
  deadline: "Délai souhaité",
  design_style: "Direction visuelle",
  name: "Nom du contact",
  company: "Entreprise / organisation",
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
};

function ChoiceGrid({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <div className="form-choice-grid" role="group" aria-label={label}>
      {options.map((option) => (
        <label className="form-choice" key={option}>
          <input type="checkbox" name={name} value={option} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

function FormField({ label, children, hint, required = false }: {
  label: string; children: ReactNode; hint?: string; required?: boolean;
}) {
  return (
    <div className="form-field">
      <p className="form-label">{label}{required && <span className="form-required"> *</span>}</p>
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
  "Périmètre du projet",
  "Description du projet",
  "Calendrier et direction visuelle",
  "Vos coordonnées",
] as const;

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

function clearInquiryUrl() {
  window.history.replaceState({}, "", window.location.pathname + window.location.hash);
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
  const firstWizardStep = projectWizard && inquiryContext?.mode === "package" ? 2 : 1;
  const [activeWizardStep, setActiveWizardStep] = useState(1);
  const currentWizardStep = Math.max(activeWizardStep, firstWizardStep);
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
    setActiveWizardStep((current) => Math.min(Math.max(current, firstWizardStep) + 1, 5));
  };

  const goBackWizard = () => {
    setActiveWizardStep((current) => Math.max(Math.max(current, firstWizardStep) - 1, firstWizardStep));
  };

  const beginNeedModification = () => {
    if (!selectedOffer) return;
    setModifiedPackageName(selectedOffer.name);
    setManualSelectedService(packageSelectedService);
    setManualSelectedOfferCode("discussion");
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

  const isWebsite = selectedService === "site-vitrine" || selectedService === "refonte";
  const isEcommerce = selectedService === "ecommerce";
  const isApplication = selectedService === "application-web" || selectedService === "application-mobile" || selectedService === "plateforme";
  const isIntegration = selectedService === "automatisation";
  const isAudit = selectedService === "audit" || selectedService === "refonte";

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
      if (typeof value === "string" && !multiValueFields.includes(key)) {
        // Web3Forms uses the reserved "email" field as the reply-to address.
        payload[key === "email" ? "email" : emailFieldLabels[key] ?? key] = value;
      }
    }

    for (const field of multiValueFields) {
      const values = formData.getAll(field).filter((value): value is string => typeof value === "string");
      if (values.length > 0) payload[emailFieldLabels[field] ?? field] = values.join(" · ");
    }

    const selectedServiceLabel = services.find((service) => service.value === payload["Type de demande"])?.title;
    if (selectedServiceLabel) payload["Type de demande"] = selectedServiceLabel;

    const packageChoice = formData.get("package_choice");
    if (typeof packageChoice === "string") {
      const submittedOffer = allPricingOffers.find((offer) => offer.code === packageChoice);
      payload["Package ou discussion"] = submittedOffer
        ? formatOfferChoice(submittedOffer, inquiryCurrency, inquiryRate)
        : projectWizard ? "Je préfère discuter du prix" : "Je préfère en discuter";
    }

    payload.access_key = WEB3FORMS_ACCESS_KEY;
    payload.subject = selectedOffer
      ? "Demande de package " + selectedOffer.name + " — CARBONE"
      : inquiryContext?.mode === "custom"
        ? (projectWizard ? "Discussion du prix — CARBONE" : "Demande de devis personnalisé — CARBONE")
        : "Discussion du budget — CARBONE";
    payload.from_name = "CARBONE — Site web";
    payload.source_page = siteConfig.url + (projectWizard ? "/parlons-projet/" : "/#contact");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as Web3FormsResponse;

      const accepted = result.success === true || result.success === "true";
      if (!response.ok || !accepted) {
        throw new Error(result.message || "Le service de réception n’a pas accepté la demande.");
      }

      setSubmissionState("success");
      setSubmissionMessage("Merci. Votre demande a bien été transmise à CARBONE. Nous reviendrons vers vous dès que possible.");
      form.reset();
      setManualSelectedService("");
      setManualSelectedOfferCode(null);
      setModifiedPackageName("");
      if (!projectWizard) clearInquiryUrl();
    } catch (error) {
      setSubmissionState("error");
      setSubmissionMessage(error instanceof Error
        ? error.message
        : "Une erreur est survenue. Réessayez ou consultez le lien GitHub affiché sous le formulaire.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className={projectWizard ? "contact-section project-intake-form" : "contact-section"} aria-labelledby={projectWizard ? "project-form-title" : "contact-title"}>
      <div className="container contact-layout">
        {!projectWizard && (
        <div className="contact-intro">
          <span className="section-index">05 / Contact</span>
          <h2 id="contact-title" className="contact-title">Parlons de votre projet.</h2>
          <p className="contact-lede">
            Site web, application ou outil métier : présentez ce que vous cherchez à mettre en place. Le formulaire adapte les questions au type de projet choisi.
          </p>
          <div className="contact-points">
            <div className="contact-point">
              <span className="contact-point-number">01</span>
              <div><strong>Indiquez le type de projet</strong><p>Les questions suivantes dépendent de votre choix.</p></div>
            </div>
            <div className="contact-point">
              <span className="contact-point-number">02</span>
              <div><strong>Choisissez une formule</strong><p>Sélectionnez un package ou demandez à discuter du prix.</p></div>
            </div>
            <div className="contact-point">
              <span className="contact-point-number">03</span>
              <div><strong>Laissez vos coordonnées</strong><p>Votre demande est transmise à CARBONE par e-mail.</p></div>
            </div>
          </div>
        </div>

        )}

        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <div><span className="section-index">BRIEF PROJET</span><h3 ref={projectWizard ? stepHeadingRef : undefined} tabIndex={projectWizard ? -1 : undefined} id="project-form-title">{projectWizard ? wizardStepTitles[currentWizardStep - 1] : "Votre demande"}</h3></div>
            <span className="form-required-note">* Champs obligatoires</span>
          </div>
          {projectWizard && (
            <div className="project-form-progress" aria-live="polite">
              <div className="project-form-progress-copy">
                <span className="project-form-progress-label">ÉTAPE {currentWizardStep} / 5</span>
                <span className="project-form-progress-title">{wizardStepTitles[currentWizardStep - 1]}</span>
              </div>
              <div
                className="project-form-progress-track"
                role="progressbar"
                aria-label="Progression du brief projet"
                aria-valuemin={1}
                aria-valuemax={5}
                aria-valuenow={currentWizardStep}
              >
                <span style={{ width: `${(currentWizardStep / 5) * 100}%` }} />
              </div>
            </div>
          )}

          <form ref={formRef} className="brief-form" method="POST" action={WEB3FORMS_ENDPOINT} onSubmit={handleSubmit}>
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="carbone-company-website">Ne pas remplir</label>
              <input id="carbone-company-website" type="checkbox" name="botcheck" tabIndex={-1} />
            </div>

            <input type="hidden" name="inquiry_mode" value={
              selectedOffer ? "Package choisi" :
              inquiryContext?.mode === "custom"
                ? (projectWizard ? "Discussion du prix" : "Devis personnalisé")
                : "Discussion du budget"
            } />
            {projectWizard && (
              <input type="hidden" name="package_choice" value={selectedOffer?.code ?? "discussion"} />
            )}
            {projectWizard && !showNeedSelectionStep && selectedService && (
              <input type="hidden" name="service" value={selectedService} />
            )}
            <input type="hidden" name="initial_package" value={originalPackageName} />
            <input type="hidden" name="selected_offer" value={selectedOffer?.name ?? ""} />
            <input
              type="hidden"
              name="budget"
              value={selectedOffer ? convertedOfferPrice : "À discuter"}
            />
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

            {(selectedOffer || inquiryContext?.mode === "custom") && (
              <div className="contact-inquiry-summary" role="status">
                <span>{selectedOffer ? "PACKAGE SÉLECTIONNÉ" : projectWizard ? "DISCUSSION DU PRIX" : "DEVIS PERSONNALISÉ"}</span>
                <strong>{selectedOffer?.name ?? (projectWizard ? "Un budget à définir ensemble" : "Votre projet, défini avec CARBONE")}</strong>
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

            {projectWizard && selectedOffer && packageSelectedService && (
              <div className="project-package-need">
                <div className="project-package-need-copy">
                  <span>BESOIN ASSOCIÉ AU PACKAGE</span>
                  <strong>{services.find((service) => service.value === packageSelectedService)?.title}</strong>
                  <small>Ce type de projet est prérempli à partir du package choisi.</small>
                </div>
                <button type="button" onClick={beginNeedModification}>
                  Modifier mon besoin <span aria-hidden="true">↗</span>
                </button>
              </div>
            )}

            {showNeedSelectionStep && (
              <div className="project-form-step project-need-step" data-wizard-step="1" hidden={projectWizard && currentWizardStep !== 1}>
              {originalPackageName && (projectWizard ? inquiryContext?.mode === "custom" : true) && (
                <div className="project-need-change-note" role="status">
                  <span>ADAPTATION DU PACKAGE</span>
                  <strong>Le package {originalPackageName} n’est plus sélectionné.</strong>
                  <p>Votre demande est passée en discussion sur le prix. Vous pouvez maintenant préciser ou modifier le type de projet ; le devis sera étudié selon ce nouveau besoin.</p>
                </div>
              )}
              <fieldset className="form-section">
                <legend><span>01</span> De quoi avez-vous besoin ?</legend>
                <p className="form-section-intro">Choisissez le besoin qui correspond à votre demande. Les étapes suivantes s’adapteront à votre sélection.</p>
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
                          if (projectWizard) setActiveWizardStep(2);
                          if (selectedOffer && serviceForOffer(selectedOffer.code) !== service.value) {
                            setManualSelectedOfferCode("discussion");
                            setModifiedPackageName(selectedOffer.name);
                            if (projectWizard) updateInquiryUrlToCustom(selectedOffer.code);
                          }
                          setSubmissionState("idle");
                          setSubmissionMessage("");
                        }}
                      />
                      <span className="form-service-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="form-service-copy"><strong>{service.title}</strong><small>{service.detail}</small></span>
                      <span className="form-service-indicator" aria-hidden="true">↗</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {!projectWizard && (
              <fieldset className="form-section">
                <legend><span>02</span> Package et budget</legend>
                <FormField
                  label="Choisissez un package ou discutez du budget"
                  hint="La première option vous permet de discuter directement du budget avec CARBONE. Les tarifs des packages sont des repères indicatifs ; le devis accepté fixe le montant final."
                >
                  <select
                    name="package_choice"
                    aria-label="Package ou discussion du budget"
                    value={selectedOfferCode}
                    onChange={(event) => {
                      const nextOfferCode = event.currentTarget.value;
                      setManualSelectedOfferCode(nextOfferCode);
                      if (nextOfferCode !== "discussion") {
                        const nextOffer = allPricingOffers.find((offer) => offer.code === nextOfferCode);
                        if (nextOffer) setManualSelectedService(serviceForOffer(nextOffer.code));
                      }
                      setSubmissionState("idle");
                      setSubmissionMessage("");
                    }}
                  >
                    <option value="discussion">Je préfère en discuter</option>
                    <optgroup label="Sites web et landing pages">
                      {websiteOffers.map((offer) => (
                        <option key={offer.code} value={offer.code}>
                          {formatOfferChoice(offer, inquiryCurrency, inquiryRate)}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="E-commerce et applications">
                      {customOffers.map((offer) => (
                        <option key={offer.code} value={offer.code}>
                          {formatOfferChoice(offer, inquiryCurrency, inquiryRate)}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Maintenance et suivi">
                      {maintenancePlans.map((offer) => (
                        <option key={offer.code} value={offer.code}>
                          {formatOfferChoice(offer, inquiryCurrency, inquiryRate)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </FormField>
              </fieldset>
            )}
            {projectWizard && (
              <div className="project-form-step-navigation">
                <button type="button" className="project-form-step-next" disabled={!selectedService} onClick={advanceWizard}>
                  Continuer <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
            </div>
            )}

            <div className="project-form-step" data-wizard-step="2" hidden={projectWizard && currentWizardStep !== 2}>
            {selectedService && (
              <fieldset className="form-section">
                <legend><span>{projectWizard ? "02" : "03"}</span> Périmètre du projet</legend>
                <FormField label="Nom du projet ou de votre activité">
                  <input type="text" name="project_name" aria-label="Nom du projet ou de votre activité" placeholder="Ex. : Ma boutique, Mon entreprise..." />
                </FormField>

                {isWebsite && (
                  <>
                    <FormField label="Adresse du site actuel" hint="À renseigner surtout pour une refonte.">
                      <input type="url" name="current_website" aria-label="Adresse du site actuel" placeholder="https://exemple.com" />
                    </FormField>
                    <FormField label="Quelles pages souhaitez-vous ?">
                      <ChoiceGrid name="website_pages" label="Pages souhaitées" options={websitePages} />
                    </FormField>
                    <FormField label="Quelles fonctionnalités faut-il prévoir ?">
                      <ChoiceGrid name="website_features" label="Fonctionnalités du site web" options={websiteFeatures} />
                    </FormField>
                  </>
                )}

                {isEcommerce && (
                  <>
                    <div className="form-grid-two">
                      <FormField label="Volume approximatif du catalogue">
                        <select name="catalogue_size" aria-label="Volume approximatif du catalogue" defaultValue="">
                          <option value="">Sélectionner</option><option>Moins de 20 produits</option><option>20 à 100 produits</option><option>100 à 500 produits</option><option>Plus de 500 produits</option><option>Services / réservations</option>
                        </select>
                      </FormField>
                      <FormField label="Mode de vente">
                        <select name="sales_model" aria-label="Mode de vente" defaultValue="">
                          <option value="">Sélectionner</option><option>Vente de produits</option><option>Vente de services</option><option>Réservation / rendez-vous</option><option>Marketplace / plusieurs vendeurs</option><option>À définir</option>
                        </select>
                      </FormField>
                    </div>
                    <FormField label="Quelles fonctionnalités souhaitez-vous ?">
                      <ChoiceGrid name="ecommerce_features" label="Fonctionnalités e-commerce" options={ecommerceFeatures} />
                    </FormField>
                  </>
                )}

                {isApplication && (
                  <>
                    <div className="form-grid-two">
                      <FormField label="Plateforme souhaitée">
                        <select name="target_platform" aria-label="Plateforme souhaitée" defaultValue="">
                          <option value="">Sélectionner</option><option>Web uniquement</option><option>Android</option><option>iOS</option><option>Web + Android</option><option>Web + Android + iOS</option><option>À définir avec CARBONE</option>
                        </select>
                      </FormField>
                      <FormField label="Nombre d’utilisateurs estimé">
                        <select name="estimated_users" aria-label="Nombre d’utilisateurs estimé" defaultValue="">
                          <option value="">Sélectionner</option><option>Moins de 50</option><option>50 à 500</option><option>500 à 5 000</option><option>Plus de 5 000</option><option>Je ne sais pas</option>
                        </select>
                      </FormField>
                    </div>
                    <FormField label="Fonctionnalités envisagées">
                      <ChoiceGrid name="application_features" label="Fonctionnalités de l’application" options={applicationFeatures} />
                    </FormField>
                  </>
                )}

                {isIntegration && (
                  <>
                    <FormField label="Quels outils ou systèmes utilisez-vous ?">
                      <input type="text" name="existing_tools" aria-label="Outils ou systèmes existants" placeholder="Ex. : Excel, WhatsApp, logiciel de caisse, CRM..." />
                    </FormField>
                    <FormField label="Qu’aimeriez-vous connecter ou automatiser ?">
                      <ChoiceGrid name="integrations" label="Intégrations et automatisations" options={integrations} />
                    </FormField>
                  </>
                )}

                {isAudit && (
                  <>
                    {selectedService === "audit" && (
                      <FormField label="Adresse du site ou de l’application">
                        <input type="url" name="current_website" aria-label="Adresse du site ou de l’application" placeholder="https://exemple.com" />
                      </FormField>
                    )}
                    <FormField label="Quels points faut-il traiter ?">
                      <ChoiceGrid name="audit_needs" label="Points à auditer ou à maintenir" options={auditNeeds} />
                    </FormField>
                  </>
                )}

              </fieldset>
            )}
            {projectWizard && (
              <div className="project-form-step-navigation">
                {currentWizardStep > firstWizardStep && (
                  <button type="button" className="project-form-step-back" onClick={goBackWizard}>
                    Retour
                  </button>
                )}
                <button type="button" className="project-form-step-next" onClick={advanceWizard}>
                  Continuer <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
            </div>

            <div className="project-form-step" data-wizard-step="3" hidden={projectWizard && currentWizardStep !== 3}>
            {selectedService && (
              <fieldset className="form-section">
                <legend><span>{projectWizard ? "03" : "04"}</span> Description du projet</legend>
                <FormField label="Décrivez votre projet" required hint="Expliquez le problème à résoudre, les utilisateurs concernés et le résultat attendu.">
                  <textarea name="project_description" aria-label="Description du projet" rows={5} minLength={20} required placeholder="Présentez votre activité, votre idée, vos besoins et les fonctionnalités importantes..." />
                </FormField>
                <FormField label="Avez-vous des exemples ou des sites de référence ?" hint="Vous pouvez partager des liens de sites dont vous appréciez le design ou les fonctionnalités.">
                  <textarea name="references" aria-label="Sites ou exemples de référence" rows={2} placeholder="https://exemple.com, https://autre-exemple.com..." />
                </FormField>
              </fieldset>
            )}
            {projectWizard && (
              <div className="project-form-step-navigation">
                <button type="button" className="project-form-step-back" onClick={goBackWizard}>
                  Retour
                </button>
                <button type="button" className="project-form-step-next" onClick={advanceWizard}>
                  Continuer <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
            </div>

            <div className="project-form-step" data-wizard-step="4" hidden={projectWizard && currentWizardStep !== 4}>
            {selectedService && (
              <fieldset className="form-section">
                <legend><span>{projectWizard ? "04" : "05"}</span> Calendrier et direction visuelle</legend>
                <FormField label="Quand souhaitez-vous démarrer ?">
                  <div className="form-inline-options" role="group" aria-label="Délai souhaité">
                    {deadlines.map((deadline) => (
                      <label className="form-choice" key={deadline}><input type="radio" name="deadline" value={deadline} /><span>{deadline}</span></label>
                    ))}
                  </div>
                </FormField>
                <FormField label="Quelle direction visuelle préférez-vous ?">
                  <ChoiceGrid name="design_style" label="Direction visuelle" options={designStyles} />
                </FormField>
              </fieldset>
            )}
            {projectWizard && (
              <div className="project-form-step-navigation">
                <button type="button" className="project-form-step-back" onClick={goBackWizard}>
                  Retour
                </button>
                <button type="button" className="project-form-step-next" onClick={advanceWizard}>
                  Continuer <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
            </div>

            <div className="project-form-step" data-wizard-step="5" hidden={projectWizard && currentWizardStep !== 5}>
            {selectedService && (
              <fieldset className="form-section">
                <legend><span>{projectWizard ? "05" : "06"}</span> Comment vous joindre ?</legend>
                <div className="form-grid-two">
                  <FormField label="Nom complet" required>
                    <input type="text" name="name" aria-label="Nom complet" autoComplete="name" required placeholder="Votre nom" />
                  </FormField>
                  <FormField label="Entreprise / organisation">
                    <input type="text" name="company" aria-label="Entreprise ou organisation" autoComplete="organization" placeholder="Nom de votre structure" />
                  </FormField>
                </div>
                <div className="form-grid-two">
                  <FormField label="Adresse e-mail" required>
                    <input type="email" name="email" aria-label="Adresse e-mail" autoComplete="email" required placeholder="vous@exemple.com" />
                  </FormField>
                  <FormField label="Téléphone / WhatsApp">
                    <input type="tel" name="phone" aria-label="Téléphone ou WhatsApp" autoComplete="tel" placeholder="+224 ..." />
                  </FormField>
                </div>
                <FormField label="Moyen de contact préféré">
                  <div className="form-inline-options" role="group" aria-label="Moyen de contact préféré">
                    {["E-mail", "WhatsApp", "Appel téléphonique"].map((method) => (
                      <label className="form-choice" key={method}><input type="radio" name="preferred_contact" value={method} defaultChecked={method === "E-mail"} /><span>{method}</span></label>
                    ))}
                  </div>
                </FormField>
                <label className="form-consent">
                  <input type="checkbox" name="data_consent" value="Oui" required />
                  <span>J’accepte que les informations saisies soient utilisées pour traiter ma demande et me recontacter. Consultez notre <a href="/politique-de-confidentialite/">politique de confidentialité</a> pour connaître les traitements et vos droits.</span>
                </label>
              </fieldset>
            )}
            {projectWizard && (
              <div className="project-form-step-navigation project-form-step-navigation--final">
                <button type="button" className="project-form-step-back" onClick={goBackWizard}>
                  Retour
                </button>
              </div>
            )}
            </div>

            {submissionState !== "idle" && (
              <p className={submissionState === "success" ? "form-feedback success" : "form-feedback error"} role="status" aria-live="polite">
                {submissionMessage}
              </p>
            )}

            <div className="form-footer">
              <p>Les informations transmises servent uniquement à étudier votre demande et à vous répondre.</p>
              <button className="neo-button form-submit" type="submit" disabled={!selectedService || submitting || (projectWizard && currentWizardStep !== 5)}>
                {submitting ? "Envoi en cours..." : "Envoyer ma demande"}
                <span aria-hidden="true">{submitting ? "…" : "↗"}</span>
              </button>
            </div>
          </form>
          <p className="form-provider-note">
            L’envoi est traité par Web3Forms, un prestataire externe de réception des formulaires. Consultez aussi le <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">profil GitHub public de CARBONE (@sudomarc)</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
