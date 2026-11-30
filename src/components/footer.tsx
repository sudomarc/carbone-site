import Link from "next/link";
import { siteConfig, projects } from "@/content/site";
import { LogoMark } from "@/components/ui/logo";

const footerLinks = [
  { href: "#collectif", label: "Le collectif" },
  { href: "#projets", label: "Projets" },
  { href: "#collaborer", label: "Collaborations" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-white">
      <div className="container py-14 md:py-16">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="CARBONE — Accueil"
            >
              <LogoMark size="sm" variant="light" />
              <span className="font-display text-xl font-bold tracking-tight">
                CARBONE
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-label="Navigation de pied de page">
            <h2 className="eyebrow text-white/45">Navigation</h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-[var(--color-accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-white/45">Projets</h2>
            <ul className="mt-5 space-y-3">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link
                    href="#projets"
                    className="text-sm text-white/70 transition-colors hover:text-[var(--color-accent)]"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={siteConfig.contacts.email[0].href}
              className="mt-7 inline-flex text-sm font-semibold text-[var(--color-accent)] hover:underline"
            >
              Écrire au collectif ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} CARBONE. Tous droits réservés.
          </p>
          <p>Conakry, Guinée · Collectif technologique indépendant</p>
        </div>
      </div>
    </footer>
  );
}
