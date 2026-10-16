"use client";

import { useId, useRef, useState } from "react";

/**
 * "How we think" as an interactive graphic.
 *
 * Four principles sit on one connected track. Hover, focus or tap a node and
 * the track fills up to it while the stage on the right redraws a small
 * diagram for that principle. No dependencies: SVG + CSS transitions only,
 * and every transition is switched off for reduced motion.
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

/** One small diagram per principle, drawn in a 240 x 240 box. */
function Diagram({ index }: { index: number }) {
  const line = "stroke-current";
  const sig = "fill-(--att-signal)";
  switch (index) {
    case 0: // many lines resolve to one
      return (
        <g className={line} strokeWidth="1" fill="none">
          {[40, 80, 120, 160, 200].map((y, i) => (
            <path
              key={y}
              d={`M20 ${y} C 100 ${y}, 120 120, 200 120`}
              style={{ transitionDelay: `${i * 60}ms` }}
              className="att-think-draw"
              opacity={i === 2 ? 1 : 0.35}
            />
          ))}
          <rect x="198" y="114" width="12" height="12" className={sig} stroke="none" />
        </g>
      );
    case 1: // one square, deliberately placed
      return (
        <g className={line} strokeWidth="1" fill="none">
          <rect x="30" y="30" width="180" height="180" opacity="0.35" />
          <line x1="120" y1="30" x2="120" y2="210" opacity="0.2" />
          <line x1="30" y1="120" x2="210" y2="120" opacity="0.2" />
          <rect x="108" y="108" width="24" height="24" className={sig} stroke="none" />
          <circle cx="120" cy="120" r="64" className="att-think-draw" />
        </g>
      );
    case 2: // connected nodes
      return (
        <g className={line} strokeWidth="1" fill="none">
          <path
            d="M50 60 L120 60 L190 60 M50 60 L50 180 M120 60 L120 180 M190 60 L190 180 M50 180 L120 180 L190 180"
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
              className={i === 1 ? sig : "fill-current"}
            />
          ))}
        </g>
      );
    default: // steps that land
      return (
        <g className={line} strokeWidth="1" fill="none">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={34 + i * 44}
              y={180 - (i + 1) * 36}
              width="36"
              height={(i + 1) * 36}
              opacity={0.18 + i * 0.12}
              className="fill-current"
              stroke="none"
              style={{ transitionDelay: `${i * 70}ms` }}
            />
          ))}
          <rect x="166" y="36" width="36" height="12" className={sig} stroke="none" />
        </g>
      );
  }
}

export function AttThinkGraphic() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = PRINCIPLES.length;
  const p = PRINCIPLES[active];

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      refs.current[next]?.focus();
    }
  };

  return (
    <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
      {/* Track + nodes */}
      <div className="md:col-span-2">
        <div role="tablist" aria-label="How we think" className="relative">
          {/* vertical track */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[0.45rem] w-px bg-(--att-black)/15"
          />
          <span
            aria-hidden="true"
            className="att-think-fill absolute top-6 left-[0.45rem] w-px bg-(--att-signal)"
            style={{ height: `calc((100% - 3rem) * ${active / (n - 1)})` }}
          />
          {PRINCIPLES.map((item, i) => {
            const on = i === active;
            const reached = i <= active;
            return (
              <button
                key={item.word}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={`${uid}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group relative flex w-full cursor-pointer items-baseline gap-(--att-sp-md) py-(--att-sp-sm) text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--att-signal)"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-3 size-[0.9rem] shrink-0 border transition-colors duration-300 ${
                    on
                      ? "border-(--att-signal) bg-(--att-signal)"
                      : reached
                        ? "border-(--att-signal) bg-(--att-paper)"
                        : "border-(--att-black)/30 bg-(--att-paper)"
                  }`}
                />
                <span className="min-w-0">
                  <span className="att-index block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`att-mega att-mega-sm block transition-[color,transform] duration-500 ease-(--att-ease) ${
                      on
                        ? "translate-x-1 text-(--att-signal)"
                        : "text-(--att-black)/40 group-hover:text-(--att-black)/70"
                    }`}
                  >
                    {item.word}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage */}
      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${active}`}
        className="md:col-span-2 md:pl-2"
      >
        <div className="relative aspect-square max-h-[26rem] w-full overflow-hidden border border-(--att-black)/15">
          {/* faint grid, echoes the hero glow */}
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <svg
            key={active}
            viewBox="0 0 240 240"
            aria-hidden="true"
            className="att-think-stage absolute inset-0 size-full p-8 text-(--att-black)"
          >
            <Diagram index={active} />
          </svg>
          <span className="att-label absolute top-4 left-4 opacity-60">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
        </div>
        <p
          key={`t-${active}`}
          className="att-think-copy att-heading mt-(--att-sp-md) text-[clamp(1.3rem,2.2vw,1.9rem)]! leading-[1.1]!"
        >
          {p.lead}
        </p>
        <p
          key={`b-${active}`}
          className="att-think-copy att-body mt-(--att-sp-xs) max-w-[26rem] text-(--att-black)/70"
        >
          {p.text}
        </p>
      </div>
    </div>
  );
}
