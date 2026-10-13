"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { DIST, DUR, EASE, START, STAGGER } from "@/lib/motion/tokens";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Mobile browser bars showing/hiding resize the viewport; don't re-measure
// (and visibly jump) every time that happens.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Remove the compositor hints and inline styles once a reveal has landed. */
const CLEAR = "transform,opacity,visibility";

/**
 * Scroll animations, driven by data attributes so pages stay server components.
 *
 *   data-fx="title"    section titles — line-by-line mask reveal
 *   data-fx="text"     paragraphs, buttons, tiles — soft fade-up. Elements that
 *                      arrive together are batched and staggered as one group
 *   data-fx="stagger"  a group (list rows, steps) revealed child by child.
 *                      Optional data-fx-items="<selector>" picks the children
 *   data-fx="rules"    column rules that draw down once
 *
 * Everything plays once and never reverses. Only transform and opacity are
 * animated, so scrolling stays on the compositor.
 *
 * On the home page it also gives the hero a quiet exit: as you scroll, the hero
 * drifts up slightly and fades, tied directly to the scroll position. There is
 * no pinning and no scaling of whole sections (that earlier approach re-rastered
 * tall sections every frame and shifted whenever the accordion changed the page
 * height).
 *
 * Smooth scrolling itself is native: `html { scroll-behavior: smooth }` in
 * globals.css handles anchor links such as the hero's EXPLORE cue.
 */
export function AttScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // ── Titles ───────────────────────────────────────────────────────
      gsap.utils.toArray<HTMLElement>("[data-fx='title']").forEach((el) => {
        let played = false;

        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true, // re-splits on resize / font load until it has played
          onSplit(self) {
            // A re-split after the reveal must not animate again.
            if (played) return;

            return gsap.from(self.lines, {
              yPercent: 110,
              duration: DUR.title,
              ease: EASE.expo,
              stagger: STAGGER.lines,
              scrollTrigger: { trigger: el, start: START.title, once: true },
              onComplete: () => {
                played = true;
                // Put the heading back exactly as authored: no mask wrappers
                // left in the DOM, nothing to re-split on resize.
                self.revert();
              },
            });
          },
        });
      });

      // ── Text, buttons, tiles — batched so neighbours cascade together ─
      const texts = gsap.utils.toArray<HTMLElement>("[data-fx='text']");
      if (texts.length) {
        gsap.set(texts, { y: DIST.text, autoAlpha: 0 });

        ScrollTrigger.batch(texts, {
          start: START.text,
          once: true,
          interval: 0.12,
          batchMax: 4,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: DUR.text,
              ease: EASE.out,
              stagger: STAGGER.batch,
              overwrite: true,
              clearProps: CLEAR,
            }),
        });
      }

      // ── Groups — rows, steps, definition lists ───────────────────────
      gsap.utils.toArray<HTMLElement>("[data-fx='stagger']").forEach((el) => {
        const selector = el.dataset.fxItems;
        const items = selector
          ? Array.from(el.querySelectorAll<HTMLElement>(selector))
          : Array.from(el.children);
        if (items.length === 0) return;

        gsap.set(items, { y: DIST.group, autoAlpha: 0 });

        ScrollTrigger.create({
          trigger: el,
          start: START.group,
          once: true,
          onEnter: () =>
            gsap.to(items, {
              y: 0,
              autoAlpha: 1,
              duration: DUR.group,
              ease: EASE.out,
              stagger: STAGGER.group,
              clearProps: CLEAR,
            }),
        });
      });

      // ── Column rules — draw down once ────────────────────────────────
      gsap.utils.toArray<HTMLElement>("[data-fx='rules']").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0, transformOrigin: "50% 0%" },
          {
            scaleY: 1,
            duration: DUR.rules,
            ease: EASE.expo,
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: START.rules, once: true },
          },
        );
      });

      // ── Hero exit (home only) ────────────────────────────────────────
      const heroRoot = document.querySelector<HTMLElement>("[data-hero-root]");
      const field = heroRoot?.firstElementChild as HTMLElement | null;

      if (heroRoot && field) {
        const headerH = () =>
          document.querySelector<HTMLElement>("header")?.offsetHeight ?? 0;

        // Scrubbed to the scroll position, with a touch of smoothing.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: heroRoot,
            start: () => `top ${headerH()}px`,
            end: () => `bottom ${headerH()}px`,
            scrub: 0.5,
            invalidateOnRefresh: true,
            // The compositor hint only lives while the hero is on screen.
            onToggle: (self) => {
              field.style.willChange = self.isActive
                ? "transform, opacity"
                : "auto";
            },
          },
        });

        tl.fromTo(field, { y: 0 }, { y: -56 }, 0).fromTo(
          field,
          { opacity: 1 },
          { opacity: 0, ease: "power1.in" },
          0,
        );
      }
    });

    return () => mm.revert();
  }, []);

  // `html { scroll-behavior: smooth }` makes ScrollTrigger's own scroll
  // restoration during a refresh animate, which reads as a jump. Switch it off
  // only while a refresh is happening; anchor links keep their smooth scroll
  // the rest of the time.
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

  // The accordion changes the page height when a row opens, which leaves the
  // trigger positions of not-yet-revealed content stale. Re-measure once the
  // height has actually settled: the timer re-arms on every size change, so it
  // fires after the last frame of the transition and sees the final height.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let lastHeight = document.documentElement.scrollHeight;

    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const h = document.documentElement.scrollHeight;
        if (Math.abs(h - lastHeight) < 24) return;
        lastHeight = h;
        ScrollTrigger.refresh();
      }, 200);
    };

    const ro = new ResizeObserver(settle);
    ro.observe(document.body);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  return null;
}
