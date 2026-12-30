"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation is intentional for the static export. */
import { useEffect } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { siteConfig } from "@/content/site";
import { CookiePreferencesButton } from "@/components/cookie-consent";

export function Footer() {
  useEffect(() => {
    const groups = Array.from(
      document.querySelectorAll<HTMLDetailsElement>(".footer-nav-details")
    );
    const mobileLayout = window.matchMedia("(max-width: 760px)");

    const syncDisclosureState = () => {
      groups.forEach((group) => {
        group.open = !mobileLayout.matches;
      });
    };

    syncDisclosureState();
    mobileLayout.addEventListener("change", syncDisclosureState);

    return () => mobileLayout.removeEventListener("change", syncDisclosureState);
  }, []);

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <Link href="/" className="footer-brand" aria-label="CARBONE — Accueil">
              <Logo variant="light" size="md" className="footer-logo" />
            </Link>
            <p className="footer-description">
              CARBONE, studio de développement à Conakry, conçoit des sites internet, des applications et des plateformes métier pour des clients en Guinée.
            </p>
            <a className="footer-email" href="mailto:contact@carbone-tech.online">contact@carbone-tech.online</a>
            <br />
            <a className="footer-email" href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="Profil GitHub de CARBONE, carbonegroup">GitHub · @carbonegroup <span aria-hidden="true">↗</span></a>
            <br />
            <a className="footer-email" href="https://chatgpt.com/b/carbone-technologies" target="_blank" rel="noopener noreferrer">Choisir un package avec l’assistant Carbone sur ChatGPT <span aria-hidden="true">↗</span></a>
          </div>

          <nav aria-label="Navigation du studio">
            <details className="footer-nav-details" open>
              <summary>
                <h3>Studio</h3>
                <span className="footer-nav-indicator" aria-hidden="true">+</span>
              </summary>
              <ul className="footer-links">
                <li><a href="/a-propos/">À propos</a></li>
                <li><a href="/services/">Services</a></li>
                <li><a href="/#projets">Réalisations</a></li>
                <li><a href="/parlons-projet/#offres">Formules</a></li>
                <li><a href="/parlons-projet/">Parlons projet</a></li>
              </ul>
            </details>
          </nav>

          <nav aria-label="Ressources et assistance">
            <details className="footer-nav-details" open>
              <summary>
                <h3>Ressources</h3>
                <span className="footer-nav-indicator" aria-hidden="true">+</span>
              </summary>
              <ul className="footer-links">
                <li><a href="/centre-daide/">Centre d’aide</a></li>
                <li><a href="/faq/">Questions fréquentes</a></li>
                <li><a href="/maintenance-support/">Maintenance et support</a></li>
                <li><a href="/signaler-un-probleme/">Signaler un problème</a></li>
                <li><a href="/contact/">Contact</a></li>
                <li><a href="https://blog.carbone-tech.online/">Blog CARBONE</a></li>
              </ul>
            </details>
          </nav>

          <nav aria-label="Informations juridiques">
            <details className="footer-nav-details" open>
              <summary>
                <h3>Informations légales</h3>
                <span className="footer-nav-indicator" aria-hidden="true">+</span>
              </summary>
              <ul className="footer-links">
                <li><a href="/mentions-legales/">Mentions légales</a></li>
                <li><a href="/politique-de-confidentialite/">Confidentialité</a></li>
                <li><a href="/politique-de-cookies/">Politique de cookies</a></li>
                <li><CookiePreferencesButton /></li>
                <li><a href="/conditions-generales-d-utilisation/">Conditions d’utilisation</a></li>
                <li><a href="/conditions-generales-de-vente/">Conditions de vente</a></li>
                <li><a href="/politique-de-remboursement/">Remboursements</a></li>
              </ul>
            </details>
          </nav>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CARBONE. Tous droits réservés.</p>
          <p>Studio technologique indépendant à Conakry, Guinée · Sites web & applications</p>
        </div>
      </div>
    </footer>
  );
}