import { cn } from "@/lib/utils/cn";

/**
 * Flat placeholder surface for the work grid and service panels.
 *
 * A single solid tone — no tiles, no grid lines — so the cards stay quiet
 * until real photography lands. To swap in imagery later, render
 * <Image fill /> in the same slot; nothing else changes.
 */

const COLORS = {
  black: "var(--att-black)",
  ink: "var(--att-ink)",
  silver: "var(--att-silver)",
  paper: "var(--att-paper)",
  signal: "var(--att-signal)",
  orange: "var(--att-orange)",
  green: "var(--att-green)",
  teal: "var(--att-teal)",
  blue: "var(--att-blue)",
  purple: "var(--att-purple)",
} as const;

export type ArtTone = keyof typeof COLORS;

/** Background tone per discipline / category — keeps the grid readable as a set. */
export const toneForCategory: Record<string, ArtTone> = {
  Print: "black",
  Impact: "teal",
  Branding: "green",
  Photography: "purple",
  Campaign: "orange",
  Film: "blue",
  Advertising: "signal",
  Digital: "blue",
};

export function AttArtwork({
  tone = "ink",
  className,
}: {
  tone?: ArtTone;
  className?: string;
}) {
  return (
    <div
      className={cn("att-art absolute inset-0 h-full w-full", className)}
      style={{ backgroundColor: COLORS[tone] }}
      aria-hidden="true"
    />
  );
}
