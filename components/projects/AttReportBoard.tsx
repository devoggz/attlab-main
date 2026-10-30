"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";
import type { ReportBoard, ReportSectionId } from "@/types/project";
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

/* ── GRUTH · The verification report ──────────────────────────────────────
   The last stage of the request flow, opened up. Three rows on one 12-column
   grid, all gap-3:

     1. Journey    four stages; the report is where the client arrives
     2. Report     the page itself (7 cols) + a reading rail (5 cols)
     3. Arrival    what happens once it is delivered (3 equal cards)

   Colour is the brand's five, used the same way everywhere: forest for ink
   and dark panels, cream for paper, moss for what was observed, sage for
   tracks, gold only for the Datum and the one thing in focus.
   The report is a physical object, so it stays cream in dark mode.        */

const RULE = "rgb(27 40 18 / 0.14)";

/** Re-points the site tokens so everything inside the page reads as ink on paper. */
const PAPER: CSSProperties = {
  backgroundColor: BRAND.cream,
  color: BRAND.forest,
  "--att-black": BRAND.forest,
  "--att-paper": BRAND.cream,
  "--att-ink": "#3A4530",
  "--att-line": RULE,
  "--att-signal": BRAND.moss,
} as CSSProperties;

const ORDER: ReportSectionId[] = [
  "scope",
  "evidence",
  "findings",
  "ratings",
  "limits",
];
const num = (id: ReportSectionId) => ORDER.indexOf(id) + 1;

/* ── 1 · Journey ──────────────────────────────────────────────────────── */

function Journey({ stages }: { stages: string[] }) {
  const [ref, shown] = useReveal<HTMLOListElement>(0.4);

  return (
    <ol
      ref={ref}
      aria-label="Where the report sits in the client journey"
      className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4"
    >
      {stages.map((stage, i) => {
        const last = i === stages.length - 1;
        const d = i * 350;
        return (
          <li key={stage} className="flex flex-col gap-3">
            <div aria-hidden="true" className="flex items-center gap-3">
              <Datum size={9} ping={last} />
              {!last && (
                <span className="relative block h-px flex-1 bg-(--att-line)">
                  <span
                    className="absolute inset-0"
                    style={{
                      backgroundColor: BRAND.gold,
                      opacity: 0.7,
                      ...draw(shown, d + 250, 1100),
                    }}
                  />
                </span>
              )}
            </div>
            <div style={enter(shown, d + 100, 900, 8)}>
              <p className="att-index text-(--att-black)/45">{pad(i + 1)}</p>
              <p
                className={cn(
                  "att-heading mt-1.5 text-[clamp(1rem,0.9rem+0.5vw,1.25rem)]! leading-tight! font-medium!",
                  last ? "text-(--att-black)" : "text-(--att-black)/55",
                )}
              >
                {stage}
              </p>
              {last && (
                <p
                  className={cn(
                    MONO,
                    "mt-2 flex items-center gap-2 text-(--att-black)/60!",
                  )}
                >
                  <Datum size={6} />
                  You are here
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ── 2 · The report page ──────────────────────────────────────────────── */

const PAD_X = "px-[clamp(1.25rem,3vw,2.25rem)]";

function Section({
  id,
  title,
  active,
  shown,
  delay,
  children,
}: {
  id: ReportSectionId;
  title: string;
  active: boolean;
  shown: boolean;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={title}
      data-active={active || undefined}
      className={cn("relative border-t py-6 md:py-7", PAD_X)}
      style={{
        borderColor: RULE,
        backgroundColor: active ? "rgb(27 40 18 / 0.045)" : "transparent",
        transition: `background-color 500ms ${EXPO}`,
        ...enter(shown, delay, 900, 10),
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] origin-top"
        style={{
          backgroundColor: BRAND.gold,
          transform: active ? "scaleY(1)" : "scaleY(0)",
          transition: `transform 600ms ${EXPO}`,
        }}
      />
      <div className="mb-4 flex items-center justify-between gap-4">
        <h4 className={cn(MONO, "text-(--att-black)/60!")}>{title}</h4>
        <span
          aria-hidden="true"
          className="att-mono grid size-6 place-items-center rounded-full text-[0.6rem] leading-none"
          style={{
            backgroundColor: active ? BRAND.gold : "transparent",
            color: BRAND.forest,
            boxShadow: active ? "none" : `inset 0 0 0 1px ${RULE}`,
            transition: `background-color 400ms ${EXPO}`,
          }}
        >
          {num(id)}
        </span>
      </div>
      {children}
    </section>
  );
}

function Photo({
  item,
  n,
}: {
  item: ReportBoard["evidence"][number];
  n: number;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="flex min-w-0 flex-col gap-2.5">
      <div
        className="att-work-media relative aspect-[4/3] overflow-hidden rounded-[3px]"
        style={{ backgroundColor: BRAND.forest }}
      >
        {!failed && (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width:1024px) 20vw, (min-width:640px) 28vw, 80vw"
            className="object-cover"
            style={
              item.image.position
                ? { objectPosition: item.image.position }
                : undefined
            }
            onError={() => setFailed(true)}
          />
        )}
        {failed && (
          <span className="absolute inset-0 grid place-items-center">
            <Datum size={10} />
          </span>
        )}
        <span
          className="att-mono absolute top-2 left-2 rounded-[2px] px-1.5 py-1 text-[0.54rem] leading-none tracking-[0.08em]"
          style={{ backgroundColor: "rgb(27 40 18 / 0.82)", color: BRAND.cream }}
        >
          {item.time}
        </span>
      </div>
      <figcaption className="min-w-0">
        <p className="att-body text-[0.82rem]! leading-snug! text-(--att-black)!">
          <span className="att-mono mr-1.5 text-(--att-black)/45">
            {pad(n)}
          </span>
          {item.caption}
        </p>
        <p className="att-mono mt-1 text-[0.56rem] leading-snug tracking-[0.04em] text-(--att-black)/55">
          {item.gps}
        </p>
      </figcaption>
    </figure>
  );
}

function Rating({
  label,
  value,
  shown,
  delay,
}: {
  label: string;
  value: number;
  shown: boolean;
  delay: number;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <p className="att-body text-[0.85rem]! leading-none! text-(--att-black)!">
          {label}
        </p>
        <p className="att-mono text-[0.8rem] leading-none text-(--att-black)">
          {value.toFixed(1)}
          <span className="text-(--att-black)/45"> / 5</span>
        </p>
      </div>
      <div
        className="h-[5px] rounded-full"
        style={{ backgroundColor: "rgb(201 214 168 / 0.7)" }}
      >
        <div
          className="h-full origin-left rounded-full"
          style={{
            width: `${(value / 5) * 100}%`,
            backgroundColor: BRAND.moss,
            transform: shown ? "scaleX(1)" : "scaleX(0)",
            transition: shown ? `transform 1300ms ${EXPO} ${delay}ms` : "none",
          }}
        />
      </div>
    </div>
  );
}

function Page({
  report,
  active,
}: {
  report: ReportBoard;
  active: ReportSectionId | null;
}) {
  const [ref, shown] = useReveal<HTMLElement>(0.1);
  const title = (id: ReportSectionId) =>
    report.notes.find((n) => n.section === id)?.title ?? id;

  return (
    <article
      ref={ref}
      aria-label={`Sample verification report ${report.reference}`}
      className="overflow-hidden rounded-sm"
      style={{
        ...PAPER,
        boxShadow:
          "0 1px 2px rgb(0 0 0 / 0.08), 0 28px 56px -32px rgb(0 0 0 / 0.4)",
      }}
    >
      {/* masthead */}
      <header
        className={cn("flex items-center justify-between py-3.5", PAD_X)}
        style={{ backgroundColor: BRAND.forest, color: BRAND.cream }}
      >
        <span className="flex items-center gap-2.5">
          <Datum size={8} />
          <span className="att-heading text-[0.72rem]! tracking-[0.16em]!">
            GRUTH
          </span>
        </span>
        <span
          className={MONO}
          style={{ color: "rgb(244 242 234 / 0.6)" }}
        >
          Verification report
        </span>
      </header>

      {/* title, summary, facts */}
      <div
        className={cn("pt-7 pb-6 md:pt-8", PAD_X)}
        style={enter(shown, 0, 900, 8)}
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="att-heading text-[clamp(1.5rem,1.1rem+1.4vw,2.1rem)]! leading-none! font-medium! tracking-[-0.03em]! text-(--att-black)">
            {report.reference}
          </h3>
          {report.tag && (
            <span className={cn(MONO, "text-(--att-black)/55!")}>
              {report.tag}
            </span>
          )}
        </div>
        <p
          className="att-body mt-4 max-w-[52ch] text-[0.95rem]! text-(--att-black)!"
          style={{ lineHeight: 1.55 }}
        >
          {report.summary}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-y-4 md:grid-cols-4">
          {report.meta.map((m) => (
            <div
              key={m.label}
              className="min-w-0 border-l pl-3"
              style={{ borderColor: RULE }}
            >
              <dt className={cn(MONO, "text-(--att-black)/50!")}>{m.label}</dt>
              <dd className="att-body mt-1.5 text-[0.85rem]! leading-snug! text-(--att-black)!">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 01 scope */}
      <Section
        id="scope"
        title={title("scope")}
        active={active === "scope"}
        shown={shown}
        delay={150}
      >
        <ul className="flex flex-wrap gap-2">
          {report.scope.map((s) => (
            <li
              key={s}
              className={cn(MONO, "rounded-full px-3 py-1.5 text-(--att-black)!")}
              style={{ boxShadow: `inset 0 0 0 1px ${RULE}` }}
            >
              {s}
            </li>
          ))}
        </ul>
      </Section>

      {/* 02 evidence */}
      <Section
        id="evidence"
        title={title("evidence")}
        active={active === "evidence"}
        shown={shown}
        delay={300}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {report.evidence.map((e, i) => (
            <Photo key={e.image.src} item={e} n={i + 1} />
          ))}
        </div>
        {report.evidenceNote && (
          <p className={cn(MONO, "mt-4 text-(--att-black)/55!")}>
            {report.evidenceNote}
          </p>
        )}
      </Section>

      {/* 03 findings */}
      <Section
        id="findings"
        title={title("findings")}
        active={active === "findings"}
        shown={shown}
        delay={450}
      >
        <ol>
          {report.findings.map((f, i) => (
            <li
              key={f.text}
              className="grid gap-x-4 gap-y-2 border-t py-3 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-baseline"
              style={{ borderColor: RULE }}
            >
              <span
                className={cn(
                  MONO,
                  "inline-flex h-6 w-fit items-center justify-center justify-self-start rounded-full px-3",
                )}
                style={
                  f.kind === "observed"
                    ? { backgroundColor: BRAND.moss, color: BRAND.cream }
                    : {
                        boxShadow: `inset 0 0 0 1px ${BRAND.gold}`,
                        color: BRAND.forest,
                      }
                }
              >
                {f.kind === "observed" ? "Observed" : "Interpreted"}
              </span>
              <p className="att-body text-[0.88rem]! leading-snug! text-(--att-black)!">
                <span className="att-mono mr-2 text-[0.6rem] text-(--att-black)/45">
                  3.{i + 1}
                </span>
                {f.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 04 ratings + recommendations */}
      <Section
        id="ratings"
        title={title("ratings")}
        active={active === "ratings"}
        shown={shown}
        delay={600}
      >
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {report.ratings.map((r, i) => (
            <Rating
              key={r.label}
              label={r.label}
              value={r.value}
              shown={shown}
              delay={900 + i * 200}
            />
          ))}
        </div>
        <div className="mt-6 border-t pt-5" style={{ borderColor: RULE }}>
          <p className={cn(MONO, "mb-3 text-(--att-black)/50!")}>
            Recommendations
          </p>
          <ol className="flex flex-col gap-2">
            {report.recommendations.map((r, i) => (
              <li key={r} className="flex gap-3">
                <span className="att-mono mt-[0.3em] shrink-0 text-[0.6rem] text-(--att-black)/45">
                  {pad(i + 1)}
                </span>
                <p className="att-body text-[0.88rem]! leading-snug! text-(--att-black)!">
                  {r}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 05 limits */}
      <Section
        id="limits"
        title={title("limits")}
        active={active === "limits"}
        shown={shown}
        delay={750}
      >
        <p
          className="att-body max-w-[58ch] text-[0.85rem]! text-(--att-black)/75!"
          style={{ lineHeight: 1.6 }}
        >
          {report.limits}
        </p>
      </Section>

      <footer
        className={cn("flex items-center justify-between gap-4 border-t py-3.5", PAD_X)}
        style={{ borderColor: RULE }}
      >
        <span className={cn(MONO, "text-(--att-black)/50!")}>
          Illustrative data
        </span>
        <span className="flex items-center gap-2">
          <Datum size={7} />
          <span className={cn(MONO, "text-(--att-black)/50!")}>
            Delivered to the dashboard
          </span>
        </span>
      </footer>
    </article>
  );
}

/* ── The rail: one note per section, tied to the page by number ───────── */

function Rail({
  notes,
  active,
  onHover,
  onPin,
}: {
  notes: ReportBoard["notes"];
  active: ReportSectionId | null;
  onHover: (id: ReportSectionId | null) => void;
  onPin: (id: ReportSectionId) => void;
}) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.2);
  const sorted = [...notes].sort((a, b) => num(a.section) - num(b.section));

  return (
    <div
      ref={ref}
      className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start"
      onMouseLeave={() => onHover(null)}
    >
      <p className={LABEL} style={enter(shown, 0, 800, 6)}>
        How to read it
      </p>
      <ol className="flex flex-col gap-3">
        {sorted.map((n, i) => {
          const on = active === n.section;
          return (
            <li key={n.section} style={enter(shown, 120 + i * 110, 900, 10)}>
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={() => onHover(n.section)}
                onFocus={() => onHover(n.section)}
                onBlur={() => onHover(null)}
                onClick={() => onPin(n.section)}
                className={cn(
                  "flex w-full flex-col gap-2 rounded-sm p-4 text-left outline-offset-2 md:p-5",
                  "focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                  !on && "att-surface-card",
                )}
                style={
                  on
                    ? {
                        ...DARK_PANEL,
                        transition: `background-color 500ms ${EXPO}`,
                      }
                    : undefined
                }
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className="att-heading text-[clamp(1.05rem,0.95rem+0.6vw,1.3rem)]! leading-tight! font-medium! text-(--att-black)">
                    {n.title}
                  </span>
                  <span
                    className="att-index"
                    style={{ color: on ? BRAND.gold : undefined }}
                  >
                    {pad(num(n.section))}
                  </span>
                </span>
                <span
                  className="att-body text-[0.85rem]! leading-snug! text-(--att-black)/65!"
                >
                  {n.text}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Reader({ report }: { report: ReportBoard }) {
  const [hot, setHot] = useState<ReportSectionId | null>(null);
  const [pin, setPin] = useState<ReportSectionId | null>(null);
  const active = hot ?? pin;

  return (
    <div className="grid gap-3 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8">
        <Page report={report} active={active} />
      </div>
      <div className="min-w-0 lg:col-span-4">
        <Rail
          notes={report.notes}
          active={active}
          onHover={setHot}
          onPin={(id) => setPin((p) => (p === id ? null : id))}
        />
      </div>
    </div>
  );
}

/* ── 3 · Arrival ──────────────────────────────────────────────────────── */

function Arrival({ items }: { items: ReportBoard["arrival"] }) {
  const [ref, shown] = useReveal<HTMLOListElement>(0.3);

  return (
    <ol ref={ref} className="grid gap-3 md:grid-cols-3">
      {items.map((it, i) => (
        <li key={it.title} style={enter(shown, i * 150, 1000, 12)}>
          <div className="att-surface-card flex h-full flex-col gap-[clamp(1.5rem,3vw,2.5rem)] rounded-sm p-[clamp(1.25rem,2vw,1.75rem)]">
            <div className="flex items-start justify-between gap-4">
              <Disc icon={it.icon} size={44} />
              <span className="att-index block text-(--att-black)/45">
                {pad(i + 1)}
              </span>
            </div>
            <div>
              <p className="att-heading text-(length:--att-fs-1)! leading-snug! font-medium! text-(--att-black)">
                {it.title}
              </p>
              <p
                className="att-body mt-[0.618em] text-[0.9rem]! text-(--att-black)/60!"
                style={{ lineHeight: 1.618 }}
              >
                {it.text}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * The verification report, drawn as the page the client receives: the journey
 * that leads to it, the report with a reading rail, and what happens after.
 */
export function AttReportBoard({
  report,
  className,
}: {
  report: ReportBoard;
  className?: string;
}) {
  return (
    <div
      className={cn("flex flex-col gap-[clamp(2rem,4vw,3rem)]", className)}
    >
      <Journey stages={report.journey} />
      <Reader report={report} />
      <Arrival items={report.arrival} />
    </div>
  );
}
