"use client";

import { useMemo, useState } from "react";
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
}: {
  swatch: ColourSwatch;
  index: number;
  total: number;
}) {
  const hex = swatch.hex.toUpperCase();
  const { fg } = readable(hex);
  const [r, g, b] = toRgb(hex);
  const hero = index === 0;

  return (
    <li className={cn("min-h-0", slot(index, total))}>
      <div
        className="relative flex size-full flex-col justify-between gap-3 overflow-hidden rounded-sm p-4 md:p-5"
        style={{ backgroundColor: hex, color: fg, boxShadow: ring(fg) }}
      >
        <div className="min-w-0">
          <p
            className={cn(
              "font-medium leading-tight tracking-tight",
              hero ? "text-[clamp(1.25rem,2vw,1.75rem)]" : "text-[1rem]",
            )}
          >
            {swatch.name}
          </p>
          {swatch.role && (
            <p className="att-mono mt-1 text-[0.68rem]! uppercase tracking-[0.08em] opacity-70">
              {swatch.role}
            </p>
          )}
          {swatch.usage && (
            <p
              className={cn(
                "mt-2 max-w-[24rem] leading-snug opacity-90",
                hero ? "text-[0.95rem]" : "text-[0.82rem]",
              )}
            >
              {swatch.usage}
            </p>
          )}
        </div>

        <p
          className={cn(
            "att-mono uppercase",
            hero ? "text-[0.85rem]!" : "text-[0.72rem]!",
          )}
        >
          {hex}
          <span className="opacity-60">
            {" "}
            · RGB {r} {g} {b}
          </span>
        </p>
      </div>
    </li>
  );
}

function Palette({ swatches }: { swatches: ColourSwatch[] }) {
  return (
    <ul
      data-fx="stagger"
      className="grid auto-rows-[11rem] grid-cols-2 gap-2.5 md:auto-rows-[11rem] md:grid-cols-12 md:gap-3"
    >
      {swatches.map((swatch, i) => (
        <Tile
          key={swatch.name}
          swatch={swatch}
          index={i}
          total={swatches.length}
        />
      ))}
    </ul>
  );
}

/* ── 02 Usage: proportion bar ────────────────────────────────────────────
   Segments are sized by `share` and labelled in place. Hover or focus a
   segment and it grows while the rest recede. What each colour does lives
   on its palette tile, so there is no legend.                             */

type Lookup = Map<string, ColourSwatch>;

function Usage({ items, lookup }: { items: ColourUsage[]; lookup: Lookup }) {
  const [active, setActive] = useState<string | null>(null);

  const rows = items.flatMap((u) => {
    const s = lookup.get(u.swatch.toLowerCase());
    return s ? [{ name: s.name, hex: s.hex.toUpperCase(), share: u.share }] : [];
  });
  if (rows.length === 0) return null;

  const total = rows.reduce((n, r) => n + r.share, 0) || 1;
  const pct = (n: number) => Math.round((n / total) * 100);

  return (
    <ul
      aria-label="Colour proportions"
      className="flex h-20 gap-0.5 overflow-hidden rounded-sm md:h-24"
    >
      {rows.map((r) => {
        const { fg } = readable(r.hex);
        const on = active === r.name;
        const dim = active !== null && !on;
        const p = pct(r.share);
        return (
          <li
            key={r.name}
            tabIndex={0}
            title={`${r.name} · ${p}%`}
            aria-label={`${r.name}, ${p} percent`}
            onMouseEnter={() => setActive(r.name)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(r.name)}
            onBlur={() => setActive(null)}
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
            {p >= 6 && (
              <span className="absolute inset-x-2.5 bottom-2 flex min-w-0 items-baseline justify-between gap-2 text-[0.7rem]">
                {p >= 10 && (
                  <span className="hidden min-w-0 truncate sm:block">
                    {r.name}
                  </span>
                )}
                <span className="att-mono shrink-0 text-[0.7rem]!">{p}%</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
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
