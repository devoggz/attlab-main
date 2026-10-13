"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { EASE } from "@/lib/motion/tokens";

gsap.registerPlugin(useGSAP);

/** Longest we will wait for web fonts before starting anyway (seconds). */
const FONT_WAIT = 0.7;

/**
 * Hero intro — one calm timeline, about two seconds end to end.
 *
 *   1. headline  each word rises out of its own mask, left to right
 *   2. dot       the red full stop scales in once, with a single soft ripple,
 *                then rests with a faint glow (no bouncing)
 *   3. sub       fades up as the last word settles
 *   4. cta       the two buttons follow, one after the other
 *   5. cue       the scroll cue fades in last
 *
 * What changed from the earlier version, and why it feels smoother:
 *   - No blur() or skew on the headline and sub copy. Animating a filter on
 *     very large text forces a repaint every frame; the rise is now a pure
 *     transform, which runs on the GPU.
 *   - No elastic or multi-hop bounce on the dot. One pop, one ripple, done.
 *   - No fixed 250ms delay. The timeline starts as soon as web fonts are
 *     ready, and never waits longer than FONT_WAIT.
 *   - No permanent will-change; transforms are cleared when the timeline ends
 *     so hover transitions on the buttons are handled by CSS again.
 *
 * It finds elements by data attributes inside [data-hero-root], so the page
 * stays a server component. [data-hero] is opacity 0 in globals.css until this
 * runs. Reduced-motion visitors get the finished hero immediately.
 *
 * The dot's glow is two CSS custom properties (--g, --r) rendered by
 * `.att-dot[data-hero-dot]` in globals.css.
 */
export function AttHeroIntro() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>("[data-hero-root]");
    if (!root) return;

    const q = gsap.utils.selector(root);
    const all = q("[data-hero]");
    const words = q("[data-hero-word]");
    const dots = q("[data-hero-dot]");
    const sub = q("[data-hero='sub']");
    const ctas = q("[data-hero='cta'] > *");
    const cue = q("[data-hero='cue']");

    const mm = gsap.matchMedia();

    // Reduced motion: the finished hero, dot softly lit.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(all, { opacity: 1 });
      gsap.set(dots, { "--g": 0.4 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let cancelled = false;
      let started = false;

      // Reveal the containers, then park every piece in its start pose.
      // useGSAP runs before first paint, so nothing flashes.
      gsap.set(all, { opacity: 1 });
      gsap.set(words, { yPercent: 125 });
      gsap.set(dots, {
        scale: 0,
        transformOrigin: "50% 100%",
        "--g": 0,
        "--r": 1,
      });
      gsap.set(sub, { y: 18, opacity: 0 });
      gsap.set(ctas, { y: 14, opacity: 0 });
      gsap.set(cue, { y: 8, opacity: 0 });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: EASE.out },
        onComplete: () => {
          // Hand control back to CSS. The [data-hero] wrappers keep their
          // inline opacity: 1, since the stylesheet starts them at 0.
          gsap.set(words, { clearProps: "transform" });
          gsap.set(dots, { clearProps: "transform" });
          gsap.set(sub, { clearProps: "transform" });
          gsap.set(cue, { clearProps: "transform" });
          gsap.set(ctas, { clearProps: "transform,opacity" });
        },
      });

      // 1 · Headline
      tl.to(
        words,
        { yPercent: 0, duration: 1.15, ease: EASE.expo, stagger: 0.1 },
        0,
      );

      // 2 · Dot — lands as the last word settles
      tl.to(
        dots,
        { scale: 1, duration: 0.7, ease: "back.out(1.4)" },
        0.8,
      )
        .to(dots, { "--g": 0.9, duration: 0.25, ease: EASE.soft }, 0.8)
        .to(dots, { "--g": 0.4, duration: 1, ease: EASE.soft }, 1.05)
        .fromTo(
          dots,
          { "--r": 0 },
          { "--r": 1, duration: 1.2, ease: EASE.soft, immediateRender: false },
          0.85,
        );

      // 3 · Sub  4 · Buttons  5 · Cue
      tl.to(sub, { y: 0, opacity: 1, duration: 0.9 }, 0.6)
        .to(ctas, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 0.8)
        .to(cue, { y: 0, opacity: 1, duration: 0.8, ease: EASE.soft }, 1.3);

      // Start when fonts are ready so the headline can't reflow mid-reveal,
      // but never wait longer than FONT_WAIT.
      const go = () => {
        if (cancelled || started) return;
        started = true;
        tl.play();
      };
      const cap = gsap.delayedCall(FONT_WAIT, go);
      if (document.fonts?.ready) document.fonts.ready.then(go);
      else go();

      return () => {
        cancelled = true;
        cap.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
