"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { StrategyBoard } from "@/types/project";
import {
  BRAND,
  Count,
  DARK_PANEL,
  Datum,
  Disc,
  EXPO,
  ICONS,
  KENYA_PATH,
  LABEL,
  MAP,
  MONO,
  PLACES,
  draw,
  enter,
  pad,
  useReveal,
} from "@/components/projects/AttBoardKit";

type Of<K extends StrategyBoard["kind"]> = Extract<StrategyBoard, { kind: K }>;

/* ── 01 From assumption to evidence ──────────────────────────────────────
   Each old way of knowing is struck through in gold as the new one arrives
   beside it. One dark panel, five rows, plays once.                       */

function Shift({ data }: { data: Of<"shift"> }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const cols =
    "grid grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1fr)] items-center gap-x-3 sm:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] sm:gap-x-5";

  return (
    <div
      ref={ref}
      className="rounded-sm p-[clamp(1.5rem,4vw,3rem)]"
      style={DARK_PANEL}
    >
      <div className={cn(cols, "pb-3")}>
        <p className={LABEL} style={enter(shown, 0, 800, 8)}>
          {data.from}
        </p>
        <span aria-hidden="true" />
        <p
          className={LABEL}
          style={{ ...enter(shown, 150, 800, 8), color: BRAND.sage }}
        >
          {data.to}
        </p>
      </div>

      <ol>
        {data.pairs.map((p, i) => {
          const d = 250 + i * 260;
          return (
            <li
              key={p.from}
              className={cn(
                cols,
                "border-t border-(--att-line) py-4 md:py-6",
              )}
            >
              <span className="relative inline-block justify-self-start">
                <span
                  className="att-heading block text-[clamp(0.95rem,0.85rem+0.7vw,1.4rem)]! leading-tight! font-medium! text-(--att-black)"
                  style={{
                    opacity: shown ? 0.4 : 1,
                    transition: shown
                      ? `opacity 900ms ${EXPO} ${d + 500}ms`
                      : "none",
                  }}
                >
                  {p.from}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-px"
                  style={{
                    backgroundColor: BRAND.gold,
                    ...draw(shown, d + 300, 900),
                  }}
                />
              </span>

              <span
                aria-hidden="true"
                className="relative block h-px bg-(--att-line)"
              >
                <span
                  className="absolute inset-0"
                  style={{
                    backgroundColor: BRAND.sage,
                    ...draw(shown, d + 600, 900),
                  }}
                />
                <span
                  className="absolute top-1/2 right-0 size-1.5 -translate-y-1/2 rounded-full"
                  style={{
                    backgroundColor: BRAND.gold,
                    opacity: shown ? 1 : 0,
                    transition: shown
                      ? `opacity 500ms ease ${d + 1300}ms`
                      : "none",
                  }}
                />
              </span>

              <span
                className="att-heading block text-[clamp(0.95rem,0.85rem+0.7vw,1.4rem)]! leading-tight! font-medium! text-(--att-black)"
                style={enter(shown, d + 700, 1000, 10)}
              >
                {p.to}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── 02 Opportunity: the independent layer ───────────────────────────────
   Three layers; evidence travels up through the middle one. Beside it, the
   brand's first appearance on deep green.                                 */

function Layers({ data }: { data: Of<"layers"> }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.25);

  return (
    <div ref={ref} className="grid gap-3 md:grid-cols-12">
      <div
        className={cn(
          "flex flex-col",
          data.reveal ? "md:col-span-8" : "md:col-span-12",
        )}
      >
        {data.layers.map((layer, i) => (
          <Fragment key={layer.label}>
            {i > 0 && (
              <div
                aria-hidden="true"
                className="flex items-center gap-3 py-2.5 pl-6 md:pl-8"
              >
                <span className="relative block h-9 w-px bg-(--att-line)">
                  <span
                    className="absolute inset-0 origin-bottom"
                    style={{
                      backgroundColor: BRAND.gold,
                      transform: shown ? "scaleY(1)" : "scaleY(0)",
                      transition: shown
                        ? `transform 900ms ${EXPO} ${300 + i * 350}ms`
                        : "none",
                    }}
                  />
                </span>
                {data.flow && (
                  <span
                    className={cn(MONO, "text-(--att-black)/50!")}
                    style={enter(shown, 500 + i * 350, 800, 6)}
                  >
                    {data.flow} ↑
                  </span>
                )}
              </div>
            )}

            <div style={enter(shown, i * 350, 1000)}>
              <div
                className={cn(
                  "rounded-sm p-5 md:p-7",
                  !layer.accent && "att-surface-card",
                )}
                style={layer.accent ? DARK_PANEL : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="att-heading flex items-center gap-3 text-[clamp(1.05rem,0.95rem+0.8vw,1.5rem)]! leading-tight! font-medium! text-(--att-black)">
                    {layer.accent && <Datum size={9} ping />}
                    {layer.label}
                  </p>
                  <p className="att-body text-[0.85rem]! text-(--att-black)/60!">
                    {layer.note}
                  </p>
                </div>

                {layer.chips && layer.chips.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {layer.chips.map((chip, k) => {
                      const Icon = chip.icon ? ICONS[chip.icon] : null;
                      return (
                        <li
                          key={chip.label}
                          className={cn(
                            MONO,
                            "inline-flex items-center gap-2 rounded-full border border-(--att-line) px-3 py-1.5",
                          )}
                          style={enter(shown, 800 + k * 120, 800, 8)}
                        >
                          {Icon && <Icon size={12} strokeWidth={1.8} />}
                          {chip.label}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </Fragment>
        ))}
      </div>

      {data.reveal && (
        <div
          className="relative isolate flex min-h-56 flex-col justify-between gap-10 overflow-hidden rounded-sm p-6 md:col-span-4 md:min-h-0 md:p-7"
          style={{ ...DARK_PANEL, ...enter(shown, 500, 1100) }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 300 380"
            preserveAspectRatio="xMaxYMax slice"
            className="pointer-events-none absolute inset-0 -z-10 size-full"
          >
            {[40, 80, 120, 160, 200].map((r, i) => (
              <circle
                key={r}
                cx={260}
                cy={340}
                r={r}
                fill="none"
                stroke="rgb(244 242 234 / 0.08)"
                strokeWidth={1}
                pathLength={1}
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: shown ? 0 : 1,
                  transition: shown
                    ? `stroke-dashoffset 2400ms ${EXPO} ${700 + i * 160}ms`
                    : "none",
                }}
              />
            ))}
          </svg>

          <div className="flex items-center justify-between">
            <p className={LABEL}>Introducing</p>
            <Datum size={9} ping />
          </div>
          <div>
            <p className="att-heading text-[clamp(2rem,1.2rem+3vw,3.25rem)]! leading-none! font-medium! tracking-[0.14em]! text-(--att-black)">
              {data.reveal.title}
            </p>
            {data.reveal.line && (
              <p className="att-body mt-4 max-w-[16em] text-[0.8rem]! leading-snug! text-(--att-black)/60!">
                {data.reveal.line}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 03 Purpose: the statement, then the map that feeds one report ───────
   A survey grid with a crosshair for the line; below it Kenya, drawn from
   the same outline the Discovery board uses, with a pin for every place we
   observe from. Hover a pin or a row and the other follows.               */

function Statement({ data }: { data: Of<"purpose">["statement"] }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const vlines = Array.from({ length: 17 }, (_, i) => `M${i * 50} 0V300`).join("");
  const hlines = Array.from({ length: 7 }, (_, i) => `M0 ${i * 50}H800`).join("");

  return (
    <div
      ref={ref}
      className="relative isolate overflow-hidden rounded-sm p-[clamp(1.75rem,4.5vw,3.25rem)]"
      style={DARK_PANEL}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 800 300"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 size-full"
      >
        <path
          d={vlines + hlines}
          stroke="rgb(244 242 234 / 0.06)"
          strokeWidth={1}
          fill="none"
          style={{
            opacity: shown ? 1 : 0,
            transition: shown ? `opacity 1800ms ${EXPO}` : "none",
          }}
        />
        <circle
          cx={640}
          cy={150}
          r={34}
          fill="none"
          stroke={BRAND.gold}
          strokeOpacity={0.6}
          strokeWidth={1}
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: shown ? 0 : 1,
            transition: shown ? `stroke-dashoffset 2200ms ${EXPO} 400ms` : "none",
          }}
        />
        <path
          d="M640 96V204M586 150H694"
          stroke="rgb(244 242 234 / 0.28)"
          strokeWidth={1}
          pathLength={1}
          fill="none"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: shown ? 0 : 1,
            transition: shown ? `stroke-dashoffset 1800ms ${EXPO} 700ms` : "none",
          }}
        />
        <circle
          cx={640}
          cy={150}
          r={3.5}
          fill={BRAND.gold}
          style={{
            opacity: shown ? 1 : 0,
            transition: shown ? "opacity 600ms ease 1500ms" : "none",
          }}
        />
      </svg>

      <div className="flex flex-col gap-(--att-sp-lg)">
        <h3
          className="att-heading max-w-[12em] text-[clamp(var(--att-fs-3),1.2rem+3vw,var(--att-fs-5))]! leading-[1.04]! tracking-[-0.035em]! text-balance"
          style={enter(shown, 0, 1100, 18)}
        >
          <span className="text-(--att-black)">{data.lead}</span>
          <br />
          <span style={{ color: BRAND.sage }}>{data.emphasis}</span>
        </h3>
        {data.coordinates && (
          <p
            className={cn(MONO, "text-(--att-black)/55!")}
            style={enter(shown, 700, 900, 6)}
          >
            {data.coordinates}
          </p>
        )}
      </div>
    </div>
  );
}

function Reach({ map }: { map: Of<"purpose">["map"] }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const [hot, setHot] = useState<string | null>(null);
  const found = map.places.filter((p) => PLACES[p]);

  return (
    <div ref={ref} className="grid gap-3 md:grid-cols-12 md:items-stretch">
      <div className="att-surface-card flex flex-col rounded-sm p-5 md:col-span-7 md:p-6">
        <p className={LABEL}>{map.label}</p>
        <div className="mt-3 flex flex-1 items-center justify-center">
          <svg
            viewBox={`0 0 ${MAP.w} ${MAP.h}`}
            role="img"
            aria-label={`Map of Kenya: ${found.join(", ")}`}
            className="h-auto max-h-[26rem] w-full text-(--att-black)"
          >
            <path
              d={KENYA_PATH}
              fill="color-mix(in srgb, currentColor 7%, transparent)"
              style={{
                opacity: shown ? 1 : 0,
                transition: shown ? `opacity 1600ms ${EXPO} 500ms` : "none",
              }}
            />
            <path
              d={KENYA_PATH}
              pathLength={1}
              fill="none"
              stroke="color-mix(in srgb, currentColor 32%, transparent)"
              strokeWidth={1.1}
              strokeLinejoin="round"
              style={{
                strokeDasharray: 1,
                strokeDashoffset: shown ? 0 : 1,
                transition: shown ? `stroke-dashoffset 2600ms ${EXPO}` : "none",
              }}
            />
            {found.map((name, i) => {
              const p = PLACES[name];
              const on = hot === name;
              const delay = 1000 + i * 130;
              const pop = {
                transformBox: "fill-box",
                transformOrigin: "center",
                transform: shown ? "scale(1)" : "scale(0)",
                transition: shown ? `transform 900ms ${EXPO} ${delay}ms` : "none",
              } as const;
              return (
                <g
                  key={name}
                  transform={`translate(${p.x} ${p.y})`}
                  tabIndex={0}
                  onMouseEnter={() => setHot(name)}
                  onMouseLeave={() => setHot(null)}
                  onFocus={() => setHot(name)}
                  onBlur={() => setHot(null)}
                  className="outline-none"
                >
                  {p.leader && (
                    <line
                      x1={0}
                      y1={0}
                      x2={p.dx - 3}
                      y2={p.dy - 4}
                      stroke="currentColor"
                      strokeOpacity={0.3}
                      strokeWidth={0.8}
                      style={{
                        opacity: shown ? 1 : 0,
                        transition: `opacity 700ms ease ${delay}ms`,
                      }}
                    />
                  )}
                  <circle
                    r={on ? 11 : 7.5}
                    fill="none"
                    stroke={BRAND.gold}
                    strokeOpacity={on ? 0.9 : 0.35}
                    strokeWidth={1}
                    style={{
                      ...pop,
                      transition: shown
                        ? `transform 900ms ${EXPO} ${delay}ms, r 500ms ${EXPO}, stroke-opacity 400ms ease`
                        : "none",
                    }}
                  />
                  <circle r={3.4} fill={BRAND.gold} style={pop} />
                  <text
                    x={p.dx}
                    y={p.dy}
                    textAnchor={p.end ? "end" : "start"}
                    fontSize={12.5}
                    fill="currentColor"
                    style={{
                      fontFamily: "var(--att-font-sans)",
                      opacity: shown ? (hot && !on ? 0.45 : 1) : 0,
                      transition: `opacity 500ms ease ${shown && !hot ? delay + 200 : 0}ms`,
                    }}
                  >
                    {name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div
        className="flex flex-col gap-(--att-sp-md) rounded-sm p-5 md:col-span-5 md:p-6"
        style={DARK_PANEL}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className={LABEL}>Reporting</p>
            <p className="att-heading mt-2 text-[clamp(1.05rem,0.95rem+0.8vw,1.5rem)]! leading-tight! font-medium! text-(--att-black)">
              {map.report}
            </p>
          </div>
          <p className="att-heading shrink-0 text-right text-[clamp(var(--att-fs-3),1.2rem+1.6vw,var(--att-fs-5))]! leading-none! font-medium! tracking-[-0.04em]! tabular-nums">
            <Count to={found.length} run={shown} delay={900} duration={1200} />
            <span className="att-label mt-2 block text-[0.58rem]!">points</span>
          </p>
        </div>

        <ul
          className="flex flex-col"
          onMouseLeave={() => setHot(null)}
        >
          {found.map((name, i) => (
            <li key={name} style={enter(shown, 1100 + i * 130, 800, 8)}>
              <div
                tabIndex={0}
                onMouseEnter={() => setHot(name)}
                onFocus={() => setHot(name)}
                onBlur={() => setHot(null)}
                className={cn(
                  "flex items-center gap-3 border-t border-(--att-line) py-2.5 outline-offset-2 transition-opacity duration-500 ease-(--att-ease-out-quint)",
                  "focus-visible:outline-2 focus-visible:outline-(--att-signal) motion-reduce:transition-none",
                  hot && hot !== name && "opacity-45",
                )}
              >
                <span
                  aria-hidden="true"
                  className="grid size-5 shrink-0 place-items-center rounded-full"
                  style={{ backgroundColor: BRAND.gold, color: BRAND.forest }}
                >
                  <Check size={11} strokeWidth={2.4} />
                </span>
                <span className="att-body min-w-0 flex-1 text-[0.85rem]! leading-snug! text-(--att-black)!">
                  {name}
                </span>
                <span className="att-index text-(--att-black)/40">
                  {pad(i + 1)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {map.meta && (
          <p className={cn(MONO, "mt-auto text-(--att-black)/55!")}>
            {map.meta}
          </p>
        )}
      </div>
    </div>
  );
}

function Purpose({ data }: { data: Of<"purpose"> }) {
  return (
    <div className="flex flex-col gap-3">
      <Statement data={data.statement} />
      <Reach map={data.map} />
    </div>
  );
}

/* ── 04 Mission: four steps on one line ───────────────────────────────── */

function Steps({ data }: { data: Of<"steps"> }) {
  const [ref, shown] = useReveal<HTMLOListElement>(0.3);

  return (
    <ol
      ref={ref}
      className="grid gap-x-3 gap-y-6 sm:grid-cols-2 md:grid-cols-4"
    >
      {data.steps.map((s, i) => {
        const last = i === data.steps.length - 1;
        const d = i * 450;
        return (
          <li key={s.title} className="flex flex-col gap-4">
            <div aria-hidden="true" className="flex items-center gap-3">
              <Datum size={9} />
              {!last && (
                <span className="relative block h-px flex-1 bg-(--att-line)">
                  <span
                    className="absolute inset-0"
                    style={{
                      backgroundColor: BRAND.gold,
                      opacity: 0.7,
                      ...draw(shown, d + 300, 1200),
                    }}
                  />
                </span>
              )}
            </div>
            <div className="flex-1" style={enter(shown, d + 150, 1000)}>
              <div className="att-surface-card flex h-full flex-col gap-[clamp(1.5rem,3vw,2.5rem)] rounded-sm p-[clamp(1.25rem,2vw,1.75rem)]">
                <div className="flex items-start justify-between gap-4">
                  <Disc icon={s.icon} size={40} />
                  <span className="att-index block text-(--att-black)/45">
                    {pad(i + 1)}
                  </span>
                </div>
                <div>
                  <p className="att-heading text-(length:--att-fs-1)! leading-snug! font-medium! text-(--att-black)">
                    {s.title}
                  </p>
                  <p
                    className="att-body mt-[0.618em] text-[0.9rem]! text-(--att-black)/60!"
                    style={{ lineHeight: 1.618 }}
                  >
                    {s.text}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ── 05 Positioning: client · GRUTH layer · reality ───────────────────────
   Evidence runs from the ground, through the layer, to the client.        */

/** The line between two nodes: draws from the ground toward the client. */
function BridgeLink({ shown, delay }: { shown: boolean; delay: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative mx-auto block h-9 w-px bg-(--att-line) md:mx-0 md:h-px md:w-auto md:flex-1"
    >
      <span
        className="absolute inset-0 origin-bottom md:origin-right"
        style={{
          backgroundColor: BRAND.sage,
          opacity: 0.8,
          transform: shown ? "scale(1)" : "scale(0)",
          transition: shown ? `transform 1300ms ${EXPO} ${delay}ms` : "none",
        }}
      />
      <span
        className="absolute top-1/2 hidden size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
        style={{
          left: shown ? "0%" : "100%",
          opacity: shown ? 1 : 0,
          backgroundColor: BRAND.gold,
          transition: shown
            ? `left 1300ms ${EXPO} ${delay}ms, opacity 400ms ease ${delay}ms`
            : "none",
        }}
      />
    </span>
  );
}

function BridgeEnd({
  node,
  shown,
  delay,
}: {
  node: { label: string; note?: string };
  shown: boolean;
  delay: number;
}) {
  return (
    <div
      className="rounded-sm border border-(--att-line) p-5 md:w-[24%] md:shrink-0"
      style={enter(shown, delay, 1000)}
    >
      <p className="att-heading text-[clamp(1rem,0.9rem+0.6vw,1.3rem)]! leading-tight! font-medium! text-(--att-black)">
        {node.label}
      </p>
      {node.note && (
        <p className="att-body mt-2 text-[0.8rem]! leading-snug! text-(--att-black)/55!">
          {node.note}
        </p>
      )}
    </div>
  );
}

function Bridge({ data }: { data: Of<"bridge"> }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);

  return (
    <div
      ref={ref}
      className="rounded-sm p-[clamp(1.5rem,4vw,3rem)]"
      style={DARK_PANEL}
    >
      <div className="flex flex-col md:flex-row md:items-center">
        <BridgeEnd node={data.from} shown={shown} delay={0} />
        <BridgeLink shown={shown} delay={1500} />
        <div
          className="rounded-sm border p-5 md:w-[34%] md:shrink-0 md:p-6"
          style={{
            borderColor: BRAND.gold,
            backgroundColor: "rgb(244 242 234 / 0.05)",
            ...enter(shown, 250, 1000),
          }}
        >
          <div className="flex items-center gap-2.5">
            <Datum size={8} ping />
            <p className={cn(MONO, "text-(--att-black)/60!")}>GRUTH</p>
          </div>
          <p className="att-heading mt-3 text-[clamp(1.1rem,0.95rem+0.9vw,1.6rem)]! leading-tight! font-medium! text-(--att-black)">
            {data.layer.label}
          </p>
          {data.layer.note && (
            <p className="att-body mt-2 text-[0.8rem]! leading-snug! text-(--att-black)/55!">
              {data.layer.note}
            </p>
          )}
          <ul className="mt-5 flex flex-col gap-2">
            {data.layer.items.map((item, k) => (
              <li
                key={item}
                className="att-body flex items-center gap-2.5 text-[0.85rem]! text-(--att-black)/80!"
                style={enter(shown, 900 + k * 130, 800, 8)}
              >
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-(--att-signal)"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <BridgeLink shown={shown} delay={700} />
        <BridgeEnd node={data.to} shown={shown} delay={500} />
      </div>
    </div>
  );
}

/* ── 06 Audience: four people ───────────────────────────────────────────
   One photograph, one name, one line. Every card shares the same frame (4:3)
   and the same text block, so the row reads as a set.                    */

function Persona({
  item,
  n,
}: {
  item: Of<"personas">["items"][number];
  n: number;
}) {
  const [failed, setFailed] = useState(false);
  const photo = item.image && !failed;

  return (
    <li className="att-surface-card flex flex-col overflow-hidden rounded-sm">
      <div
        className="att-work-media relative aspect-[4/3] overflow-hidden"
        style={{ backgroundColor: BRAND.forest }}
      >
        {photo && item.image && (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width:1024px) 22vw, (min-width:640px) 46vw, 92vw"
            className="object-cover"
            style={
              item.image.position
                ? { objectPosition: item.image.position }
                : undefined
            }
            onError={() => setFailed(true)}
          />
        )}
        {!photo && (
          <span className="absolute inset-0 grid place-items-center">
            <Disc icon={item.icon} size={52} />
          </span>
        )}
        <span
          className="att-index absolute top-3 left-3 grid h-6 min-w-6 place-items-center rounded-full px-2"
          style={{ backgroundColor: BRAND.forest, color: BRAND.gold }}
        >
          {pad(n)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-[0.618em] p-[clamp(1.25rem,2vw,1.75rem)]">
        <p className="att-heading text-(length:--att-fs-1)! leading-snug! font-medium! text-(--att-black)">
          {item.title}
        </p>
        <p
          className="att-body text-[0.9rem]! text-(--att-black)/60!"
          style={{ lineHeight: 1.618 }}
        >
          {item.text}
        </p>
      </div>
    </li>
  );
}

function Personas({ data }: { data: Of<"personas"> }) {
  return (
    <ol
      data-fx="stagger"
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      {data.items.map((p, i) => (
        <Persona key={p.title} item={p} n={i + 1} />
      ))}
    </ol>
  );
}

/**
 * The Strategy chapter's diagrams, drawn from data instead of exported
 * images: shift, layers, purpose, steps, bridge, personas.
 */
export function AttStrategyBoard({
  board,
  className,
}: {
  board: StrategyBoard;
  className?: string;
}) {
  return (
    <div className={className}>
      {board.kind === "shift" && <Shift data={board} />}
      {board.kind === "layers" && <Layers data={board} />}
      {board.kind === "purpose" && <Purpose data={board} />}
      {board.kind === "steps" && <Steps data={board} />}
      {board.kind === "bridge" && <Bridge data={board} />}
      {board.kind === "personas" && <Personas data={board} />}
    </div>
  );
}
