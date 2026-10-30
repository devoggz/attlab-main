"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";
import { BRAND, EXPO } from "@/components/projects/AttDiscoveryBoard";

/* ── Shared kit for the Strategy and Character boards ─────────────────────
   Everything here is the Discovery board's own vocabulary (brand greens,
   dark panels, reveal-on-scroll, counting numbers), re-exported so the new
   boards import from one place. Nothing is redefined.                     */

export {
  APPLE,
  BRAND,
  Count,
  DARK_PANEL,
  Disc,
  EASE,
  EXPO,
  ICONS,
  KENYA_PATH,
  MAP,
  PLACES,
  pad,
  rise,
  splitLead,
  useCount,
  useReveal,
} from "@/components/projects/AttDiscoveryBoard";

/** Soft fade-up with an explicit delay. Instant while hidden. Never put this
    on an `att-surface-card` itself (its hover transform would be overridden):
    wrap the card, or animate what is inside it. */
export const enter = (
  shown: boolean,
  delay = 0,
  ms = 900,
  y = 14,
): CSSProperties =>
  shown
    ? {
        opacity: 1,
        transform: "none",
        transition: `opacity ${ms}ms ${EXPO} ${delay}ms, transform ${ms}ms ${EXPO} ${delay}ms`,
      }
    : {
        opacity: 0,
        transform: `translate3d(0, ${y}px, 0)`,
        transition: "none",
      };

/** A line that draws itself along the x axis (give it a height of 1–2px). */
export const draw = (shown: boolean, delay = 0, ms = 1400): CSSProperties => ({
  transformOrigin: "left center",
  transform: shown ? "scaleX(1)" : "scaleX(0)",
  transition: shown ? `transform ${ms}ms ${EXPO} ${delay}ms` : "none",
});

/** GRUTH's Datum: a gold point, optionally with a quiet ping around it. */
export function Datum({
  size = 8,
  ping = false,
  className,
}: {
  size?: number;
  ping?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
    >
      {ping && (
        <span
          className="absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden"
          style={{ backgroundColor: BRAND.gold }}
        />
      )}
      <span
        className="relative size-full rounded-full"
        style={{ backgroundColor: BRAND.gold }}
      />
    </span>
  );
}

/** Small mono caps — the site's metadata voice. */
export const MONO = "att-mono text-[0.62rem]! tracking-[0.14em] uppercase";
export const LABEL = "att-label text-[0.62rem]!";
