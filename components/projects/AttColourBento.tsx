"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { ColourPairing, ColourSwatch, ColourUsage } from "@/types/project";

/* ── Colour maths ─────────────────────────────────────────────────────────
   Everything on this page is computed from the hex values: text colours on
   tiles, contrast ratios, grades. Change a hex and all of it follows.      */

const DARK = "#0a0a0a";
const LIGHT = "#fafaf8";

function toRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "").trim();
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n) || full.length !== 6) return [128, 128, 128];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratioOf(a: number, b: number) {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function between(fg: string, bg: string) {
  return ratioOf(luminance(toRgb(fg)), luminance(toRgb(bg)));
}

function gradeOf(ratio: number) {
  return ratio >= 7
    ? "AAA"
    : ratio >= 4.5
      ? "AA"
      : ratio >= 3
        ? "AA Large"
        : "Avoid";
}

/** Near-black or off-white, whichever reads better on `hex`. */
function readable(hex: string) {
  const onDark = between(DARK, hex);
  const onLight = between(LIGHT, hex);
  const useDark = onDark >= onLight;
  const ratio = useDark ? onDark : onLight;
  return { fg: useDark ? DARK : LIGHT, ratio, grade: gradeOf(ratio) };
}

const ring = (fg: string) =>
  `inset 0 0 0 1px color-mix(in srgb, ${fg} 14%, transparent)`;

const EASE = "ease-[var(--att-ease-out-quint)]";

/* ── Caption row — same anatomy as the image tiles ───────────────────── */

function Caption({ text, n }: { text: string; n: number }) {
  return (
    <figcaption className="mt-3 flex items-start justify-between gap-4">
      <p className="min-w-0 text-[0.9rem] leading-snug">{text}</p>
      <p className="att-index shrink-0">{String(n).padStart(2, "0")}</p>
    </figcaption>
  );
}

/* ── 01 Palette: bento grid ──────────────────────────────────────────────
   Desktop is a 12-column grid. One hero tile (2 rows tall), the rest
   interlock around it and the last row always closes flush.
   Class names are written out in full so Tailwind can see them.        */

const LAYOUT: Record<number, string[]> = {
  3: ["md:col-span-6 md:row-span-2", "md:col-span-6", "md:col-span-6"],
  4: [
    "md:col-span-7 md:row-span-2",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-12",
  ],
  5: [
    "md:col-span-7 md:row-span-2",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-6",
    "md:col-span-6",
  ],
  6: [
    "md:col-span-6 md:row-span-2",
    "md:col-span-6",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-6",
    "md:col-span-6",
  ],
  7: [
    "md:col-span-6 md:row-span-2",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-6",
    "md:col-span-6",
  ],
  8: [
    "md:col-span-6 md:row-span-2",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
  ],
};

function slot(i: number, total: number) {
  const desktop = LAYOUT[total]?.[i] ?? "md:col-span-4";
  /* Phones: two columns. The hero spans both; an odd tile out does too. */
  const mobile =
    i === 0 || (i === total - 1 && (total - 1) % 2 === 1)
      ? "col-span-2"
      : "col-span-1";
  return cn(mobile, desktop);
}

function Tile({
  swatch,
  index,
  total,
  copied,
  onCopy,
}: {
  swatch: ColourSwatch;
  index: number;
  total: number;
  copied: boolean;
  onCopy: (hex: string) => void;
}) {
  const hex = swatch.hex.toUpperCase();
  const { fg, ratio, grade } = readable(hex);
  const [r, g, b] = toRgb(hex);
  const hero = index === 0;

  return (
    <li className={cn("min-h-0", slot(index, total))}>
      <button
        type="button"
        onClick={() => onCopy(hex)}
        aria-label={`Copy ${swatch.name} ${hex}`}
        className={cn(
          "group relative flex size-full flex-col justify-between overflow-hidden rounded-sm p-4 text-left md:p-5",
          "transition-[transform,box-shadow] duration-500",
          EASE,
          "hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.55)]",
          "focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--att-signal)]",
          "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        )}
        style={{ backgroundColor: hex, color: fg, boxShadow: ring(fg) }}
      >
        <span className="flex items-start justify-between gap-3">
          <span className="min-w-0">
            <span
              className={cn(
                "block font-medium leading-tight tracking-tight",
                hero ? "text-[clamp(1.25rem,2vw,1.75rem)]" : "text-[1rem]",
              )}
            >
              {swatch.name}
            </span>
            {swatch.role && (
              <span className="att-mono mt-1 block text-[0.68rem]! uppercase tracking-[0.08em] opacity-70">
                {swatch.role}
              </span>
            )}
          </span>

          <span
            aria-hidden="true"
            className={cn(
              "att-mono shrink-0 rounded-full px-2.5 py-1 text-[0.62rem]! uppercase tracking-[0.1em]",
              "transition-opacity duration-300",
              copied
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
            )}
            style={{
              backgroundColor: `color-mix(in srgb, ${fg} 16%, transparent)`,
            }}
          >
            {copied ? "Copied ✓" : "Copy"}
          </span>
        </span>

        <span className="flex items-end justify-between gap-3">
          <span className="min-w-0">
            <span
              className={cn(
                "att-mono block uppercase",
                hero ? "text-[1.05rem]!" : "text-[0.85rem]!",
              )}
            >
              {hex}
            </span>
            <span className="att-mono mt-0.5 block text-[0.68rem]! opacity-70">
              RGB {r} {g} {b}
            </span>
          </span>

          <span
            className="att-mono shrink-0 rounded-full px-2 py-0.5 text-[0.62rem]! uppercase tracking-[0.08em]"
            style={{
              boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${fg} 35%, transparent)`,
            }}
            title={`Text contrast on this colour: ${ratio.toFixed(1)}:1`}
          >
            Aa {ratio.toFixed(1)} · {grade}
          </span>
        </span>

        {swatch.usage && hero && (
          <span className="pointer-events-none absolute inset-x-5 bottom-14 hidden text-[0.8rem] leading-snug opacity-0 transition-opacity duration-500 group-hover:opacity-80 md:block">
            {swatch.usage}
          </span>
        )}
      </button>
    </li>
  );
}

function Palette({ swatches }: { swatches: ColourSwatch[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      /* clipboard blocked: the hex is on the tile anyway */
    }
    setCopied(hex);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  };

  return (
    <>
      <ul
        data-fx="stagger"
        className="grid auto-rows-[8.5rem] grid-cols-2 gap-2.5 md:auto-rows-[9.5rem] md:grid-cols-12 md:gap-3"
      >
        {swatches.map((swatch, i) => (
          <Tile
            key={swatch.name}
            swatch={swatch}
            index={i}
            total={swatches.length}
            copied={copied === swatch.hex.toUpperCase()}
            onCopy={onCopy}
          />
        ))}
      </ul>
      <p className="sr-only" role="status" aria-live="polite">
        {copied ? `${copied} copied to clipboard` : ""}
      </p>
    </>
  );
}

/* ── 02 Usage: proportion bar + legend ───────────────────────────────────
   Segments are sized by `share`. Hover or focus a segment or a legend row
   and the matching pair lights up while the rest recede.                  */

type Lookup = Map<string, ColourSwatch>;

function Usage({ items, lookup }: { items: ColourUsage[]; lookup: Lookup }) {
  const [active, setActive] = useState<string | null>(null);

  const rows = items.flatMap((u) => {
    const s = lookup.get(u.swatch.toLowerCase());
    return s
      ? [
          {
            name: s.name,
            hex: s.hex.toUpperCase(),
            share: u.share,
            note: u.note,
          },
        ]
      : [];
  });
  if (rows.length === 0) return null;

  const total = rows.reduce((n, r) => n + r.share, 0) || 1;
  const pct = (n: number) => Math.round((n / total) * 100);

  const hover = (name: string | null) => ({
    onMouseEnter: () => setActive(name),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(name),
    onBlur: () => setActive(null),
  });

  return (
    <>
      <ul
        aria-label="Colour proportions"
        className="flex h-28 gap-0.5 overflow-hidden rounded-sm md:h-36"
      >
        {rows.map((r) => {
          const { fg } = readable(r.hex);
          const on = active === r.name;
          const dim = active !== null && !on;
          return (
            <li
              key={r.name}
              tabIndex={0}
              aria-label={`${r.name}, ${pct(r.share)} percent`}
              {...hover(r.name)}
              className={cn(
                "relative min-w-0 outline-offset-2 transition-[flex-grow,opacity] duration-500",
                EASE,
                "focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
                "motion-reduce:transition-none",
              )}
              style={{
                flexBasis: 0,
                flexGrow: r.share * (on ? 1.6 : 1),
                opacity: dim ? 0.4 : 1,
                backgroundColor: r.hex,
                color: fg,
                boxShadow: ring(fg),
              }}
            >
              {pct(r.share) >= 6 && (
                <span className="att-mono absolute bottom-2 left-2.5 text-[0.7rem]!">
                  {pct(r.share)}%
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <ol className="mt-4 grid gap-x-8 md:grid-cols-2">
        {rows.map((r) => {
          const dim = active !== null && active !== r.name;
          return (
            <li
              key={r.name}
              {...hover(r.name)}
              className={cn(
                "flex items-start gap-3 border-t border-[var(--att-line)] py-3 transition-opacity duration-300",
                dim && "opacity-40",
              )}
            >
              <span
                aria-hidden="true"
                className="mt-1 size-3.5 shrink-0 rounded-[2px]"
                style={{
                  backgroundColor: r.hex,
                  boxShadow: "inset 0 0 0 1px rgba(128,128,128,0.4)",
                }}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{r.name}</span>
                  <span className="att-mono text-[0.75rem]! opacity-70">
                    {pct(r.share)}%
                  </span>
                </span>
                {r.note && (
                  <span className="mt-0.5 block text-[0.85rem] leading-snug text-[var(--att-black)]/70">
                    {r.note}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/* ── 03 Contrast pairings ────────────────────────────────────────────────
   Each tile is the real pairing, with the ratio and WCAG grade computed.
   Pairs that fail are shown on purpose, marked "Avoid".                   */

function Pairings({
  items,
  lookup,
}: {
  items: ColourPairing[];
  lookup: Lookup;
}) {
  const tiles = items.flatMap((p) => {
    const fg = lookup.get(p.foreground.toLowerCase());
    const bg = lookup.get(p.background.toLowerCase());
    if (!fg || !bg) return [];
    const ratio = between(fg.hex, bg.hex);
    return [
      {
        fg,
        bg,
        ratio,
        grade: gradeOf(ratio),
        note: p.note,
        meta: readable(bg.hex).fg,
      },
    ];
  });
  if (tiles.length === 0) return null;

  return (
    <ul
      data-fx="stagger"
      className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 md:gap-3"
    >
      {tiles.map((t) => {
        const avoid = t.grade === "Avoid";
        return (
          <li key={`${t.fg.name}-${t.bg.name}`} className="min-h-0">
            <div
              tabIndex={0}
              className={cn(
                "group relative flex h-full min-h-[11.5rem] flex-col justify-between gap-6 overflow-hidden rounded-sm p-4 md:p-5",
                "transition-[transform,box-shadow] duration-500",
                EASE,
                "hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.55)]",
                "focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--att-signal)]",
                "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
              )}
              style={{
                backgroundColor: t.bg.hex,
                color: t.meta,
                boxShadow: ring(t.meta),
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "block text-[clamp(2.75rem,5vw,4rem)] font-medium leading-none tracking-tight",
                    "transition-transform duration-500",
                    EASE,
                    "origin-left group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                  )}
                  style={{ color: t.fg.hex }}
                  aria-hidden="true"
                >
                  Aa
                </span>
                <span
                  className={cn(
                    "att-mono shrink-0 rounded-full px-2.5 py-1 text-[0.62rem]! uppercase tracking-[0.08em]",
                    avoid && "border border-dashed",
                  )}
                  style={{
                    boxShadow: avoid
                      ? undefined
                      : `inset 0 0 0 1px color-mix(in srgb, ${t.meta} 35%, transparent)`,
                    borderColor: avoid
                      ? `color-mix(in srgb, ${t.meta} 55%, transparent)`
                      : undefined,
                  }}
                >
                  {t.grade}
                </span>
              </div>

              <div>
                <p className="font-medium leading-tight">
                  {t.fg.name} on {t.bg.name}
                </p>
                <p className="att-mono mt-1 text-[0.68rem]! uppercase opacity-70">
                  {t.fg.hex.toUpperCase()} / {t.bg.hex.toUpperCase()}
                </p>
                <p className="att-mono mt-2 text-[0.7rem]! uppercase tracking-[0.06em]">
                  {t.ratio.toFixed(1)}:1
                  <span className="opacity-70">
                    {" "}
                    · Body {t.ratio >= 4.5 ? "✓" : "✕"} · Large{" "}
                    {t.ratio >= 3 ? "✓" : "✕"}
                  </span>
                </p>
                {t.note && (
                  <p className="mt-2 text-[0.8rem] leading-snug opacity-80">
                    {t.note}
                  </p>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The whole colour section, drawn from data: palette, usage and contrast
 * pairings. Usage and pairings refer to swatches by name, so the hex lives in
 * one place. Click a palette tile to copy its hex.
 */
export function AttColourBento({
  swatches,
  usage,
  pairings,
  className,
}: {
  swatches: ColourSwatch[];
  usage?: ColourUsage[];
  pairings?: ColourPairing[];
  className?: string;
}) {
  const lookup = useMemo<Lookup>(
    () => new Map(swatches.map((s) => [s.name.toLowerCase(), s])),
    [swatches],
  );

  if (swatches.length === 0) return null;

  let n = 1;
  return (
    <div className={cn("flex flex-col gap-10 lg:gap-(--att-sp-lg)", className)}>
      <figure>
        <Palette swatches={swatches} />
        <Caption text="Palette" n={n++} />
      </figure>

      {usage && usage.length > 0 && (
        <figure>
          <Usage items={usage} lookup={lookup} />
          <Caption text="Usage" n={n++} />
        </figure>
      )}

      {pairings && pairings.length > 0 && (
        <figure>
          <Pairings items={pairings} lookup={lookup} />
          <Caption text="Contrast pairings" n={n++} />
        </figure>
      )}
    </div>
  );
}
