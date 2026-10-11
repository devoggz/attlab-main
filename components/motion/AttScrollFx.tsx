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

const EASE = "power3.out";

// Reveal once when the element reaches the trigger line, never reverse.
const reveal = (el: Element, start: string) => ({
  trigger: el,
  start,
  once: true,
});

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
          y: 16,
          autoAlpha: 0,
          duration: 1.3,
          ease: EASE,
          stagger: 0.08,
          force3D: true,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: reveal(el, "top 86%"),
        });
      });

      // ── Section hand-offs ────────────────────────────────────────────
      const hero = document.querySelector<HTMLElement>(
        "section[aria-label='Introduction']",
      );
      // Page order: hero → What we make (#services) → Selected work (#work).
      const first = document.querySelector<HTMLElement>("#services");
      const second = document.querySelector<HTMLElement>("#work");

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
        /** Called with the hand-off's scroll progress (0 → 1). */
        onProgress?: (progress: number) => void;
        /** Add extra tweens to the same scrubbed timeline (0 → 1). */
        extend?: (tl: gsap.core.Timeline) => void;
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
            onUpdate: opts.onProgress
              ? (self) => opts.onProgress?.(self.progress)
              : undefined,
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
          { opacity: 0, ease: "power2.in", immediateRender: false },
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

        opts.extend?.(tl);
      };

      // Hero → What we make. The hero is pinned from the very top.
      if (hero && first) {
        gsap.set(hero, { transformOrigin: "50% 40%", willChange: "transform" });

        // The red square: the hero's scroll cue hands it to the top edge of
        // What we make, which then appears to be pulled up by it.
        const cue = hero.querySelector<HTMLElement>(".att-scroll-cue");
        const track = hero.querySelector<HTMLElement>(".att-scroll-track");
        const handle = first.querySelector<HTMLElement>("[data-handle]");

        // Where the cue's square lands (bottom of its track), measured from the
        // first section's top edge. Layout-based, so it ignores transforms and
        // is re-measured on every refresh. Divided by the start scale because
        // the section is drawn slightly smaller at the start of the hand-off.
        const handleStartY = () => {
          if (!track || !handle) return 0;
          const landing =
            docTop(track) + track.offsetHeight - handle.offsetHeight;
          return (landing - docTop(first)) / OVERLAY.overScale;
        };

        overlay({
          under: hero,
          over: first,
          start: () => docTop(hero) - headerH(),
          distance: () => hero.offsetHeight,
          underOrigin: "50% 40%",
          // The moment scrolling begins, the cue's own square steps aside
          // (CSS: .is-latched) and the handle takes over at the same spot.
          onProgress: (p) => cue?.classList.toggle("is-latched", p > 0.002),
          extend:
            handle && track
              ? (tl) => {
                  // Lands and latches on: quick, small pop.
                  tl.fromTo(
                    handle,
                    { opacity: 0, scale: 0.3 },
                    {
                      opacity: 1,
                      scale: 1,
                      duration: 0.06,
                      ease: "power2.out",
                    },
                    0,
                  )
                    // Rides up with the edge, settling onto it as it pulls.
                    .fromTo(
                      handle,
                      { y: handleStartY },
                      { y: -4, duration: 0.7, ease: "power2.inOut" },
                      0,
                    )
                    // Releases as the section docks under the header.
                    .to(
                      handle,
                      {
                        opacity: 0,
                        scale: 0,
                        duration: 0.14,
                        ease: "power2.in",
                      },
                      0.84,
                    );
                }
              : undefined,
        });
      }

      // What we make → Selected work. What we make scrolls normally, then pins
      // once its bottom edge reaches the bottom of the screen.
      if (first && second) {
        overlay({
          under: first,
          over: second,
          start: () => docTop(first) + first.offsetHeight - window.innerHeight,
          distance: () => window.innerHeight,
          underOrigin: "50% 100%",
        });
      }
    });

    return () => {
      mm.revert();
      document.querySelector(".att-scroll-cue")?.classList.remove("is-latched");
    };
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
