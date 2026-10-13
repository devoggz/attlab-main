"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Home page "stack" — each section replaces the one before it.
 *
 *   - The hero is sticky. As #about rises over it, the hero zooms out, drifts
 *     back and fades into the background (scrubbed to the scroll position).
 *   - Every section that is followed by another recedes the same way (a soft
 *     scale-down + fade) while the next one arrives.
 *   - Elements marked [data-rv] fade up slowly as they enter, tied to the
 *     scroll with a long scrub so the motion feels weighted, not twitchy.
 *
 * Driven by data attributes so app/page.tsx stays a server component:
 *   data-stack="about|work|cta"   the stacked sections, in order
 *   data-rv                       elements that fade in on scroll
 *   data-scrub-text               paragraph that starts grey and darkens line
 *                                 by line, tied to the scroll position
 *
 * Only transform + opacity are animated. Reduced-motion visitors get the
 * plain static page.
 */
export function AttHomeStack() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector<HTMLElement>("[data-hero-root]");
      const field = hero?.firstElementChild as HTMLElement | null;
      const sections = gsap.utils.toArray<HTMLElement>("[data-stack]");

      // ── Hero → About: zoom out, push back, dissolve ──────────────────
      if (hero && field && sections[0]) {
        gsap.set(field, { transformOrigin: "50% 40%" });
        gsap.to(field, {
          scale: 0.82,
          y: -48,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sections[0],
            start: "top 95%",
            end: "top 12%",
            scrub: 1.2,
            invalidateOnRefresh: true,
            onToggle: (self) => {
              field.style.willChange = self.isActive
                ? "transform, opacity"
                : "auto";
            },
          },
        });
      }

      // ── Each section recedes while the next one arrives ──────────────
      sections.forEach((section, i) => {
        const next = sections[i + 1];
        const inner = section.firstElementChild as HTMLElement | null;
        if (!next || !inner) return;

        gsap.set(inner, { transformOrigin: "50% 100%" });
        gsap.to(inner, {
          scale: 0.94,
          opacity: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top 90%",
            end: "top 15%",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });
      });

      // ── Slow scrubbed fade-in for the content of every section ───────
      sections.forEach((section) => {
        const items = gsap.utils.toArray<HTMLElement>(
          section.querySelectorAll("[data-rv]"),
        );
        items.forEach((el, i) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 56 },
            {
              autoAlpha: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                // later items start a touch lower, so a row cascades.
                start: `top ${96 - Math.min(i, 4) * 3}%`,
                end: `top ${58 - Math.min(i, 4) * 3}%`,
                scrub: 1.5,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      // ── Paragraph that darkens line by line as you scroll ────────────
      gsap.utils.toArray<HTMLElement>("[data-scrub-text]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          autoSplit: true, // re-splits on resize / font load
          onSplit(self) {
            return gsap.fromTo(
              self.lines,
              { opacity: 0.2 },
              {
                opacity: 1,
                ease: "none",
                duration: 1,
                stagger: 0.8, // one line after the next, slight overlap
                scrollTrigger: {
                  trigger: el,
                  start: "top 78%",
                  end: "bottom 42%",
                  scrub: 0.6,
                },
              },
            );
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
