"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { Typeface, TypeStyle } from "@/types/project";

const EASE = "ease-[var(--att-ease-out-quint)]";

const GLYPHS = [
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "abcdefghijklmnopqrstuvwxyz",
  "0123456789 & @ # % ! ?",
];

const WEIGHT_NAME: Record<number, string> = {
  100: "Thin",
  200: "Extralight",
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "Semibold",
  700: "Bold",
  800: "Extrabold",
  900: "Black",
};

/** Big sizes shrink with the viewport; small ones stay put. */
function fluid(size: number) {
  if (size < 28) return `${size}px`;
  return `clamp(${Math.round(size * 0.6)}px, ${(size / 12.8).toFixed(2)}vw, ${size}px)`;
}

function Caption({ text, n }: { text: string; n: number }) {
  return (
    <figcaption className="mt-3 flex items-start justify-between gap-4">
      <p className="min-w-0 text-[0.9rem] leading-snug">{text}</p>
      <p className="att-index shrink-0">{String(n).padStart(2, "0")}</p>
    </figcaption>
  );
}

/* Load each font from its host once. If it is blocked or offline, the stack's
   fallbacks keep the page readable. For production, self-host the files in
   /public/fonts and add @font-face to globals.css instead. */
function FontLinks({ faces }: { faces: Typeface[] }) {
  const urls = Array.from(
    new Set(faces.map((f) => f.stylesheet).filter((u): u is string => !!u)),
  );
  return (
    <>
      {urls.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="att-type" />
      ))}
    </>
  );
}

/* ── 01 Typeface ──────────────────────────────────────────────────────── */

function Specimen({ face, wide }: { face: Typeface; wide: boolean }) {
  const start = Math.max(
    0,
    face.weights.findIndex((w) => w.value === 500),
  );
  const [index, setIndex] = useState(start);
  const weight = face.weights[index]?.value ?? 400;

  return (
    <div className="flex h-full flex-col gap-6 rounded-xs bg-[var(--att-paper-dim)] p-5 text-[var(--att-black)] md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <p className="text-[1.05rem] font-medium leading-tight">{face.name}</p>
          <p className="att-mono mt-1 text-[0.68rem]! uppercase tracking-[0.08em] opacity-65">
            {face.role}
          </p>
        </div>

        {face.weights.length > 1 && (
          <div
            role="group"
            aria-label={`${face.name} weight`}
            className="flex flex-wrap gap-1.5"
          >
            {face.weights.map((w, i) => (
              <button
                key={w.value}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "att-mono rounded-full border px-2.5 py-1 text-[0.62rem]! uppercase tracking-[0.08em]",
                  "transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--att-signal)]",
                  i === index
                    ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
                    : "border-[var(--att-line)] opacity-75 hover:opacity-100",
                )}
              >
                {w.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col gap-6",
          wide && "md:grid md:grid-cols-[auto_minmax(0,1fr)] md:items-end md:gap-12",
        )}
      >
        <p
          aria-hidden="true"
          className="select-none leading-[0.85] tracking-tight transition-[font-weight] duration-500"
          style={{
            fontFamily: face.stack,
            fontWeight: weight,
            fontSize: "clamp(6rem, 15vw, 11rem)",
          }}
        >
          Aa
        </p>

        <div>
          <div
            style={{ fontFamily: face.stack, fontWeight: weight }}
            className="space-y-1.5 text-[clamp(1.05rem,1.7vw,1.5rem)] leading-snug break-words"
          >
            {GLYPHS.map((row) => (
              <p key={row}>{row}</p>
            ))}
          </div>
          {face.note && (
            <p className="mt-4 max-w-[34rem] text-[0.85rem] leading-snug opacity-70">
              {face.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 02 Hierarchy ─────────────────────────────────────────────────────── */

function Hierarchy({
  styles,
  faces,
}: {
  styles: TypeStyle[];
  faces: Typeface[];
}) {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const lookup = useMemo(
    () => new Map(faces.map((f) => [f.name.toLowerCase(), f])),
    [faces],
  );

  const onCopy = async (label: string, css: string) => {
    try {
      await navigator.clipboard.writeText(css);
    } catch {
      /* clipboard blocked: the spec is on the row anyway */
    }
    setCopied(label);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  };

  return (
    <>
      <ol className="border-y border-[var(--att-line)]">
        {styles.map((style) => {
          const face = lookup.get(style.typeface.toLowerCase()) ?? faces[0];
          const stack = face?.stack ?? "inherit";
          const tracking = style.tracking ?? 0;
          const css = [
            `font-family: ${stack};`,
            `font-size: ${style.size}px;`,
            `font-weight: ${style.weight};`,
            `line-height: ${style.lineHeight};`,
            tracking ? `letter-spacing: ${tracking}em;` : null,
            style.uppercase ? "text-transform: uppercase;" : null,
          ]
            .filter(Boolean)
            .join("\n");
          const on = copied === style.label;

          return (
            <li
              key={style.label}
              className="border-b border-[var(--att-line)] last:border-b-0"
            >
              <button
                type="button"
                onClick={() => onCopy(style.label, css)}
                aria-label={`Copy CSS for ${style.label}`}
                className={cn(
                  "group relative grid w-full gap-3 py-5 pl-4 pr-2 text-left md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10 md:py-7",
                  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-[var(--att-signal)] transition-transform duration-500",
                    EASE,
                    "group-hover:scale-y-100 group-focus-visible:scale-y-100",
                    "motion-reduce:transition-none",
                  )}
                />

                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="att-label">{style.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "att-mono rounded-full bg-[var(--att-line)] px-2 py-0.5 text-[0.58rem]! uppercase tracking-[0.1em] text-[var(--att-black)]",
                        "transition-opacity duration-300",
                        on
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
                      )}
                    >
                      {on ? "Copied ✓" : "Copy CSS"}
                    </span>
                  </span>
                  <span className="att-mono mt-1.5 block text-[0.7rem]! uppercase leading-snug tracking-[0.04em] text-[var(--att-black)]/75">
                    {style.size}px / {style.lineHeight} ·{" "}
                    {WEIGHT_NAME[style.weight] ?? style.weight}
                    {tracking ? ` · ${tracking > 0 ? "+" : ""}${tracking}em` : ""}
                  </span>
                  <span className="att-mono mt-0.5 block text-[0.7rem]! uppercase tracking-[0.04em] text-[var(--att-black)]/55">
                    {face?.name}
                  </span>
                  {style.usage && (
                    <span className="mt-2 block text-[0.8rem] leading-snug text-[var(--att-black)]/65">
                      {style.usage}
                    </span>
                  )}
                </span>

                <span
                  className="block min-w-0 break-words text-[var(--att-black)]"
                  style={{
                    fontFamily: stack,
                    fontSize: fluid(style.size),
                    fontWeight: style.weight,
                    lineHeight: style.lineHeight,
                    letterSpacing: tracking ? `${tracking}em` : undefined,
                    textTransform: style.uppercase ? "uppercase" : undefined,
                  }}
                >
                  {style.sample ?? style.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="sr-only" role="status" aria-live="polite">
        {copied ? `CSS for ${copied} copied to clipboard` : ""}
      </p>
    </>
  );
}

/**
 * The whole typography section, drawn from data: a specimen per typeface and
 * the live type scale. Edit the data in projects-data.ts and the page follows.
 */
export function AttTypeSystem({
  typefaces,
  styles,
  className,
}: {
  typefaces: Typeface[];
  styles?: TypeStyle[];
  className?: string;
}) {
  if (typefaces.length === 0) return null;
  let n = 1;

  return (
    <div className={cn("flex flex-col gap-10 lg:gap-(--att-sp-lg)", className)}>
      <FontLinks faces={typefaces} />

      <figure>
        <ul
          data-fx="stagger"
          className={cn(
            "grid gap-2.5 md:gap-3",
            typefaces.length > 1 && "md:grid-cols-2",
          )}
        >
          {typefaces.map((face) => (
            <li key={face.name} className="min-w-0">
              <Specimen face={face} wide={typefaces.length === 1} />
            </li>
          ))}
        </ul>
        <Caption text="Typeface" n={n++} />
      </figure>

      {styles && styles.length > 0 && (
        <figure>
          <Hierarchy styles={styles} faces={typefaces} />
          <Caption text="Hierarchy" n={n++} />
        </figure>
      )}
    </div>
  );
}
