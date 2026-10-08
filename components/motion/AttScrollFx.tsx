"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Scroll motion for the whole page. Render once; it renders nothing itself.
 * It finds elements by data attribute, so the page stays a server component:
 *
 *   data-fx="title"    → lines rise out of a mask (SplitText)
 *   data-fx="text"     → soft fade-up
 *   data-fx="stagger"  → children fade up one after another
 *                        (optional data-fx-items="<selector>" picks the children)
 *   data-fx="hero"     → drifts up and fades slightly as you scroll past
 *
 * Direction-aware: elements fade up as they enter from the bottom (scrolling
 * down) AND fade up again as they enter from the top (scrolling back up).
 * They ease back out when they leave through the bottom. Users who prefer
 * reduced motion get no animation at all.
 */

// Play on enter, ease back out on leave, play again on re-enter from either side.
const TOGGLE = "play reverse play reverse";

export function AttScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = (el: Element, start: string) => ({
        trigger: el,
        start,
        toggleActions: TOGGLE,
      });

      // Section titles — line-by-line mask reveal
      gsap.utils.toArray<HTMLElement>("[data-fx='title']").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true, // re-splits on resize / font load
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: trigger(el, "top 88%"),
            });
          },
        });
      });

      // Paragraphs, eyebrows, buttons — gentle fade-up
      gsap.utils.toArray<HTMLElement>("[data-fx='text']").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: trigger(el, "top 90%"),
        });
      });

      // Groups — tiles, rows, steps
      gsap.utils.toArray<HTMLElement>("[data-fx='stagger']").forEach((el) => {
        const selector = el.dataset.fxItems;
        const items = selector
          ? Array.from(el.querySelectorAll<HTMLElement>(selector))
          : Array.from(el.children);
        if (items.length === 0) return;

        gsap.from(items, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: trigger(el, "top 85%"),
        });
      });

      // Hero — drifts up and softens as it leaves the screen, and eases back
      // when you scroll up (scrub follows the scrollbar in both directions).
      gsap.utils.toArray<HTMLElement>("[data-fx='hero']").forEach((el) => {
        gsap.to(el, {
          y: -56,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") ?? el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6, // slight lag = smoother, floaty feel
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  // The accordion changes the page height when a row opens, which would leave
  // trigger positions stale. Re-measure (debounced) whenever the body resizes.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
  }, []);

  return null;
}
