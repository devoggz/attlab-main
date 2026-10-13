/**
 * One motion language for the whole site.
 *
 * Every GSAP animation (hero intro, scroll reveals) reads from here, so the
 * easing, distances and timing feel like one system. Change a value once and
 * the whole page follows.
 *
 * Rules the animations follow:
 *   - transform + opacity only (compositor-friendly, no layout or paint cost)
 *   - small travel distances, long soft decelerations, no overshoot on layout
 *   - play once; nothing re-triggers when you scroll back up
 */
export const EASE = {
  /** Long, soft landing — headlines and the hero. */
  expo: "expo.out",
  /** Everyday reveal — paragraphs, buttons, rows, tiles. */
  out: "power3.out",
  /** Quiet fades. */
  soft: "power2.out",
} as const;

/** Travel distance (px) for fade-ups. Small on purpose. */
export const DIST = {
  text: 22,
  group: 26,
} as const;

/** Durations (seconds). */
export const DUR = {
  title: 1.2,
  text: 0.95,
  group: 0.9,
  rules: 1.6,
} as const;

/** Gaps between staggered items (seconds). */
export const STAGGER = {
  lines: 0.08,
  batch: 0.09,
  group: 0.07,
} as const;

/** Scroll position where a reveal fires, as a share of the viewport height. */
export const START = {
  title: "top 88%",
  text: "top 90%",
  group: "top 88%",
  rules: "top 85%",
} as const;
