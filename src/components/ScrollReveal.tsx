"use client";

import { useEffect } from "react";

/**
 * Global scroll-reveal:
 *  • finds every [data-reveal] element on the page
 *  • adds "is-visible" the first time it enters the viewport
 *  • staggers children via [data-reveal-stagger] (children fade up with a delay)
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    // Auto-tag every <section> except the hero (id="top") for fade-up
    document.querySelectorAll<HTMLElement>("section:not(#top)").forEach((s) => {
      if (!s.hasAttribute("data-reveal")) s.setAttribute("data-reveal", "");
    });

    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((el) => observer.observe(el));

    // Stagger inner children for data-reveal-stagger containers
    document
      .querySelectorAll<HTMLElement>("[data-reveal-stagger] > *")
      .forEach((child, i) => {
        child.style.transitionDelay = `${i * 70}ms`;
      });

    return () => observer.disconnect();
  }, []);

  return null;
}
