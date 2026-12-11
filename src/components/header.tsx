"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const navItems = [
  { href: "/#approche", label: "Notre approche" },
  { href: "/#projets", label: "Réalisations" },
  { href: "/#collaborer", label: "Expertises" },
  { href: "https://blog.carbone-tech.online/", label: "Blog" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 18);
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    let savedTheme: string | null = null;
    try {
      savedTheme = window.localStorage.getItem("carbone-theme");
    } catch {
      // Theme switching still works for the current page when storage is unavailable.
    }

    const initialTheme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.dataset.theme = initialTheme;
  }, []);

  const toggleTheme = () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem("carbone-theme", nextTheme);
    } catch {
      // Keep the selected theme active until the page is closed.
    }
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"} role="banner">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="CARBONE — Accueil" onClick={closeMenu}>
            <Logo className="brand-logo" ariaLabel="CARBONE" />
          </Link>

          <nav className="main-nav" aria-label="Navigation principale">
            {navItems.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="neo-button small" href="/parlons-projet/">Parlons projet <span aria-hidden="true">↗</span></a>
          </div>

          <a className="mobile-header-cta neo-button small" href="/parlons-projet/">
            Parlons projet <span aria-hidden="true">↗</span>
          </a>

          <button
            className="theme-toggle desktop-theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label="Basculer entre le thème clair et le thème sombre"
            title="Changer de thème"
          >
            <Moon className="theme-icon-light" size={18} aria-hidden="true" />
            <Sun className="theme-icon-dark" size={18} aria-hidden="true" />
          </button>

          <button
            className="mobile-toggle"
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileMenuOpen ? "×" : "☰"}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Navigation mobile">
            {navItems.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <button
              className="mobile-theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label="Basculer entre le thème clair et le thème sombre"
            >
              <span>Changer le thème</span>
              <span aria-hidden="true">◐</span>
            </button>
          </nav>
        )}

        <div className="header-progress" aria-hidden="true">
          <span style={{ transform: "scaleX(" + progress + ")" }} />
        </div>
      </header>
    </>
  );
}
