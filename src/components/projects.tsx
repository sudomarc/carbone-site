import { projects } from "@/content/site";
import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <section
      id="projets"
      className="section-pad bg-[var(--color-bg-muted)]"
      aria-labelledby="projets-title"
    >
      <div className="container">
        <div className="mb-14 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow section-kicker">Projets sélectionnés</p>
            <h2 id="projets-title" className="section-heading mt-5">
              Deux produits. Des usages concrets.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-[var(--color-fg-muted)]">
            Nous concentrons ici l'attention sur les produits qui illustrent
            notre travail en éducation et en commerce numérique.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-card overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-bg-card)]"
            >
              <div
                className={"project-visual project-visual--" + project.id}
                aria-hidden="true"
              >
                <div className="project-visual__top">
                  <span>{project.number} / CARBONE</span>
                  <span>{project.category}</span>
                </div>
                <span className="project-visual__mark">{project.mark}</span>
                <div className="project-visual__bottom">
                  <span>{project.name}</span>
                  <span>Produit numérique</span>
                </div>
              </div>

              <div className="p-7 md:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow text-[var(--color-accent-strong)]">
                    {project.category}
                  </p>
                  <span className="text-xs font-semibold tracking-[0.12em] text-[var(--color-fg-subtle)]">
                    {project.number}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--color-fg)] md:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-3 text-lg font-medium text-[var(--color-fg)]">
                  {project.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-fg-muted)]">
                  {project.description}
                </p>

                <ul className="mt-7 grid gap-3 border-t border-[var(--color-border)] pt-6">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-6 text-[var(--color-fg-muted)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-strong)]"
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="tech-tag">
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Button as="a" href="#contact" variant="outline">
                    Échanger à propos de {project.name}
                    <span aria-hidden="true">↗</span>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
