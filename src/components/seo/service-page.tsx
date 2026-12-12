/* eslint-disable @next/next/no-html-link-for-pages -- Native full-page navigation is intentional for reliable static-export fragment navigation. */
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { servicePages, type ServicePageData } from "@/content/seo";
import { siteConfig } from "@/content/site";

export function ServicePage({ service }: { service: ServicePageData }) {
  const canonicalUrl = siteConfig.url + "/services/" + service.slug + "/";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": canonicalUrl + "#service",
        name: service.title,
        serviceType: service.title,
        description: service.seoDescription,
        url: canonicalUrl,
        provider: { "@id": siteConfig.url + "/#organization" },
        areaServed: [
          { "@type": "City", name: "Conakry" },
          { "@type": "Country", name: "Guinée" },
        ],
      },
      ...(service.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": canonicalUrl + "#faq",
              mainEntity: service.faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url + "/" },
          { "@type": "ListItem", position: 2, name: service.title, item: canonicalUrl },
        ],
      },
    ],
  };
  const relatedServices = servicePages.filter((item) => item.slug !== service.slug);

  return (
    <>
      <Header />
      <main className="service-page" id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\u003c"),
          }}
        />
        <section className="service-page-hero" aria-labelledby="service-page-title">
          <div className="container">
            <nav className="service-breadcrumbs" aria-label="Fil d’Ariane">
              <Link href="/">Accueil</Link>
              <span aria-hidden="true">/</span>
              <a href="/#collaborer">Expertises</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <span className="section-index">CARBONE / PRESTATION</span>
            <h1 className="service-page-title" id="service-page-title">{service.title}</h1>
            <p className="service-page-intro">{service.intro}</p>
            <div className="service-page-actions">
              <a className="neo-button" href="/parlons-projet/">Décrire mon projet <span aria-hidden="true">↗</span></a>
              <a className="service-secondary-link" href="/#collaborer">Toutes les expertises</a>
            </div>
          </div>
        </section>
        <div className="container service-page-content">
          {service.sections.map((section, index) => (
            <section className="service-content-section" key={section.heading} aria-labelledby={"service-section-" + index}>
              <span className="service-section-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2 id={"service-section-" + index}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul className="service-feature-list">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </div>
            </section>
          ))}
          {service.faqs.length > 0 && (
            <section className="service-faq" aria-labelledby="service-faq-title">
              <h2 id="service-faq-title">Questions sur cette prestation</h2>
              {service.faqs.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <h3>{item.question}</h3>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-answer"><p>{item.answer}</p></div>
                </details>
              ))}
            </section>
          )}
          <section className="service-cta-panel" aria-labelledby="service-cta-title">
            <span className="section-index">ÉTAPE SUIVANTE</span>
            <h2 id="service-cta-title">Décrivez votre projet.</h2>
            <p>Décrivez le problème à traiter et les priorités. Le formulaire vous posera les questions liées à cette prestation.</p>
            <a className="neo-button" href="/parlons-projet/">Décrire mon projet <span aria-hidden="true">↗</span></a>
          </section>
          {service.relatedLinks && service.relatedLinks.length > 0 && (
            <nav className="related-services" aria-label="Liens utiles">
              <h2>Liens utiles</h2>
              <div className="related-services-grid">
                {service.relatedLinks.map((item) => (
                  <a href={item.href} key={item.href}>
                    {item.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </nav>
          )}
          <nav className="related-services" aria-label="Autres prestations CARBONE">
            <h2>Autres expertises</h2>
            <div className="related-services-grid">
              {relatedServices.map((item) => (
                <Link href={"/services/" + item.slug + "/"} key={item.slug}>
                  {item.title} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
