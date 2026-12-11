import Link from "next/link";
import type { InformationPageData } from "@/content/information-pages";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export function InformationPage({ page }: { page: InformationPageData }) {
  return (
    <>
      <Header />
      <main className="information-page" id="main-content">
        <section className="information-hero" aria-labelledby="information-title">
          <div className="container information-hero-inner">
            <nav className="information-breadcrumbs" aria-label="Fil d’Ariane">
              <Link href="/">Accueil</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.title}</span>
            </nav>
            <p className="information-kicker">{page.kicker}</p>
            <h1 className="information-title" id="information-title">{page.title}</h1>
            <p className="information-intro">{page.intro}</p>
            {page.updatedAt && <p className="information-updated">Dernière mise à jour : {page.updatedAt}</p>}
            {page.actions && (
              <div className="information-actions">
                {page.actions.map((action) => {
                  const className = action.style === "primary" ? "neo-button" : "neo-button light";
                  return action.href.startsWith("https://") ? (
                    <a className={className} href={action.href} target="_blank" rel="noopener noreferrer" key={action.label}>
                      {action.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link className={className} href={action.href} key={action.label}>
                      {action.label} <span aria-hidden="true">↗</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <div className="container information-content">
          {page.notice && (
            <aside className="information-notice" role="note" aria-label="État de ce document">
              <span className="information-notice-label">À lire</span>
              <p>{page.notice}</p>
            </aside>
          )}
          {page.cards && (
            <section className="information-card-grid" aria-label="Offres et services">
              {page.cards.map((card) => (
                <article className="information-card" key={card.title}>
                  <div>
                    <h2>{card.title}</h2>
                    {card.price && <p className="information-card-price">{card.price}</p>}
                    <p>{card.description}</p>
                    {card.features && (
                      <ul>
                        {card.features.map((feature) => <li key={feature}>{feature}</li>)}
                      </ul>
                    )}
                  </div>
                  {card.href && (
                    <Link className="information-card-link" href={card.href}>
                      {card.linkLabel ?? "En savoir plus"} <span aria-hidden="true">↗</span>
                    </Link>
                  )}
                </article>
              ))}
            </section>
          )}

          {page.sections?.map((section, index) => (
            <section className="information-section" key={section.heading}>
              <span className="information-section-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.links && (
                  <ul className="information-reference-links">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          {page.faqs && (
            <section className="information-faq-list" aria-label="Questions et réponses">
              {page.faqs.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <h2>{item.question}</h2>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-answer"><p>{item.answer}</p></div>
                </details>
              ))}
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
