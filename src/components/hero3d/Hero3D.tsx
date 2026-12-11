"use client";

import { useCallback, useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import { MonolithCanvas, type MonolithRotation } from "./MonolithCanvas";

const HEADLINES = ["solide.", "sûre.", "durable."];

const FOCUS_GROUPS: Array<Array<[string, string]>> = [
  [
    ["Une structure", "qui tient."],
    ["Une structure", "pensée pour vos usages."],
    ["Une structure", "faite pour évoluer."],
  ],
  [
    ["Des solutions", "fiables par conception."],
    ["La fiabilité", "dès la conception."],
    ["Des fondations", "solides et durables."],
  ],
  [
    ["Une ingénierie", "maîtrisée."],
    ["Une ingénierie", "sans superflu."],
    ["Une ingénierie", "au service de vos projets."],
  ],
  [
    ["Des produits", "faits pour évoluer."],
    ["Des produits", "pensés pour durer."],
    ["Des solutions", "utiles au quotidien."],
  ],
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function Hero3D() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeGroupIndex, setActiveGroupIndex] = useState<number | null>(null);
  const [activePhraseIndex, setActivePhraseIndex] = useState(0);
  const [keyboardRotation, setKeyboardRotation] = useState<MonolithRotation>({ x: 0, y: 0 });
  const [resetVersion, setResetVersion] = useState(0);

  const headline: [string, string] =
    activeGroupIndex === null
      ? ["Une base", HEADLINES[activeIndex]]
      : FOCUS_GROUPS[activeGroupIndex][activePhraseIndex] ?? FOCUS_GROUPS[activeGroupIndex][0];

  const handleManipulation = useCallback(() => {
    setActiveGroupIndex((current) =>
      current === null ? 0 : (current + 1) % FOCUS_GROUPS.length
    );
    setActivePhraseIndex(0);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      if (activeGroupIndex === null) {
        setActiveIndex((current) => (current + 1) % HEADLINES.length);
        return;
      }

      setActivePhraseIndex(
        (current) => (current + 1) % FOCUS_GROUPS[activeGroupIndex].length
      );
    }, 4800);

    return () => window.clearInterval(interval);
  }, [reducedMotion, activeGroupIndex]);

  function handleModelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Home") {
      event.preventDefault();
      setKeyboardRotation({ x: 0, y: 0 });
      setResetVersion((current) => current + 1);
      setActiveGroupIndex(null);
      setActivePhraseIndex(0);
      setActiveIndex(0);
      return;
    }

    const step = 0.18;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      setKeyboardRotation((current) => ({
        ...current,
        y: Math.max(-0.9, Math.min(0.9, current.y + (event.key === "ArrowLeft" ? -step : step))),
      }));
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      setKeyboardRotation((current) => ({
        ...current,
        x: Math.max(-0.45, Math.min(0.45, current.x + (event.key === "ArrowUp" ? -step : step))),
      }));
    } else {
      return;
    }

    if (!event.repeat) handleManipulation();
  }

  return (
    <section
      className={"mineral-hero" + (reducedMotion ? " is-reduced-motion" : "")}
      aria-labelledby="hero-title"
      data-headline-mode={activeGroupIndex === null ? "intro" : "exploration"}
    >
      <div className="mineral-hero__inner container">
        <div className="mineral-hero__copy">
          <h1
            className="mineral-hero__title"
            id="hero-title"
            aria-live="polite"
            aria-atomic="true"
          >
            <span
              className="mineral-hero__headline-frame"
              key={`${headline[0]}|${headline[1]}`}
            >
              <span>{headline[0]}</span>
              <em>{headline[1]}</em>
            </span>
          </h1>
          <div className="mineral-hero__actions">
            <a className="mineral-hero__button" href="/parlons-projet/">
              Parlons projet <span aria-hidden="true">↗</span>
            </a>
            <a className="mineral-hero__text-link" href="#projets">
              Voir les réalisations <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="mineral-hero__visual">
          <figure className="mineral-stone">
            <div className="mineral-hero__visual-stage">
              <div
                className="mineral-monolith-canvas"
                role="group"
                aria-label="Monolithe C/01 interactif. Faites glisser avec la souris ou le doigt pour le faire pivoter ; les flèches du clavier changent également son orientation. Chaque manipulation fait avancer les messages du titre. La touche Home réinitialise le modèle et le titre."
                aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
                tabIndex={0}
                onKeyDown={handleModelKeyDown}
              >
                <MonolithCanvas
                  reducedMotion={reducedMotion}
                  keyboardRotation={keyboardRotation}
                  resetVersion={resetVersion}
                  onManipulation={handleManipulation}
                />
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Hero3D;
