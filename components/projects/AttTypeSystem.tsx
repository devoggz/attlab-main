"use client";

import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { Typeface, TypeStyle } from "@/types/project";

const EASE = "ease-[var(--att-ease-out-quint)]";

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

/* ── 01 Typeface: one compact card each ──────────────────────────────────
   A big live "Aa" and the weights. Pick a weight and the Aa follows.       */

function Specimen({ face }: { face: Typeface }) {
  const start = Math.max(
    0,
    face.weights.findIndex((w) => w.value === 500),
  );
  const [index, setIndex] = useState(start);
  const weight = face.weights[index]?.value ?? 400;

  return (
    <div className="flex h-full items-center gap-5 rounded-xs bg-[var(--att-paper-dim)] p-5 text-[var(--att-black)] md:gap-7 md:p-6">
      <p
        aria-hidden="true"
        className="w-[1.25em] shrink-0 select-none leading-[0.85] tracking-tight transition-[font-weight] duration-500"
        style={{
          fontFamily: face.stack,
          fontWeight: weight,
          fontSize: "clamp(4.5rem, 9vw, 7rem)",
        }}
      >
        Aa
      </p>

      <div className="min-w-0 flex-1">
        <p className="text-[1.05rem] font-medium leading-tight">{face.name}</p>
        <p className="att-mono mt-1 text-[0.68rem]! uppercase tracking-[0.08em] opacity-65">
          {face.role}
        </p>

        {face.weights.length > 1 && (
          <div
            role="group"
            aria-label={`${face.name} weight`}
            className="mt-4 flex flex-wrap gap-1.5"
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
    </div>
  );
}

/* ── 02 Scale: one stage, six styles ─────────────────────────────────────
   Instead of a tall stack of rows, pick a style and it appears once, at its
   real size, in its real font. Same fixed height whichever you choose.     */

function Scale({ styles, faces }: { styles: TypeStyle[]; faces: Typeface[] }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const lookup = useMemo(
    () => new Map(faces.map((f) => [f.name.toLowerCase(), f])),
    [faces],
  );

  const style = styles[index] ?? styles[0];
  const face = lookup.get(style.typeface.toLowerCase()) ?? faces[0];
  const stack = face?.stack ?? "inherit";
  const tracking = style.tracking ?? 0;

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const n = styles.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setIndex(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] md:gap-3">
      <div
        role="tablist"
        aria-label="Type scale"
        className="flex flex-wrap gap-1.5 md:flex-col md:flex-nowrap md:gap-0 md:border-t md:border-[var(--att-line)]"
      >
        {styles.map((s, i) => {
          const on = i === index;
          return (
            <button
              key={s.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`type-tab-${i}`}
              aria-selected={on}
              aria-controls="type-stage"
              tabIndex={on ? 0 : -1}
              onClick={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "group flex items-center gap-2 rounded-full border px-3 py-1.5 text-left",
                "md:w-full md:justify-between md:rounded-none md:border-0 md:border-b md:border-[var(--att-line)] md:px-0 md:py-3.5",
                "transition-colors duration-300 outline-offset-2 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
                on
                  ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)] md:bg-transparent md:text-[var(--att-black)]"
                  : "border-[var(--att-line)] text-[var(--att-black)]/55 hover:text-[var(--att-black)]",
              )}
            >
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden size-1.5 bg-[var(--att-signal)] transition-transform duration-500 md:block",
                    EASE,
                    on ? "scale-100" : "scale-0",
                  )}
                />
                <span className="text-[0.95rem] font-medium">{s.label}</span>
              </span>
              <span className="att-mono hidden text-[0.7rem]! opacity-70 md:block">
                {s.size}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="type-stage"
        role="tabpanel"
        aria-labelledby={`type-tab-${index}`}
        className="flex min-h-[15rem] flex-col justify-between gap-8 rounded-xs bg-[var(--att-paper-dim)] p-5 text-[var(--att-black)] md:min-h-[17rem] md:p-7"
      >
        <p
          key={style.label}
          className="att-type-in my-auto min-w-0 break-words"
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
        </p>

        <div className="att-mono text-[0.68rem]! uppercase leading-relaxed tracking-[0.06em] opacity-70">
          <p>
            {face?.name} · {style.size}px / {style.lineHeight} ·{" "}
            {WEIGHT_NAME[style.weight] ?? style.weight}
            {tracking ? ` · ${tracking > 0 ? "+" : ""}${tracking}em` : ""}
          </p>
          {style.usage && <p className="opacity-80">{style.usage}</p>}
        </div>
      </div>
    </div>
  );
}

/**
 * The whole typography section, drawn from data: a card per typeface and one
 * live stage for the type scale. Edit the data in projects-data.ts and the
 * page follows.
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
              <Specimen face={face} />
            </li>
          ))}
        </ul>
        <Caption text="Typeface" n={n++} />
      </figure>

      {styles && styles.length > 0 && (
        <figure>
          <Scale styles={styles} faces={typefaces} />
          <Caption text="Hierarchy" n={n++} />
        </figure>
      )}
    </div>
  );
}
