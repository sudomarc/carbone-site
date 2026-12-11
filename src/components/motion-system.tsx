"use client";

import { useEffect, useRef } from "react";

const MOTION_TARGET_SELECTOR = [
  "main section",
  "main article:not(.project-card)",
  "main .faq-item",
  "main .form-field",
  "footer.site-footer",
].join(", ");

const CARD_SELECTOR = [
  ".project-card--distinct",
  ".value-card",
  ".expertise-card",
  ".collab-card",
  ".information-card",
].join(", ");

const MAGNETIC_SELECTOR = [
  ".neo-button",
  ".mineral-hero__button",
  ".mineral-hero__text-link",
  ".information-card-link",
].join(", ");

function prepareMotionTargets(
  root: ParentNode,
  observer: IntersectionObserver | null
) {
  const targets: HTMLElement[] = [];

  if (
    root instanceof HTMLElement &&
    root.matches(MOTION_TARGET_SELECTOR)
  ) {
    targets.push(root);
  }

  targets.push(
    ...root.querySelectorAll<HTMLElement>(MOTION_TARGET_SELECTOR)
  );

  targets.forEach((element) => {
    if (element.dataset.motionReveal === "true") return;

    element.dataset.motionReveal = "true";

    const siblings = Array.from(element.parentElement?.children ?? []).filter(
      (sibling): sibling is HTMLElement =>
        sibling instanceof HTMLElement &&
        sibling.matches(MOTION_TARGET_SELECTOR)
    );
    const siblingIndex = Math.max(siblings.indexOf(element), 0);
    const delay = Math.min(siblingIndex, 4) * 65;

    element.style.setProperty("--motion-delay", `${delay}ms`);

    if (observer) {
      observer.observe(element);
    } else {
      element.classList.add("motion-visible");
    }
  });
}

export function MotionSystem() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const root = document.documentElement;
    const revealObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries, observer) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("motion-visible");
                observer.unobserve(entry.target);
              });
            },
            {
              threshold: 0.12,
              rootMargin: "0px 0px -48px 0px",
            }
          );

    prepareMotionTargets(document.body, revealObserver);
    root.classList.add("motion-system-ready");

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            prepareMotionTargets(node, revealObserver);
          }
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      revealObserver?.disconnect();
      root.classList.remove("motion-system-ready");
    };
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const cursor = cursorRef.current;

    if (!cursor || !finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor-active");

    let activeCard: HTMLElement | null = null;
    let activeMagnet: HTMLElement | null = null;
    let activeHero: HTMLElement | null = null;

    const clearCard = () => {
      if (!activeCard) return;
      [
        "--card-rotate-x",
        "--card-rotate-y",
        "--card-pointer-x",
        "--card-pointer-y",
      ].forEach((property) => activeCard?.style.removeProperty(property));
      activeCard = null;
    };

    const clearMagnet = () => {
      if (!activeMagnet) return;
      activeMagnet.classList.remove("is-magnetic");
      activeMagnet.style.removeProperty("--magnet-x");
      activeMagnet.style.removeProperty("--magnet-y");
      activeMagnet = null;
    };

    const clearHero = () => {
      if (!activeHero) return;
      activeHero.style.removeProperty("--pointer-x");
      activeHero.style.removeProperty("--pointer-y");
      activeHero = null;
    };

    const moveCursor = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.dataset.visible = "true";

      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>(CARD_SELECTOR) ?? null;

      if (card !== activeCard) {
        clearCard();
        activeCard = card;
      }

      if (card) {
        const bounds = card.getBoundingClientRect();
        const x = bounds.width > 0
          ? Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1)
          : 0.5;
        const y = bounds.height > 0
          ? Math.min(Math.max((event.clientY - bounds.top) / bounds.height, 0), 1)
          : 0.5;
        card.style.setProperty("--card-pointer-x", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--card-pointer-y", `${(y * 100).toFixed(1)}%`);
        card.style.setProperty("--card-rotate-x", `${((0.5 - y) * 6).toFixed(2)}deg`);
        card.style.setProperty("--card-rotate-y", `${((x - 0.5) * 8).toFixed(2)}deg`);
      }

      const magnet = target?.closest<HTMLElement>(MAGNETIC_SELECTOR) ?? null;
      if (magnet !== activeMagnet) {
        clearMagnet();
        activeMagnet = magnet;
        activeMagnet?.classList.add("is-magnetic");
      }

      if (magnet) {
        const bounds = magnet.getBoundingClientRect();
        const offsetX = event.clientX - (bounds.left + bounds.width / 2);
        const offsetY = event.clientY - (bounds.top + bounds.height / 2);
        const strength = magnet.matches(".mineral-hero__text-link") ? 0.09 : 0.14;
        magnet.style.setProperty("--magnet-x", `${Math.max(-8, Math.min(8, offsetX * strength)).toFixed(2)}px`);
        magnet.style.setProperty("--magnet-y", `${Math.max(-8, Math.min(8, offsetY * strength)).toFixed(2)}px`);
      }

      const hero = target?.closest<HTMLElement>(".mineral-hero__visual") ?? null;
      if (hero !== activeHero) {
        clearHero();
        activeHero = hero;
      }

      if (hero) {
        const bounds = hero.getBoundingClientRect();
        const x = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
        const y = Math.min(Math.max((event.clientY - bounds.top) / bounds.height, 0), 1);
        hero.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`);
        hero.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`);

      }
    };

    const updateCursorState = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;

      const target = event.target;
      const isTextTarget = Boolean(
        target.closest(
          'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'
        )
      );
      const isInteractive = Boolean(
        target.closest(
          'a, button, summary, select, [role="button"], [data-cursor="interactive"]'
        )
      );

      cursor.dataset.state = isTextTarget
        ? "text"
        : isInteractive
          ? "interactive"
          : "default";
    };

    const pressCursor = () => {
      cursor.dataset.pressed = "true";
    };

    const releaseCursor = () => {
      cursor.dataset.pressed = "false";
    };

    const hideCursor = () => {
      cursor.dataset.visible = "false";
      releaseCursor();
      clearCard();
      clearMagnet();
      clearHero();
    };

    const resetPointerEffects = (event: PointerEvent) => {
      if (!(event.relatedTarget instanceof Element)) {
        hideCursor();
        return;
      }

      const next = event.relatedTarget;
      if (!next.closest(CARD_SELECTOR)) clearCard();
      if (!next.closest(MAGNETIC_SELECTOR)) clearMagnet();
      if (!next.closest(".mineral-hero__visual")) clearHero();
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.addEventListener("pointerover", updateCursorState, {
      passive: true,
    });
    document.addEventListener("pointerout", resetPointerEffects, {
      passive: true,
    });
    document.addEventListener("pointerdown", pressCursor);
    document.addEventListener("pointerup", releaseCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("pointerover", updateCursorState);
      document.removeEventListener("pointerout", resetPointerEffects);
      document.removeEventListener("pointerdown", pressCursor);
      document.removeEventListener("pointerup", releaseCursor);
      document.removeEventListener("mouseleave", hideCursor);
      clearCard();
      clearMagnet();
      clearHero();
      root.classList.remove("custom-cursor-active");
    };
  }, []);

  return <span ref={cursorRef} className="site-cursor" aria-hidden="true" />;
}
