import Link from "next/link";
import { serviceStages } from "@/content/site";
import { servicePages } from "@/content/seo";

export function Collaborate() {
  return (
    <section id="collaborer" className="section-pad section-muted" aria-labelledby="collaborer-title">
      <div className="container">
        <div className="section-heading section-heading--title-only">
          <div>
            <h2 id="collaborer-title" className="section-title">Ce que nous développons.</h2>
          </div>
        </div>

        <div className="expertise-grid">
          {servicePages.map((service, index) => (
            <Link className="expertise-card" href={"/services/" + service.slug + "/"} key={service.slug}>
              <span className="expertise-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.shortDescription}</p>
              <span className="expertise-link">Voir la prestation <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>

        <div className="process-intro">
          <h3>Les étapes du projet</h3>
        </div>
        <div className="collaboration-grid">
          {serviceStages.map((stage, index) => (
            <article className="collab-card" key={stage.id}>
              <span className="collab-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
