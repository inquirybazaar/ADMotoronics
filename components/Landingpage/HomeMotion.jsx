"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sectionEffects = [
  { y: 38 },
  { x: -42, y: 12 },
  { y: 32, scale: 0.97 },
  { x: 42, y: 12 },
  { y: 36, scale: 0.98 },
];

export default function HomeMotion({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const cleanupHandlers = [];
    const context = gsap.context(() => {
      const sections = Array.from(root.children).filter(
        (child) => child.tagName === "SECTION"
      );

      sections.slice(1).forEach((section, index) => {
        const effect = sectionEffects[index % sectionEffects.length];

        gsap.from(section, {
          ...effect,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            once: true,
          },
        });
      });

      root.querySelectorAll("[data-home-card]").forEach((card) => {
        const enter = () =>
          gsap.to(card, {
            scale: 1.015,
            duration: 0.22,
            ease: "power2.out",
            overwrite: true,
          });
        const leave = () =>
          gsap.to(card, {
            scale: 1,
            duration: 0.28,
            ease: "power2.out",
            overwrite: true,
          });

        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", leave);

        cleanupHandlers.push(() => {
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointerleave", leave);
          card.removeEventListener("focusin", enter);
          card.removeEventListener("focusout", leave);
          gsap.killTweensOf(card);
        });
      });
    }, root);

    return () => {
      cleanupHandlers.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="home-motion-root">
      {children}
    </div>
  );
}
