"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Mobile browser bars showing/hiding resize the viewport; don't re-measure
// (and visibly jump) every time that happens.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Scroll motion for the whole page. Render once; it renders nothing itself.
 * It finds elements by data attribute, so the page stays a server component:
 *
 *   data-fx="title"    → lines rise out of a mask (SplitText)
 *   data-fx="text"     → soft fade-up
 *   data-fx="stagger"  → children fade up one after another
 *                        (optional data-fx-items="<selector>" picks the children)
 *
 * Section hand-offs (found by selector, no markup changes needed):
 *
 *   hero  →  #work  →  #services
 *
 * Each section is pinned in place once the user has scrolled to its end,
 * while the next section slides up over it. The one underneath scales down
 * and fades slowly into the background; the one arriving scales up from
 * slightly smaller to full size as its top corners square off. Everything is
 * scrubbed to the scrollbar, so it reverses cleanly when scrolling back up.
 *
 * Motion is subtle and plays once:
 *  - Reveals never reverse or replay, so content doesn't flicker in and out.
 *  - Small travel distances and a soft ease (power3.out).
 *  - Inline transforms are cleared once a reveal finishes.
 *  - `scroll-behavior: smooth` is paused while ScrollTrigger re-measures.
 *
 * Users who prefer reduced motion get no animation at all.
 */

const EASE = "power3.out";

// Reveal once when the element reaches the trigger line, never reverse.
const reveal = (el: Element, start: string) => ({
  trigger: el,
  start,
  once: true,
});

/**
 * Distance from the top of the document, from layout offsets only. Unlike
 * getBoundingClientRect this ignores transforms, so the scaled sections can't
 * skew the pin positions while they are being measured.
 */
function docTop(el: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

/** Tuning — change these to taste. */
const OVERLAY = {
  underScale: 0.9, // how far the section underneath recedes
  overScale: 0.92, // size the arriving section starts at
  radius: 32, // top-corner radius of the arriving section, in px
  scrub: 1, // seconds of smoothing lag; higher = floatier
};

export function AttScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Section titles — line-by-line mask reveal
      gsap.utils.toArray<HTMLElement>("[data-fx='title']").forEach((el) => {
        let played = false;

        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true, // re-splits on resize / font load
          onSplit(self) {
            // After the reveal has played, a re-split (resize, font swap)
            // must leave the lines in place instead of animating again.
            if (played) return;

            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 1.1,
              ease: EASE,
              stagger: 0.08,
              force3D: true,
              scrollTrigger: reveal(el, "top 88%"),
              onComplete: () => {
                played = true;
              },
            });
          },
        });
      });

      // Paragraphs, eyebrows, buttons — gentle fade-up
      gsap.utils.toArray<HTMLElement>("[data-fx='text']").forEach((el) => {
        gsap.from(el, {
          y: 16,
          autoAlpha: 0,
          duration: 1.1,
          ease: EASE,
          force3D: true,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: reveal(el, "top 90%"),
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
          y: 24,
          autoAlpha: 0,
          duration: 1.2,
          ease: EASE,
          stagger: 0.09,
          force3D: true,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: reveal(el, "top 86%"),
        });
      });

      // ── Section hand-offs ────────────────────────────────────────────
      const hero = document.querySelector<HTMLElement>(
        "section[aria-label='Introduction']",
      );
      const work = document.querySelector<HTMLElement>("#work");
      const services = document.querySelector<HTMLElement>("#services");

      const headerH = () =>
        document.querySelector<HTMLElement>("header")?.offsetHeight ?? 0;

      /**
       * Pin `under` and slide `over` across it.
       * `start` is the scroll position where the pin begins; the hand-off
       * then runs for `distance` px of scrolling.
       */
      const overlay = (opts: {
        under: HTMLElement;
        over: HTMLElement;
        start: () => number;
        distance: () => number;
        underOrigin: string;
      }) => {
        const { under, over, start, distance, underOrigin } = opts;

        // The arriving section must sit above the pinned one and be opaque.
        gsap.set(over, {
          position: "relative",
          zIndex: Number(gsap.getProperty(under, "zIndex")) + 1 || 2,
          backgroundColor: "var(--att-paper)",
          transformOrigin: "50% 0%",
        });

        const tl = gsap.timeline({
          defaults: { ease: "none", force3D: true },
          scrollTrigger: {
            trigger: under,
            start,
            end: () => start() + distance(),
            pin: under,
            pinSpacing: false, // `over` flows up over it instead
            anticipatePin: 1,
            scrub: OVERLAY.scrub,
            invalidateOnRefresh: true,
          },
        });

        // Switch the shrink origin a hair after the start, while the scale is
        // still ~1, so the change is invisible. (A set at exactly 0 would be
        // applied on the very first render, before any scrolling.)
        tl.set(under, { transformOrigin: underOrigin }, 0.01);

        // Underneath: recede and fade slowly into the background. Explicit
        // start values (and no immediate render) so a section that was itself
        // just scaled by the previous hand-off can't leak its scale into
        // this one when ScrollTrigger re-measures.
        tl.fromTo(
          under,
          { scale: 1 },
          { scale: OVERLAY.underScale, immediateRender: false },
          0,
        ).fromTo(
          under,
          { opacity: 1 },
          { opacity: 0, ease: "power1.in", immediateRender: false },
          0,
        );

        // Arriving: scale up to full size, top corners square off.
        tl.fromTo(
          over,
          {
            scale: OVERLAY.overScale,
            borderTopLeftRadius: OVERLAY.radius,
            borderTopRightRadius: OVERLAY.radius,
          },
          {
            scale: 1,
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            force3D: false,
          },
          0,
        );
      };

      // Hero → Selected work. The hero is pinned from the very top.
      if (hero && work) {
        gsap.set(hero, { transformOrigin: "50% 40%", willChange: "transform" });
        overlay({
          under: hero,
          over: work,
          start: () => docTop(hero) - headerH(),
          distance: () => hero.offsetHeight,
          underOrigin: "50% 40%",
        });
      }

      // Selected work → What we make. Work scrolls normally, then pins once
      // its bottom edge reaches the bottom of the screen.
      if (work && services) {
        overlay({
          under: work,
          over: services,
          start: () => docTop(work) + work.offsetHeight - window.innerHeight,
          distance: () => window.innerHeight,
          underOrigin: "50% 100%",
        });
      }
    });

    return () => mm.revert();
  }, []);

  // `html { scroll-behavior: smooth }` makes ScrollTrigger's own scroll
  // restoration during a refresh animate, which reads as a jump. Switch it
  // off only while a refresh is happening; anchor links keep their smooth
  // scroll the rest of the time.
  useEffect(() => {
    const root = document.documentElement;
    const pause = () => {
      root.style.scrollBehavior = "auto";
    };
    const resume = () => {
      root.style.scrollBehavior = "";
    };

    ScrollTrigger.addEventListener("refreshInit", pause);
    ScrollTrigger.addEventListener("refresh", resume);
    return () => {
      ScrollTrigger.removeEventListener("refreshInit", pause);
      ScrollTrigger.removeEventListener("refresh", resume);
      resume();
    };
  }, []);

  // The accordion changes the page height when a row opens, which would leave
  // trigger positions stale. Re-measure, but only for real height changes and
  // only after things have settled.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    let lastHeight = document.body.offsetHeight;

    const ro = new ResizeObserver(() => {
      const h = document.body.offsetHeight;
      if (Math.abs(h - lastHeight) < 24) return;
      lastHeight = h;
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 250);
    });
    ro.observe(document.body);

    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
  }, []);

  return null;
}
