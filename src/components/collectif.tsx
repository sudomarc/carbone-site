import { values } from "@/content/site";

export function Collectif() {
  return (
    <section
      id="collectif"
      className="section-pad bg-[var(--color-bg)]"
      aria-labelledby="collectif-title"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow section-kicker">Notre approche</p>
            <h2
              id="collectif-title"
              className="section-heading mt-5 max-w-xl"
            >
              La technologie doit résoudre de vrais problèmes.
            </h2>
          </div>

          <div className="pt-1">
            <p className="max-w-2xl text-lg leading-8 text-[var(--color-fg-muted)]">
              CARBONE est un collectif indépendant qui transforme des besoins
              concrets en produits numériques. Nous réunissons réflexion
              produit, conception et ingénierie pour construire des solutions
              adaptées à leurs usages.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-fg-muted)]">
              Notre méthode repose sur la clarté des objectifs, des choix
              techniques pragmatiques et une attention constante portée à
              l'expérience des personnes qui utilisent nos produits.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 xl:grid-cols-4">
          {values.map((value) => (
            <article
              key={value.id}
              className="min-h-[230px] bg-[var(--color-bg-card)] p-7 transition-colors hover:bg-[var(--color-bg-muted)] md:p-8"
            >
              <p className="font-display text-sm font-semibold tracking-[0.16em] text-[var(--color-accent-strong)]">
                {value.number}
              </p>
              <h3 className="mt-9 font-display text-xl font-semibold tracking-tight text-[var(--color-fg)]">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-fg-muted)]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
