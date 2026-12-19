"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { PricingExperience } from "@/components/pricing-experience";
import {
  customOffers,
  maintenancePlans,
  websiteOffers,
} from "@/content/pricing";

const offers = [...websiteOffers, ...customOffers, ...maintenancePlans];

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

export function ProjectWizard() {
  const search = useSyncExternalStore(
    subscribeToLocation,
    getLocationSearch,
    getServerLocationSearch,
  );
  const params = new URLSearchParams(search);
  const mode = params.get("carbone_request");
  const selectedCode = params.get("offer");
  const hasValidPackage = offers.some((offer) => offer.code === selectedCode);
  const showMaintenancePlans = mode === "maintenance";
  const showForm = mode === "custom" || (mode === "package" && hasValidPackage);

  return (
    <div className="project-wizard">
      <section className="project-intake-hero" aria-labelledby="project-intake-title">
        <div className="container project-intake-hero-inner">
          <nav className="service-breadcrumbs" aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Parlons projet</span>
          </nav>
          <h1 className="project-intake-title" id="project-intake-title">
            {showForm ? "Décrivons votre projet." : showMaintenancePlans ? "Choisissez un forfait de maintenance." : "Choisissez une formule."}
          </h1>
          <p className="project-intake-lede">
            {showForm
              ? "Trois étapes courtes : votre besoin, votre budget si vous en avez un, votre numéro WhatsApp. Le détail se fera dans l’échange."
              : showMaintenancePlans
                ? "Comparez les trois forfaits. Après votre sélection, trois étapes courtes suffisent."
                : "Choisissez le package adapté à votre projet. Vous pourrez aussi sélectionner un forfait de maintenance."}
          </p>
          {showForm && (
            <a className="project-intake-back" href="/parlons-projet/">
              ← Modifier mon choix
            </a>
          )}
          {showMaintenancePlans && (
            <a className="project-intake-back" href="/parlons-projet/">
              ← Retour aux formules de projet
            </a>
          )}
        </div>
      </section>

      <div hidden={showForm}>
        <PricingExperience view={showMaintenancePlans ? "maintenance" : "project"} />
      </div>
      <div hidden={!showForm}>
        <Contact projectWizard />
      </div>
    </div>
  );
}
