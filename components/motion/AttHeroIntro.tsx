"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Hero intro: ONE timeline, sequenced with a light overlap.
 *   1. headline  words rise out of a mask, un-blurring and un-skewing,
 *                while the whole block settles from a slight zoom
 *   2. dot       pops in with a soft overshoot
 *   3. sub       fades up and sharpens          (starts after the dot lands)
 *   4. cta       buttons rise in one by one     (starts just as the sub settles)
 *   5. cue       scroll cue fades in last
 *
 * It finds elements by data attributes inside [data-hero-root], so the page
 * stays a server component. Nothing is visible before this runs ([data-hero]
 * is opacity 0 in globals.css), and the timeline waits for web fonts so the
 * headline never jumps. Reduced-motion users get the finished hero at once.
 */
export function AttHeroIntro() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>("[data-hero-root]");
    if (!root) return;

    const q = gsap.utils.selector(root);
    const all = q("[data-hero]");
    const headline = q("[data-hero='headline']");
    const words = q("[data-hero-word]");
    const dots = q("[data-hero-dot]");
    const sub = q("[data-hero='sub']");
    const ctas = q("[data-hero='cta'] > *");
    const cue = q("[data-hero='cue']");

    const mm = gsap.matchMedia();

    // Reduced motion: show the finished hero immediately.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(all, { opacity: 1 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let cancelled = false;

      // Reveal the containers, then park every piece in its start pose.
      // useGSAP runs before first paint, so there is no flash.
      gsap.set(all, { opacity: 1 });
      gsap.set(words, {
        yPercent: 118,
        skewY: 5,
        opacity: 0,
        filter: "blur(10px)",
      });
      gsap.set(dots, { scale: 0, opacity: 0 });
      gsap.set(sub, { y: 28, opacity: 0, filter: "blur(8px)" });
      gsap.set(ctas, { y: 22, opacity: 0, scale: 0.96 });
      gsap.set(cue, { y: 10, opacity: 0 });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "expo.out" },
      });

      // 1 · Headline — slow, staggered mask reveal + gentle settle
      tl.fromTo(
        headline,
        { scale: 1.03, transformOrigin: "50% 50%" },
        { scale: 1, duration: 3.4, ease: "power3.out" },
        0,
      )
        .to(
          words,
          {
            yPercent: 0,
            skewY: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.7,
            stagger: 0.18,
          },
          0,
        )
        // 2 · Dot — lands as the last word settles
        .to(
          dots,
          { scale: 1, opacity: 1, duration: 1, ease: "back.out(2.2)" },
          ">-0.55",
        )
        // 3 · Sub — right after the dot lands
        //     (was duration 1.4, offset ">+0.1")
        .to(
          sub,
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
          },
          ">+0.05",
        )
        // 4 · CTA — starts just as the sub settles
        //     (was duration 1.2, stagger 0.16, offset ">+0.05")
        .to(
          ctas,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.05,
            stagger: 0.13,
            ease: "power3.out",
          },
          ">-0.1",
        )
        // 5 · Scroll cue — last
        .to(cue, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, ">-0.3")
        // Hand control back to CSS (hover transitions, no stray filters)
        .add(() => {
          gsap.set(words, { clearProps: "filter,transform" });
          gsap.set(sub, { clearProps: "filter,transform" });
          gsap.set(ctas, { clearProps: "transform,opacity" });
        });

      // Wait for web fonts so the headline can't reflow mid-animation.
      const start = () => {
        if (!cancelled) gsap.delayedCall(0.25, () => tl.play());
      };
      if (document.fonts?.ready) document.fonts.ready.then(start);
      else start();

      return () => {
        cancelled = true;
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
