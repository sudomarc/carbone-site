import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      className="hero-shell relative flex min-h-[760px] items-center overflow-hidden pt-28 text-white"
      aria-labelledby="hero-title"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--one pointer-events-none absolute" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--two pointer-events-none absolute" aria-hidden="true" />

      <div className="container relative z-10 py-24 md:py-32">
        <div className="max-w-5xl">
          <p className="eyebrow mb-8 text-[var(--color-accent)]">
            Collectif technologique indépendant
          </p>

          <h1
            id="hero-title"
            className="font-display text-balance text-[clamp(3.25rem,8.5vw,7.4rem)] font-semibold leading-[0.98] tracking-[-0.065em]"
          >
            Concevoir.
            <br />
            Construire.
            <br />
            <span className="text-[var(--color-accent)]">Faire évoluer.</span>
          </h1>

          <p className="mt-9 max-w-2xl text-pretty text-lg leading-8 text-white/70 md:text-xl">
            CARBONE imagine, conçoit et développe des produits numériques utiles.
            Nous faisons avancer nos propres projets et des collaborations
            technologiques choisies avec exigence.
          </p>

          <div className="mt-11 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href="#projets" size="lg">
              Découvrir nos projets <span aria-hidden="true">↗</span>
            </Button>
            <Button
              as="a"
              href="#contact"
              variant="light-outline"
              size="lg"
            >
              Parler d'un projet
            </Button>
          </div>

          <div className="mt-20 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/15 pt-6 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            <span>Produits numériques</span>
            <span>Ingénierie logicielle</span>
            <span>Collaborations ciblées</span>
          </div>
        </div>
      </div>

      <Link
        href="#collectif"
        className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-[var(--color-accent)] lg:flex"
      >
        Explorer <span aria-hidden="true">↓</span>
      </Link>
    </section>
  );
}
