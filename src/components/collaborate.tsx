import { collaborationModes } from "@/content/site";

export function Collaborate() {
  return (
    <section
      id="collaborer"
      className="section-pad bg-[var(--color-ink)] text-white"
      aria-labelledby="collaborer-title"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[var(--color-accent)]">
              Collaborations
            </p>
            <h2
              id="collaborer-title"
              className="mt-5 font-display text-balance text-4xl font-semibold leading-tight tracking-[-0.045em] md:text-5xl"
            >
              Les bons projets commencent par une conversation.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/65">
              Nous échangeons autour de besoins clairement formulés et de
              collaborations qui ont un objectif concret. Décrivez-nous votre
              contexte ; nous verrons comment avancer.
            </p>
          </div>

          <div className="grid gap-3">
            {collaborationModes.map((mode) => (
              <a
                key={mode.id}
                href="#contact"
                className="group flex items-start gap-5 rounded-2xl border border-white/15 bg-white/[0.035] p-6 transition-all hover:border-[var(--color-accent)]/60 hover:bg-white/[0.07] md:p-7"
              >
                <span className="font-display text-sm font-semibold tracking-[0.16em] text-[var(--color-accent)]">
                  {mode.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold text-white">
                    {mode.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-white/60">
                    {mode.description}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
                    {mode.cta}
                    <span
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
