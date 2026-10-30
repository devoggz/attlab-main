"use client";

import { Fragment } from "react";
import { cn } from "@/lib/utils/cn";
import type { CharacterBoard } from "@/types/project";
import {
  BRAND,
  DARK_PANEL,
  Datum,
  Disc,
  EXPO,
  LABEL,
  MONO,
  draw,
  enter,
  pad,
  useReveal,
} from "@/components/projects/AttBoardKit";

type Of<K extends CharacterBoard["kind"]> = Extract<CharacterBoard, { kind: K }>;

/** A line of type that arrives word by word. */
function Words({
  text,
  shown,
  start = 0,
  color,
}: {
  text: string;
  shown: boolean;
  start?: number;
  color?: string;
}) {
  return text.split(" ").map((w, i) => (
    <Fragment key={`${w}-${i}`}>
      <span
        className="inline-block"
        style={{ ...enter(shown, start + i * 90, 1100, 18), color }}
      >
        {w}
      </span>{" "}
    </Fragment>
  ));
}

/* ── 01 Promise ───────────────────────────────────────────────────────────
   The line, set large, over rings that spread from a single Datum: presence
   at a distance.                                                          */

function PromiseBoard({ data }: { data: Of<"promise"> }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const lead = data.line.split(" ").length;

  return (
    <div
      ref={ref}
      className="relative isolate flex min-h-[clamp(18rem,40vw,28rem)] flex-col justify-between gap-(--att-sp-xl) overflow-hidden rounded-sm p-[clamp(1.75rem,5vw,4rem)]"
      style={DARK_PANEL}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 800 450"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 size-full"
      >
        {[50, 110, 170, 230, 290].map((r, i) => (
          <circle
            key={r}
            cx={640}
            cy={225}
            r={r}
            fill="none"
            stroke="rgb(244 242 234 / 0.08)"
            strokeWidth={1}
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: shown ? 0 : 1,
              transition: shown
                ? `stroke-dashoffset 2600ms ${EXPO} ${i * 170}ms`
                : "none",
            }}
          />
        ))}
        <circle
          cx={640}
          cy={225}
          r={11}
          fill="none"
          stroke={BRAND.gold}
          strokeOpacity={0.5}
          strokeWidth={1}
          style={{
            opacity: shown ? 1 : 0,
            transition: shown ? "opacity 800ms ease 1400ms" : "none",
          }}
        />
        <circle
          cx={640}
          cy={225}
          r={4.5}
          fill={BRAND.gold}
          style={{
            opacity: shown ? 1 : 0,
            transition: shown ? "opacity 800ms ease 1200ms" : "none",
          }}
        />
      </svg>

      <p
        className="att-eyebrow text-(--att-ink)!"
        style={enter(shown, 0, 800, 8)}
      >
        Brand promise
      </p>

      <h3 className="att-heading max-w-[11em] text-[clamp(2rem,1.2rem+4.2vw,4.5rem)]! leading-[1.02]! tracking-[-0.04em]! text-balance">
        <span className="text-(--att-black)">
          <Words text={data.line} shown={shown} start={200} />
        </span>
        <br />
        <Words
          text={data.emphasis}
          shown={shown}
          start={200 + lead * 90}
          color={BRAND.sage}
        />
      </h3>

      {data.footer && (
        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-3"
          style={enter(shown, 1200, 900, 8)}
        >
          <p className="att-heading text-(length:--att-fs-1)! tracking-[0.12em]!">
            {data.footer.title}
          </p>
          <span
            aria-hidden="true"
            className="hidden h-px min-w-8 flex-1 bg-(--att-line) sm:block"
          />
          <p className={cn(MONO, "text-(--att-black)/55!")}>{data.footer.line}</p>
        </div>
      )}
    </div>
  );
}

/* ── 02 Values: four principles, large numbers ───────────────────────────
   "Over" is shown, not said: the thing set aside is struck in gold.       */

function Principle({
  item,
  n,
}: {
  item: Of<"principles">["items"][number];
  n: number;
}) {
  const [ref, shown] = useReveal<HTMLLIElement>(0.5);

  return (
    <li
      ref={ref}
      className="att-surface-card flex flex-col gap-[clamp(2rem,4vw,3.5rem)] rounded-sm p-[clamp(1.25rem,2vw,1.75rem)]"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="att-heading text-[clamp(2.75rem,2rem+3vw,4.5rem)]! leading-none! font-light! tracking-[-0.05em]! text-(--att-black)/20 tabular-nums"
          style={enter(shown, 0, 1000, 10)}
        >
          {pad(n)}
        </span>
        <Disc icon={item.icon} size={40} />
      </div>

      <div>
        <p className="att-heading text-[clamp(1.2rem,1.05rem+0.8vw,1.65rem)]! leading-tight! font-medium! text-(--att-black)">
          {item.lead}
        </p>
        {item.tail && (
          <p
            className="mt-1.5 flex items-baseline gap-2.5"
            style={enter(shown, 250, 900, 8)}
          >
            {item.join && (
              <span className={cn(MONO, "text-(--att-black)/55!")}>{item.join}</span>
            )}
            <span className="relative inline-block">
              <span
                className="att-heading text-[clamp(1.05rem,0.95rem+0.5vw,1.3rem)]! leading-tight! text-(--att-black)"
                style={{
                  opacity: item.strike ? (shown ? 0.45 : 1) : 0.7,
                  transition:
                    item.strike && shown
                      ? `opacity 900ms ${EXPO} 700ms`
                      : "none",
                }}
              >
                {item.tail}
              </span>
              {item.strike && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-px"
                  style={{
                    backgroundColor: BRAND.gold,
                    ...draw(shown, 500, 900),
                  }}
                />
              )}
            </span>
          </p>
        )}
        <p
          className="att-body mt-4 text-[0.9rem]! text-(--att-black)/60!"
          style={{ lineHeight: 1.618 }}
        >
          {item.text}
        </p>
      </div>
    </li>
  );
}

function Principles({ data }: { data: Of<"principles"> }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      {data.items.map((item, i) => (
        <Principle key={item.lead} item={item} n={i + 1} />
      ))}
    </ol>
  );
}

/* ── 03 Personality: where the brand sits ────────────────────────────────
   Each trait is a line between what it is and what it is not. The gold
   point lands near the trait.                                             */

function SpectrumRow({
  trait,
  index,
}: {
  trait: Of<"spectrum">["traits"][number];
  index: number;
}) {
  const [ref, shown] = useReveal<HTMLLIElement>(0.7);
  const d = 150;

  return (
    <li
      ref={ref}
      className="border-t border-(--att-line) py-5 first:border-t-0 first:pt-0 last:pb-0"
    >
      <div
        className="flex items-baseline justify-between gap-4"
        style={enter(shown, d, 900, 8)}
      >
        <p className="att-heading text-[clamp(1.1rem,1rem+0.7vw,1.5rem)]! leading-tight! font-medium! text-(--att-black)">
          {trait.trait}
        </p>
        <p className={cn(MONO, "text-(--att-black)/45!")}>
          {pad(index + 1)}
        </p>
      </div>

      <div className="relative mt-5 h-px bg-(--att-line)">
        <span
          className="absolute inset-y-0 left-0 block"
          style={{
            width: `${trait.value}%`,
            backgroundColor: "var(--att-black)",
            opacity: 0.4,
            ...draw(shown, d + 100, 1500),
          }}
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${trait.value}%`,
            backgroundColor: BRAND.gold,
            boxShadow: `0 0 0 4px color-mix(in srgb, ${BRAND.gold} 22%, transparent)`,
            transform: shown
              ? "translate(-50%, -50%) scale(1)"
              : "translate(-50%, -50%) scale(0)",
            transition: shown
              ? `transform 900ms ${EXPO} ${d + 1100}ms`
              : "none",
          }}
        />
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4">
        <span className={cn(MONO, "text-(--att-black)/45!")}>
          Not {trait.not}
        </span>
        <span className={cn(MONO, "text-(--att-black)!")}>{trait.trait}</span>
      </div>
    </li>
  );
}

function Spectrum({ data }: { data: Of<"spectrum"> }) {
  return (
    <div className="att-surface-card rounded-sm p-5 md:p-8">
      {data.label && <p className={cn(LABEL, "mb-6")}>{data.label}</p>}
      <ul className="flex flex-col">
        {data.traits.map((t, i) => (
          <SpectrumRow key={t.trait} trait={t} index={i} />
        ))}
      </ul>
    </div>
  );
}

/* ── 04 Voice: what we do not say, what we say, and where it lands ──────── */

function VoiceRow({ pair }: { pair: Of<"voice">["pairs"][number] }) {
  const [ref, shown] = useReveal<HTMLLIElement>(0.7);

  return (
    <li
      ref={ref}
      className="grid gap-x-8 gap-y-2 border-t border-(--att-line) py-4 first:border-t-0 md:grid-cols-2 md:py-5"
    >
      <div className="flex items-baseline gap-3">
        <span
          className={cn(MONO, "w-8 shrink-0 text-(--att-black)/45! md:hidden")}
        >
          Not
        </span>
        <p
          className="att-body text-[0.95rem]! leading-snug! text-(--att-black)"
          style={{
            textDecorationLine: "line-through",
            textDecorationThickness: "1px",
            textDecorationColor: shown ? BRAND.gold : "transparent",
            opacity: shown ? 0.5 : 1,
            transition: shown
              ? `text-decoration-color 800ms ${EXPO} 150ms, opacity 900ms ${EXPO} 400ms`
              : "none",
          }}
        >
          {pair.not}
        </p>
      </div>
      <div
        className="flex items-baseline gap-3"
        style={enter(shown, 500, 1000, 8)}
      >
        <span
          className={cn(MONO, "w-8 shrink-0 text-(--att-black) md:hidden")}
        >
          Say
        </span>
        <p className="att-body text-[0.95rem]! leading-snug! text-(--att-black)!">
          {pair.say}
        </p>
      </div>
    </li>
  );
}

function Campaign({ line }: { line: string }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.4);

  return (
    <div
      ref={ref}
      className="flex flex-col gap-(--att-sp-md) rounded-sm p-[clamp(1.75rem,4.5vw,3.25rem)]"
      style={DARK_PANEL}
    >
      <div className="flex items-center gap-3">
        <Datum size={8} ping />
        <p className="att-eyebrow text-(--att-ink)!">Campaign line</p>
      </div>
      <p className="att-heading max-w-[13em] text-[clamp(1.6rem,1rem+3.2vw,3.6rem)]! leading-[1.04]! tracking-[-0.035em]! text-balance text-(--att-black)">
        <Words text={line} shown={shown} start={150} />
      </p>
    </div>
  );
}

/* Three small applications of the same voice, drawn as live layouts. */

function Mock({
  label,
  className,
  children,
  style,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div
        className={cn(
          "relative flex h-72 flex-col overflow-hidden rounded-sm md:h-80",
          className,
        )}
        style={{ boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.07)", ...style }}
      >
        {children}
      </div>
      <figcaption className={LABEL}>{label}</figcaption>
    </figure>
  );
}

function Applications({
  data,
}: {
  data: NonNullable<Of<"voice">["applications"]>;
}) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.25);
  const rule = "rgb(244 242 234 / 0.12)";

  return (
    <div
      ref={ref}
      className="grid gap-3 md:grid-cols-[1.7fr_1fr_1fr]"
    >
      <div style={enter(shown, 0, 1000)}>
        <Mock
          label="Website hero"
          style={{ backgroundColor: BRAND.forest, color: BRAND.cream }}
        >
          <div
            className="flex items-center gap-1.5 border-b px-3.5 py-2.5"
            style={{ borderColor: rule }}
          >
            {[0, 1, 2].map((k) => (
              <span
                key={k}
                className="size-1.5 rounded-full"
                style={{ backgroundColor: "rgb(244 242 234 / 0.25)" }}
              />
            ))}
            <span className="att-heading ml-auto text-[0.6rem]! tracking-[0.14em]!">
              GRUTH
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-5 p-[clamp(1.25rem,2.4vw,2rem)]">
            <p className="att-heading max-w-[13em] text-[clamp(1.15rem,0.8rem+1.3vw,1.8rem)]! leading-[1.08]! tracking-[-0.03em]! text-balance">
              {data.website}
            </p>
            <span
              className={cn(MONO, "self-start rounded-full px-3.5 py-2 text-[0.58rem]!")}
              style={{ backgroundColor: BRAND.gold, color: BRAND.forest }}
            >
              Request a verification
            </span>
          </div>
        </Mock>
      </div>

      <div style={enter(shown, 150, 1000)}>
        <Mock
          label="Social post"
          style={{ backgroundColor: BRAND.sage, color: BRAND.forest }}
        >
          <div className="flex flex-1 flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <Datum size={9} />
              <span className="att-heading text-[0.6rem]! tracking-[0.14em]!">
                GRUTH
              </span>
            </div>
            <p className="att-heading text-[clamp(1.1rem,0.9rem+0.8vw,1.55rem)]! leading-[1.08]! tracking-[-0.03em]! text-balance">
              {data.social}
            </p>
          </div>
        </Mock>
      </div>

      <div style={enter(shown, 300, 1000)}>
        <Mock
          label="Report cover"
          style={{ backgroundColor: BRAND.cream, color: BRAND.forest }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-2"
            style={{ backgroundColor: BRAND.forest }}
          />
          <div className="flex flex-1 flex-col justify-between py-5 pr-5 pl-7">
            <p className={MONO} style={{ color: BRAND.moss }}>
              Verification report
            </p>
            <p className="att-heading text-[clamp(1.1rem,0.9rem+0.8vw,1.55rem)]! leading-[1.08]! tracking-[-0.03em]! text-balance">
              {data.report}
            </p>
            <div className="flex items-center justify-between">
              <span className={MONO} style={{ color: BRAND.moss }}>
                Geotagged · Timestamped
              </span>
              <Datum size={9} />
            </div>
          </div>
        </Mock>
      </div>
    </div>
  );
}

function Voice({ data }: { data: Of<"voice"> }) {
  return (
    <div className="flex flex-col gap-(--att-sp-lg)">
      <div>
        <div
          aria-hidden="true"
          className="hidden grid-cols-2 gap-x-8 border-t border-(--att-line) py-3 md:grid"
        >
          <p className={cn(MONO, "text-(--att-black)/45!")}>We don’t say</p>
          <p className={cn(MONO, "text-(--att-black)!")}>We say</p>
        </div>
        <ol className="border-y border-(--att-line)">
          {data.pairs.map((pair) => (
            <VoiceRow key={pair.not} pair={pair} />
          ))}
        </ol>
      </div>
      {data.campaign && <Campaign line={data.campaign} />}
      {data.applications && <Applications data={data.applications} />}
    </div>
  );
}

/**
 * The Character chapter's boards, drawn from data instead of exported
 * images: promise, principles, spectrum, voice.
 */
export function AttCharacterBoard({
  board,
  className,
}: {
  board: CharacterBoard;
  className?: string;
}) {
  return (
    <div className={className}>
      {board.kind === "promise" && <PromiseBoard data={board} />}
      {board.kind === "principles" && <Principles data={board} />}
      {board.kind === "spectrum" && <Spectrum data={board} />}
      {board.kind === "voice" && <Voice data={board} />}
    </div>
  );
}
