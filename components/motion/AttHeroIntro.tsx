"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Hero intro: ONE timeline, sequenced with a light overlap.
 *   1. headline  words rise out of a mask, un-blurring and un-skewing,
 *                while the whole block settles from a slight zoom
 *   2. dot       the red full stop drops in from the upper right, tumbling
 *                flat, lands as "Move" settles, bounces in place and glows
 *   3. sub       fades up and sharpens          (as the dot's bounces settle)
 *   4. cta       buttons rise in one by one     (starts just as the sub settles)
 *   5. cue       scroll cue fades in last
 *
 * It finds elements by data attributes inside [data-hero-root], so the page
 * stays a server component. Nothing is visible before this runs ([data-hero]
 * is opacity 0 in globals.css), and the timeline waits for web fonts so the
 * headline never jumps. Reduced-motion users get the finished hero at once.
 *
 * The dot's glow is two CSS custom properties (--g, --r) tweened here and
 * rendered by `.att-dot[data-hero-dot]` in globals.css.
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

    // Reduced motion: show the finished hero immediately, dot softly lit.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(all, { opacity: 1 });
      gsap.set(dots, { "--g": 0.4 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let cancelled = false;

      // The dot's moves are measured in headline-sizes, so they scale with it.
      const fs =
        parseFloat(getComputedStyle(headline[0] ?? root).fontSize) || 96;

      // Reveal the containers, then park every piece in its start pose.
      // useGSAP runs before first paint, so there is no flash.
      gsap.set(all, { opacity: 1 });
      gsap.set(words, {
        yPercent: 118,
        skewY: 5,
        opacity: 0,
        filter: "blur(10px)",
      });
      gsap.set(dots, {
        opacity: 0,
        x: fs * 0.2, // a touch to the right…
        y: -fs * 1.0, // …and a line above its place
        rotation: 28, // tilted, so it tumbles flat on the way down
        transformOrigin: "50% 100%",
        "--g": 0,
        "--r": 1,
      });
      gsap.set(sub, { y: 28, opacity: 0, filter: "blur(8px)" });
      gsap.set(ctas, { y: 22, opacity: 0, scale: 0.96 });
      gsap.set(cue, { y: 10, opacity: 0 });

      /* ── The dot: drop → squash → bounce in place → glow ───────── */
      const buildDot = () => {
        const dt = gsap.timeline();
        if (!dots.length) return dt;

        const FALL = 0.55;

        // Arrive: a curved path (x eases out, y eases in) while it un-tilts
        dt.to(dots, { opacity: 1, duration: 0.12, ease: "none" }, 0)
          .to(dots, { y: 0, duration: FALL, ease: "power2.in" }, 0)
          .to(dots, { x: 0, duration: FALL, ease: "power2.out" }, 0)
          .to(dots, { rotation: 0, duration: FALL, ease: "power1.inOut" }, 0);

        // First landing: hard squash, then spring back; a ripple leaves the square
        dt.to(
          dots,
          { scaleY: 0.55, scaleX: 1.35, duration: 0.07, ease: "power1.out" },
          FALL,
        )
          .to(
            dots,
            {
              scaleY: 1,
              scaleX: 1,
              duration: 0.4,
              ease: "elastic.out(1, 0.45)",
            },
            FALL + 0.07,
          )
          .fromTo(
            dots,
            { "--r": 0 },
            { "--r": 1, duration: 1.05, ease: "power2.out" },
            FALL,
          );

        // Bounce in place — each hop smaller than the last, each landing flashes
        // [height (× headline size), half-time, squashY, squashX, glow flash]
        const hops: [number, number, number, number, number][] = [
          [0.32, 0.22, 0.8, 1.12, 0.85],
          [0.12, 0.14, 0.9, 1.06, 0.65],
          [0.04, 0.09, 0.95, 1.03, 0.5],
        ];
        const flashes: { at: number; g: number }[] = [{ at: FALL, g: 1 }];
        let t = FALL + 0.07;
        for (const [h, d, sy, sx, g] of hops) {
          dt.to(dots, { y: -fs * h, duration: d, ease: "power2.out" }, t);
          t += d;
          dt.to(dots, { y: 0, duration: d, ease: "power2.in" }, t);
          t += d;
          dt.to(
            dots,
            { scaleY: sy, scaleX: sx, duration: 0.05, ease: "power1.out" },
            t,
          ).to(
            dots,
            { scaleY: 1, scaleX: 1, duration: 0.2, ease: "power2.out" },
            t + 0.05,
          );
          flashes.push({ at: t, g });
          t += 0.05;
        }

        // Glow: one non-overlapping chain — flash on each landing, decay between
        const REST = 0.4;
        flashes.forEach((f, i) => {
          const next = flashes[i + 1]?.at;
          dt.to(dots, { "--g": f.g, duration: 0.06, ease: "power2.out" }, f.at);
          dt.to(
            dots,
            {
              "--g": next ? 0.45 : REST,
              duration: next ? Math.max(0.1, next - f.at - 0.06) : 0.9,
              ease: "power2.out",
            },
            f.at + 0.06,
          );
        });

        // Then it breathes twice and rests with a soft halo
        const settle = flashes[flashes.length - 1].at + 0.06 + 0.9;
        dt.to(
          dots,
          {
            "--g": 0.62,
            duration: 1.1,
            ease: "sine.inOut",
            repeat: 1,
            yoyo: true,
          },
          settle,
        );

        return dt;
      };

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
      ).to(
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
      );

      // 2 · Dot — starts as the last word is settling, lands with it
      tl.addLabel("dot", ">-0.55");
      tl.add(buildDot(), "dot");

      // 3 · Sub — as the dot's bounces settle
      tl.to(
        sub,
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power3.out",
        },
        "dot+=1.05",
      )
        // 4 · CTA — starts just as the sub settles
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
          gsap.set(dots, { clearProps: "transform" });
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
