"use client";

import { useEffect } from "react";
import { values } from "@/content/site";

export function Collectif() {
  useEffect(() => {
    const disclosure = document.querySelector<HTMLDetailsElement>(
      "#approche .approach-disclosure"
    );
    if (!disclosure) return;

    const mobileLayout = window.matchMedia("(max-width: 760px)");
    const syncDisclosureState = () => {
      disclosure.open = !mobileLayout.matches;
    };

    syncDisclosureState();
    mobileLayout.addEventListener("change", syncDisclosureState);

    return () => mobileLayout.removeEventListener("change", syncDisclosureState);
  }, []);

  return (
    <section id="approche" className="section-pad section-muted" aria-labelledby="collectif-title">
      <div className="container">
        <details className="approach-disclosure" open>
          <summary className="section-heading section-heading--title-only">
            <h2 id="collectif-title" className="section-title">Le travail commence avant le code.</h2>
            <span className="approach-toggle" aria-hidden="true">+</span>
          </summary>

          <div className="values-grid">
            {values.map((value, index) => (
              <article className="value-card" key={value.id}>
                <span className="value-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
