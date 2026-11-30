"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#collectif", label: "Le collectif" },
  { href: "#projets", label: "Projets" },
  { href: "#collaborer", label: "Collaborations" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-200",
        scrolled
          ? "border-[var(--color-border)] bg-[var(--color-bg)]/95 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-[var(--color-bg)]/85 backdrop-blur-md"
      )}
    >
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="CARBONE — Accueil"
          onClick={() => setMobileMenuOpen(false)}
        >
          <LogoMark size="sm" />
          <span className="font-display text-xl font-bold tracking-tight text-[var(--color-fg)]">
            CARBONE
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navigation principale"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--color-fg-muted)] transition-colors hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-fg)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button as="a" href="#contact" size="sm">
            Nous contacter
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-muted)] md:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span className="text-xl leading-none" aria-hidden="true">
            {mobileMenuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4 shadow-lg md:hidden"
          aria-label="Navigation mobile"
        >
          <div className="container flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-4 py-3 text-base font-medium text-[var(--color-fg-muted)] transition-colors hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-fg)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button
              as="a"
              href="#contact"
              className="mt-3 w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nous contacter
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
