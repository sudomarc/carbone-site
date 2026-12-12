"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/content/site";

type Category = "Tous" | string;

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("Tous");
  const reduceMotion = useReducedMotion();

  const categories = useMemo(
    () => ["Tous", ...Array.from(new Set(projects.map((project) => project.category)))],
    []
  );

  const visibleProjects =
    activeCategory === "Tous"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projets" className="section-pad projects-section" aria-labelledby="projets-title">
      <div className="container">
        <div className="section-heading section-heading--title-only">
          <div>
            <h2 id="projets-title" className="section-title">Des projets que vous pouvez consulter.</h2>
            <p className="section-description">
              Réalisations publiées et concepts en préparation : chaque projet est identifié clairement.
            </p>
          </div>
        </div>

        <p className="project-scroll-hint">
          Faites glisser pour parcourir les projets <span aria-hidden="true">→</span>
        </p>

        <div className="project-toolbar">
          <div className="filter-list" role="group" aria-label="Filtrer les projets par domaine">
            {categories.map((category) => {
              const count =
                category === "Tous"
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  className="filter-button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="project-grid"
          role="region"
          aria-label="Projets. Faites défiler horizontalement sur mobile."
          aria-live="polite"
          tabIndex={0}
        >
          {visibleProjects.map((project, index) => {
            const isPlanned = project.status === "planned" || !project.website;
            return (
              <motion.article
                className={"project-card project-card--distinct" + (isPlanned ? " project-card--planned" : "")}
                key={project.id}
                style={{
                  "--project-accent": project.accent,
                  "--project-surface": project.surface,
                  "--project-foreground": project.foreground,
                } as CSSProperties}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay: index * 0.06 }}
              >
                <div className={"project-art project-art--" + project.motif} aria-label={"Composition graphique pour " + project.name} role="img">
                  <span className="project-art-index">CARBONE / 0{index + 1}</span>
                  <span className="project-art-orbit" aria-hidden="true" />
                  <span className="project-art-orbit project-art-orbit--inner" aria-hidden="true" />
                  <span className="project-art-mark" aria-hidden="true">{project.monogram}</span>
                  <span className="project-art-word">{project.name}</span>
                  <span className="project-art-category">{project.category}</span>
                  {isPlanned && <span className="project-art-status">Concept en préparation</span>}
                </div>

                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isPlanned ? "Concept" : "Projet publié"}</span>
                  </div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-description">{project.tagline}</p>
                  <div className="project-actions">
                    {isPlanned ? (
                      <span className="project-coming-soon" aria-label="Démonstration en préparation">
                        Démonstration en préparation
                      </span>
                    ) : (
                      <a
                        className="neo-button small light"
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={"Visiter le site de " + project.name + " (nouvel onglet)"}
                      >
                        Découvrir le projet <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
          {visibleProjects.length === 0 && (
            <p className="project-empty">Aucun projet ne correspond à ce filtre.</p>
          )}
        </div>

        <div className="projects-end">
          <p>Vous avez un projet en tête ? Décrivez-le dans le brief.</p>
          <a className="neo-button" href="/parlons-projet/">
            Parlons projet <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
