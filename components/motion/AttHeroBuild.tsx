"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** The little site, in grid units. Origin is the bottom-left of the floor. */
const BASE_COLS = 5; // bricks laid along the floor while the square rolls (cols 0‥4)
const TOWER_ROWS = 3; // tower grown under the square on col 5 (rows 0‥2)

const base = Array.from({ length: BASE_COLS }, (_, c) => ({ c, r: 0 }));
const tower = Array.from({ length: TOWER_ROWS }, (_, r) => ({
  c: BASE_COLS,
  r,
}));

const cell = (c: number, r: number) =>
  ({ "--c": c, "--r": r }) as React.CSSProperties;

/**
 * Hero "build" story — the logo's red square, doing a little construction.
 *
 *   0  wake    the square in the headline's full stop pulses once
 *   1  drop    a red square falls in and bounces to rest
 *   2  roll    it tumbles corner-over-corner along a hairline floor,
 *              leaving a brick in every cell it crosses
 *   3  build   a tower grows beneath it, lifting it one step at a time
 *   4  finish  it swells and settles, a ring ripples out, the headline's
 *              square answers, then it breathes twice and rests
 *
 * Starts when AttHeroIntro announces "att:hero-ready" (or after a fallback
 * delay), pauses while the hero is off-screen, and plays once. Reduced-motion
 * visitors get the finished composition, still.
 */
export function AttHeroBuild() {
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = stage.current;
      if (!el) return;

      const actor = el.querySelector<HTMLElement>("[data-b='actor']");
      const ring = el.querySelector<HTMLElement>("[data-b='ring']");
      const floor = el.querySelector<HTMLElement>("[data-b='floor']");
      const baseBricks = gsap.utils.toArray<HTMLElement>(
        el.querySelectorAll("[data-b='base']"),
      );
      const towerBricks = gsap.utils.toArray<HTMLElement>(
        el.querySelectorAll("[data-b='tower']"),
      );
      if (!actor || !ring || !floor) return;

      const hero = el.closest<HTMLElement>("[data-hero-root]");
      const dots = hero
        ? gsap.utils.toArray<HTMLElement>(
            hero.querySelectorAll("[data-hero-dot]"),
          )
        : [];

      const mm = gsap.matchMedia();

      // Reduced motion: the finished composition, no movement.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(baseBricks, { opacity: 1 });
        gsap.set(towerBricks, { opacity: 1 });
        gsap.set(floor, { opacity: 1 });
        gsap.set(actor, {
          opacity: 1,
          xPercent: 100 * BASE_COLS,
          yPercent: -100 * TOWER_ROWS,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let started = false;
        let visible = true;

        // Start poses
        gsap.set(floor, { opacity: 1, scaleX: 0, transformOrigin: "0% 50%" });
        gsap.set(baseBricks, {
          opacity: 0,
          scale: 0.5,
          transformOrigin: "50% 100%",
        });
        gsap.set(towerBricks, {
          opacity: 1,
          scaleY: 0,
          transformOrigin: "50% 100%",
        });
        gsap.set(ring, { opacity: 0 });
        gsap.set(actor, { opacity: 0 });

        const unit = actor.offsetWidth || 16;
        // Enough units to start just above the top edge of the hero.
        const dropUnits = Math.ceil(el.clientHeight / unit) + 2;

        const tl = gsap.timeline({ paused: true });
        let t = 0;

        // 0 · Wake — the logo's own square pulses once
        if (dots.length) {
          tl.to(
            dots,
            { scale: 1.45, duration: 0.28, ease: "power2.out" },
            0,
          ).to(
            dots,
            { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
            0.28,
          );
        }

        // 1 · Drop & bounce
        t = 0.4;
        const fall = Math.min(1.1, 0.45 + dropUnits * 0.018);
        tl.set(
          actor,
          {
            opacity: 1,
            xPercent: 0,
            yPercent: -dropUnits * 100,
            rotation: 0,
            scale: 1,
            transformOrigin: "50% 100%",
          },
          t,
        );
        tl.to(actor, { yPercent: 0, duration: fall, ease: "power2.in" }, t);
        t += fall;

        // A small squash on every impact; it relaxes while the next bounce starts.
        const land = () => {
          tl.to(
            actor,
            { scaleY: 0.74, scaleX: 1.14, duration: 0.07, ease: "power1.out" },
            t,
          );
          t += 0.07;
          tl.to(
            actor,
            { scaleY: 1, scaleX: 1, duration: 0.16, ease: "power2.out" },
            t,
          );
        };
        land();

        const bounces: [number, number][] = [
          [2.6, 0.3],
          [1, 0.19],
          [0.34, 0.11],
        ];
        for (const [height, d] of bounces) {
          tl.to(
            actor,
            { yPercent: -height * 100, duration: d, ease: "power2.out" },
            t,
          );
          t += d;
          tl.to(actor, { yPercent: 0, duration: d, ease: "power2.in" }, t);
          t += d;
          land();
        }

        // 2 · Roll — corner over corner, laying a brick in each cell it leaves
        const STEP = 0.44;
        t += 0.3;
        tl.set(actor, { transformOrigin: "100% 100%" }, t);
        tl.to(
          floor,
          { scaleX: 1, duration: STEP * BASE_COLS, ease: "none" },
          t,
        );
        base.forEach((_, i) => {
          tl.to(
            actor,
            { rotation: 90, duration: STEP, ease: "power2.inOut" },
            t,
          );
          t += STEP;
          tl.set(actor, { rotation: 0, xPercent: 100 * (i + 1) }, t);
          tl.to(
            baseBricks[i],
            { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
            t,
          );
        });

        // 3 · Build — the tower grows underneath and lifts the square
        t += 0.35;
        tl.set(actor, { transformOrigin: "50% 50%" }, t);
        tower.forEach((_, k) => {
          tl.to(
            towerBricks[k],
            { scaleY: 1, duration: 0.5, ease: "power3.out" },
            t,
          );
          tl.to(
            actor,
            { yPercent: -100 * (k + 1), duration: 0.5, ease: "power3.out" },
            t,
          );
          t += 0.5 + 0.14;
        });

        // 4 · Finish — swell, settle, ripple; the headline's square answers
        t += 0.1;
        tl.to(actor, { scale: 1.55, duration: 0.32, ease: "power3.out" }, t);
        tl.to(
          actor,
          { scale: 1, duration: 1, ease: "elastic.out(1, 0.55)" },
          t + 0.32,
        );
        tl.fromTo(
          ring,
          { scale: 1, opacity: 0.7 },
          { scale: 3, opacity: 0, duration: 1.3, ease: "power2.out" },
          t,
        );
        if (dots.length) {
          tl.to(
            dots,
            { scale: 1.45, duration: 0.28, ease: "power2.out" },
            t,
          ).to(
            dots,
            { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
            t + 0.28,
          );
        }

        // Breathe twice, then rest (2 half-cycles ends back at scale 1).
        tl.to(
          actor,
          {
            scale: 1.1,
            duration: 1.1,
            ease: "sine.inOut",
            repeat: 1,
            yoyo: true,
          },
          t + 1.5,
        );

        // Start / pause logic
        const play = () => {
          if (started) return;
          started = true;
          tl.play();
          if (!visible) tl.pause();
        };

        window.addEventListener("att:hero-ready", play);
        const fallback = gsap.delayedCall(10, play); // if the intro never announces itself

        const io = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            if (!started || tl.progress() >= 1) return;
            if (visible) tl.resume();
            else tl.pause();
          },
          { threshold: 0.1 },
        );
        io.observe(el);

        return () => {
          window.removeEventListener("att:hero-ready", play);
          fallback.kill();
          io.disconnect();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: stage },
  );

  return (
    <div ref={stage} className="att-build" aria-hidden="true">
      <div className="att-build-site">
        <span data-b="floor" className="att-build-floor" />
        {base.map(({ c, r }) => (
          <span
            key={`b${c}`}
            data-b="base"
            className="att-build-brick"
            style={cell(c, r)}
          />
        ))}
        {tower.map(({ c, r }) => (
          <span
            key={`t${r}`}
            data-b="tower"
            className="att-build-brick"
            style={cell(c, r)}
          />
        ))}
        <span data-b="actor" className="att-build-actor" style={cell(0, 0)}>
          <span data-b="ring" className="att-build-ring" />
        </span>
      </div>
    </div>
  );
}
