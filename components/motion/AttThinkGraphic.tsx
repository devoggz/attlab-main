"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

/**
 * "How we think" — a pinned, scroll-driven sequence.
 *
 * The section pins under the header and the four principles advance as the
 * reader scrolls, the way Apple's product pages do:
 *
 *   · the track fills continuously with scroll position
 *   · each word eases from grey to signal as it takes over (--k, 0 → 1)
 *   · each principle's diagram draws itself in as it arrives and the previous
 *     one fades back; the copy cross-fades in the same place (no layout shift)
 *   · click / arrow keys / the mobile tabs scroll to a principle — scroll
 *     position is the single source of truth, so nothing fights the reader
 *
 * No dependencies. Scroll is read in one passive listener + rAF; the frame
 * only writes CSS variables (transform / opacity / colour), and React state
 * changes only when the active principle changes. Styles: `.att-think-*` in
 * globals.css, all transitions disabled for reduced motion.
 */

type Principle = { lead: string; text: string; word: string };

const PRINCIPLES: Principle[] = [
  {
    word: "Clarity",
    lead: "Clarity over clutter.",
    text: "Make the message impossible to miss.",
  },
  {
    word: "Purpose",
    lead: "Purpose over decoration.",
    text: "Every creative decision should earn its place.",
  },
  {
    word: "Systems",
    lead: "Systems over one-offs.",
    text: "Build communication that works today and stays useful tomorrow.",
  },
  {
    word: "Execution",
    lead: "Execution matters.",
    text: "A good idea is only as good as its delivery.",
  },
];

const N = PRINCIPLES.length;
const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Delay (ms) applied only while a layer is arriving — see `.att-think-*`. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** One diagram per principle, drawn in a 240 x 240 box. */
function Diagram({ index }: { index: number }) {
  const sig = "fill-(--att-signal)";
  switch (index) {
    case 0: // many lines resolve to one
      return (
        <g className="stroke-current" strokeWidth="1" fill="none">
          {[40, 80, 120, 160, 200].map((y, i) => (
            <path
              key={y}
              d={`M20 ${y} C 100 ${y}, 120 120, 200 120`}
              pathLength={1}
              style={d(i * 90)}
              className="att-think-draw"
              opacity={i === 2 ? 1 : 0.35}
            />
          ))}
          <rect
            x="198"
            y="114"
            width="12"
            height="12"
            className={`att-think-pop ${sig}`}
            style={d(620)}
            stroke="none"
          />
        </g>
      );
    case 1: // one square, deliberately placed
      return (
        <g className="stroke-current" strokeWidth="1" fill="none">
          <rect
            x="30"
            y="30"
            width="180"
            height="180"
            pathLength={1}
            className="att-think-draw"
            opacity="0.35"
          />
          <line
            x1="120"
            y1="30"
            x2="120"
            y2="210"
            pathLength={1}
            className="att-think-draw"
            style={d(220)}
            opacity="0.2"
          />
          <line
            x1="30"
            y1="120"
            x2="210"
            y2="120"
            pathLength={1}
            className="att-think-draw"
            style={d(300)}
            opacity="0.2"
          />
          <circle
            cx="120"
            cy="120"
            r="64"
            pathLength={1}
            className="att-think-draw"
            style={d(380)}
          />
          <rect
            x="108"
            y="108"
            width="24"
            height="24"
            className={`att-think-pop ${sig}`}
            style={d(820)}
            stroke="none"
          />
        </g>
      );
    case 2: // connected nodes
      return (
        <g className="stroke-current" strokeWidth="1" fill="none">
          <path
            d="M50 60 L120 60 L190 60 M50 60 L50 180 M120 60 L120 180 M190 60 L190 180 M50 180 L120 180 L190 180"
            pathLength={1}
            className="att-think-draw"
            opacity="0.5"
          />
          {[
            [50, 60],
            [120, 60],
            [190, 60],
            [50, 180],
            [120, 180],
            [190, 180],
          ].map(([x, y], i) => (
            <rect
              key={`${x}-${y}`}
              x={x - 6}
              y={y - 6}
              width="12"
              height="12"
              stroke="none"
              style={d(300 + i * 90)}
              className={`att-think-pop ${i === 1 ? sig : "fill-current"}`}
            />
          ))}
        </g>
      );
    default: // steps that land
      return (
        <g className="stroke-current" strokeWidth="1" fill="none">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={34 + i * 44}
              y={180 - (i + 1) * 36}
              width="36"
              height={(i + 1) * 36}
              opacity={0.18 + i * 0.12}
              className="att-think-bar fill-current"
              stroke="none"
              style={d(i * 120)}
            />
          ))}
          <rect
            x="166"
            y="36"
            width="36"
            height="12"
            className={`att-think-pop ${sig}`}
            style={d(620)}
            stroke="none"
          />
        </g>
      );
  }
}

export function AttThinkGraphic() {
  const uid = useId();
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const track = useRef<HTMLDivElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const frame = useRef<number | null>(null);

  const headerH = () => (window.innerWidth >= 768 ? 64 : 56);

  /** Scrolled distance through the pinned range, in px. */
  const range = useCallback(() => {
    const el = track.current;
    const p = pane.current;
    if (!el || !p) return 0;
    return Math.max(1, el.offsetHeight - p.offsetHeight);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    const update = () => {
      frame.current = null;
      const r = el.getBoundingClientRect();
      const t = clamp((headerH() - r.top) / range());
      const pos = t * N; // 0 … N; principle i owns [i, i+1)
      const next = Math.min(N - 1, Math.floor(pos));

      // Fill reaches principle i's node at the middle of its segment.
      const fill = clamp((pos - 0.5) / (N - 1));
      el.style.setProperty("--t", t.toFixed(4));
      el.style.setProperty("--fill", fill.toFixed(4));
      words.current.forEach((w, i) => {
        if (w) w.style.setProperty("--k", clamp(1 - Math.abs(pos - 0.5 - i)).toFixed(3));
      });

      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };
    const onScroll = () => {
      if (frame.current === null) frame.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [range]);

  /** Scroll so principle `i` is centred in its segment. */
  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const y = top - headerH() + ((i + 0.5) / N) * range();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown =
    (list: React.RefObject<(HTMLButtonElement | null)[]>) =>
    (e: React.KeyboardEvent, i: number) => {
      let next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % N;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + N) % N;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = N - 1;
      if (next >= 0) {
        e.preventDefault();
        goTo(next);
        list.current[next]?.focus({ preventScroll: true });
      }
    };

  const panelId = `${uid}-panel`;

  return (
    <div
      ref={track}
      className="att-think-track"
      style={{ "--steps": N - 1 } as React.CSSProperties}
    >
      <div ref={pane} className="att-think-pane">
        <p className="att-label mb-(--att-sp-md) opacity-60">How we think</p>

        <div className="grid items-center gap-(--att-sp-md) md:grid-cols-4 md:gap-(--att-sp-lg)">
          {/* Desktop: vertical track + words */}
          <div className="hidden md:col-span-2 md:block">
            <div
              role="tablist"
              aria-label="How we think"
              aria-orientation="vertical"
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-6 bottom-6 left-[0.45rem] w-px bg-(--att-black)/15"
              />
              <span
                aria-hidden="true"
                className="att-think-fill absolute top-6 bottom-6 left-[0.45rem] w-px bg-(--att-signal)"
              />
              {PRINCIPLES.map((item, i) => {
                const on = i === active;
                const reached = i <= active;
                return (
                  <button
                    key={item.word}
                    ref={(el) => {
                      words.current[i] = el;
                      tabs.current[i] = el;
                    }}
                    id={`${uid}-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    aria-controls={panelId}
                    tabIndex={on ? 0 : -1}
                    onClick={() => goTo(i)}
                    onKeyDown={(e) => onKeyDown(tabs)(e, i)}
                    className="group relative flex w-full cursor-pointer items-baseline gap-(--att-sp-md) py-[clamp(0.35rem,1.6svh,1rem)] text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--att-signal)"
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-3 size-[0.9rem] shrink-0 border transition-[background-color,border-color,transform] duration-500 ease-(--att-ease-out-quint) ${
                        on
                          ? "scale-110 border-(--att-signal) bg-(--att-signal)"
                          : reached
                            ? "border-(--att-signal) bg-(--att-paper)"
                            : "border-(--att-black)/30 bg-(--att-paper)"
                      }`}
                    />
                    <span className="min-w-0">
                      <span className="att-index block">{pad(i + 1)}</span>
                      <span className="att-think-word att-mega block text-[clamp(1.6rem,min(0.9rem+2.2vw,7.5svh),3.33rem)]!">
                        {item.word}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage + copy */}
          <div
            id={panelId}
            role="tabpanel"
            aria-label={PRINCIPLES[active].word}
            className="md:col-span-2 md:pl-2"
          >
            <div className="relative h-[min(34svh,22rem)] w-full overflow-hidden border border-(--att-black)/15 md:h-[min(26rem,48svh)]">
              {/* faint grid — drifts slowly against the scroll */}
              <span
                aria-hidden="true"
                className="att-think-grid absolute -inset-12 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <svg
                viewBox="0 0 240 240"
                aria-hidden="true"
                className="absolute inset-0 size-full p-6 text-(--att-black) md:p-8"
              >
                {PRINCIPLES.map((item, i) => (
                  <g
                    key={item.word}
                    className="att-think-layer"
                    data-on={i === active}
                  >
                    <Diagram index={i} />
                  </g>
                ))}
              </svg>
              <span className="att-label absolute top-4 left-4 opacity-60">
                {pad(active + 1)} / {pad(N)}
              </span>
              <span
                aria-hidden="true"
                className="att-think-progress absolute right-0 bottom-0 left-0 h-px bg-(--att-signal)"
              />
            </div>

            {/* Mobile: segmented tabs */}
            <div
              role="tablist"
              aria-label="How we think"
              className="mt-(--att-sp-sm) grid grid-cols-4 gap-1.5 md:hidden"
            >
              {PRINCIPLES.map((item, i) => {
                const on = i === active;
                return (
                  <button
                    key={item.word}
                    ref={(el) => {
                      mobileTabs.current[i] = el;
                    }}
                    id={`${uid}-mtab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    aria-controls={panelId}
                    tabIndex={on ? 0 : -1}
                    onClick={() => goTo(i)}
                    onKeyDown={(e) => onKeyDown(mobileTabs)(e, i)}
                    className="group flex flex-col gap-1.5 text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--att-signal)"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-0.5 w-full transition-colors duration-500 ${
                        i <= active ? "bg-(--att-signal)" : "bg-(--att-black)/15"
                      }`}
                    />
                    <span
                      className={`att-label transition-colors duration-500 ${
                        on ? "text-(--att-signal)!" : "text-(--att-black)/50!"
                      }`}
                    >
                      {item.word}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Copy — all four share one cell and cross-fade; no layout shift */}
            <div className="mt-(--att-sp-md) grid">
              {PRINCIPLES.map((item, i) => (
                <div
                  key={item.word}
                  className="att-think-copy col-start-1 row-start-1"
                  data-on={i === active}
                  aria-hidden={i !== active}
                >
                  <p className="att-heading text-[clamp(1.3rem,2.2vw,1.9rem)]! leading-[1.1]!">
                    {item.lead}
                  </p>
                  <p className="att-body mt-(--att-sp-xs) max-w-[26rem] text-(--att-black)/70">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
