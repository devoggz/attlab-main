"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

/* ── GRUTH · Request to evidence ──────────────────────────────────────────
   The verification request flow, drawn as wireframes: hairline outlines, no
   fills, skeleton bars, a crossed image placeholder. No container of its own,
   so it sits on the page and follows the site's light / dark tokens
   (--att-black / --att-paper). Gold is the single GRUTH accent. Four curves
   run from each stage down into one end point: verified evidence.
   Plays once on scroll; with reduced motion (or before hydration) it shows
   its final state.                                                        */

const GOLD = "#C49A36";
const EASE = "ease-(--att-ease-out-quint)";

/** True once `ref` is on screen. Starts true so nothing is hidden without JS. */
function useShown<T extends Element>(threshold = 0.01) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let io: IntersectionObserver | undefined;
    const raf = requestAnimationFrame(() => {
      setShown(false);
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShown(true);
            io?.disconnect();
          }
        },
        { threshold, rootMargin: "0px 0px -15% 0px" },
      );
      io.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [threshold]);

  return [ref, shown] as const;
}

type Stage = { title: string; line: string };

const STAGES: Stage[] = [
  {
    title: "Request",
    line: "Service, county and turnaround. Priced on the server.",
  },
  {
    title: "Coordination",
    line: "Reviewed, confirmed and assigned to a vetted inspector.",
  },
  {
    title: "Field verification",
    line: "Geotagged, timestamped evidence recorded on site.",
  },
  {
    title: "Reporting",
    line: "Ratings, evidence and recommendations in the dashboard.",
  },
];

/* ── Wireframe parts ─────────────────────────────────────────────────── */

const stroke = "border-(--att-black)/30";
const faint = "border-(--att-black)/18";
const caption = "text-[0.72rem] leading-none text-(--att-black)/50";

function Frame({
  title,
  meta,
  children,
}: {
  title: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex h-full flex-col rounded-md border", stroke)}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 border-b px-3.5 py-3",
          faint,
        )}
      >
        <span className="text-[0.78rem] leading-none font-medium text-(--att-black)/85">
          {title}
        </span>
        <span className={caption}>{meta}</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-3.5">{children}</div>
    </div>
  );
}

/** A grey skeleton line, the wireframe stand-in for text. */
function Skel({ w }: { w: string }) {
  return (
    <span
      className="block h-[5px] rounded-full bg-(--att-black)/14"
      style={{ width: w }}
    />
  );
}

function Input({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className={caption}>{label}</p>
      <div
        className={cn(
          "flex items-center justify-between rounded border px-3 py-2.5",
          stroke,
        )}
      >
        <span className="text-[0.78rem] leading-none text-(--att-black)/85">
          {value}
        </span>
        <svg
          viewBox="0 0 10 6"
          className="w-2 text-(--att-black)/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </div>
    </div>
  );
}

function Bar({
  value,
  shown,
  delay,
}: {
  value: number;
  shown: boolean;
  delay: number;
}) {
  return (
    <div className="h-[3px] rounded-full bg-(--att-black)/12">
      <div
        className={cn(
          "h-full origin-left rounded-full transition-transform duration-1000",
          EASE,
        )}
        style={{
          width: `${value}%`,
          background: GOLD,
          transform: shown ? "scaleX(1)" : "scaleX(0)",
          transitionDelay: `${delay}ms`,
        }}
      />
    </div>
  );
}

/* ── The four wireframes ─────────────────────────────────────────────── */

function RequestWire() {
  return (
    <Frame title="New request" meta="Client">
      <Input label="Service" value="Construction verification" />
      <Input label="County" value="Nairobi" />
      <div className="flex flex-col gap-2">
        <p className={caption}>Turnaround</p>
        <div className="grid grid-cols-2 gap-1.5">
          <span
            className="rounded border px-3 py-2.5 text-center text-[0.76rem] leading-none font-medium text-(--att-black)"
            style={{ borderColor: GOLD }}
          >
            48 hours
          </span>
          <span
            className={cn(
              "rounded border px-3 py-2.5 text-center text-[0.76rem] leading-none text-(--att-black)/55",
              stroke,
            )}
          >
            Standard
          </span>
        </div>
      </div>
      <div className="mt-auto flex items-baseline justify-between">
        <span className={caption}>Total</span>
        <span className="att-mono text-[0.95rem] leading-none text-(--att-black)">
          KES 19,500
        </span>
      </div>
      <span className="rounded-full border border-(--att-black)/70 py-2.5 text-center text-[0.78rem] leading-none font-medium text-(--att-black)">
        Submit request
      </span>
    </Frame>
  );
}

function CoordinationWire({ shown }: { shown: boolean }) {
  const rows = [
    { label: "Request reviewed", done: true },
    { label: "Payment confirmed", done: true },
    { label: "Inspector assigned", done: true },
    { label: "Visit scheduled", done: false },
  ];
  return (
    <Frame title="Request 0482" meta="Admin">
      <div className="flex flex-col gap-2.5">
        <p className="text-[0.92rem] leading-none font-medium text-(--att-black)">
          Construction, Nairobi
        </p>
        <Skel w="55%" />
      </div>
      <ul className="flex flex-col">
        {rows.map((r, i) => (
          <li
            key={r.label}
            className={cn(
              "flex items-center gap-3 border-t py-3 transition-opacity duration-700",
              faint,
              EASE,
            )}
            style={{
              opacity: shown ? 1 : 0,
              transitionDelay: `${500 + i * 160}ms`,
            }}
          >
            <span
              className="grid size-4 shrink-0 place-items-center rounded-full border"
              style={{
                borderColor: r.done ? "currentColor" : GOLD,
                color: "color-mix(in srgb, var(--att-black) 55%, transparent)",
              }}
            >
              {r.done ? (
                <svg
                  viewBox="0 0 10 8"
                  className="w-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="m1 4 2.5 2.5L9 1" />
                </svg>
              ) : (
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: GOLD }}
                />
              )}
            </span>
            <span
              className={cn(
                "text-[0.78rem] leading-none",
                r.done ? "text-(--att-black)/55" : "text-(--att-black)",
              )}
            >
              {r.label}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function FieldWire({ shown }: { shown: boolean }) {
  return (
    <Frame title="Site visit" meta="Inspector">
      {/* image placeholder: the classic crossed box */}
      <div
        className={cn(
          "relative aspect-[16/11] overflow-hidden rounded border border-dashed",
          stroke,
        )}
      >
        <svg
          viewBox="0 0 100 70"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full text-(--att-black)/18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        >
          <path d="M0 0 100 70M100 0 0 70" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: GOLD }}
        />
        <span
          className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border motion-safe:animate-ping"
          style={{ borderColor: GOLD, opacity: 0.55 }}
        />
        <span className="att-mono absolute bottom-2 left-2.5 text-[0.56rem] text-(--att-black)/70">
          1.2921° S, 36.8219° E
        </span>
        <span className="att-mono absolute top-2 right-2.5 text-[0.56rem] text-(--att-black)/70">
          14:32 EAT
        </span>
      </div>
      <div className="flex gap-1.5">
        {["12 photos", "2 videos"].map((t) => (
          <span
            key={t}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[0.72rem] leading-none whitespace-nowrap text-(--att-black)/70",
              stroke,
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className={caption}>Upload</span>
          <span className={caption}>14 of 14</span>
        </div>
        <Bar value={100} shown={shown} delay={700} />
      </div>
    </Frame>
  );
}

function ReportWire({ shown }: { shown: boolean }) {
  const ratings = [
    { label: "Work quality", score: "4.5", value: 90 },
    { label: "Safety compliance", score: "4.0", value: 80 },
  ];
  return (
    <Frame title="Report" meta="Client">
      {ratings.map((r, i) => (
        <div key={r.label} className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[0.78rem] leading-none text-(--att-black)/80">
              {r.label}
            </span>
            <span className="att-mono text-[0.76rem] leading-none text-(--att-black)">
              {r.score}
              <span className="text-(--att-black)/40"> / 5</span>
            </span>
          </div>
          <Bar value={r.value} shown={shown} delay={600 + i * 200} />
        </div>
      ))}
      <div className="flex flex-col gap-3">
        <p className={caption}>Recommendations</p>
        <div className="flex flex-col gap-2">
          <Skel w="100%" />
          <Skel w="82%" />
          <Skel w="58%" />
        </div>
      </div>
      <div
        className="mt-auto flex items-center justify-between rounded border px-3 py-3"
        style={{ borderColor: GOLD }}
      >
        <span className="text-[0.78rem] leading-none font-medium text-(--att-black)">
          Verified evidence
        </span>
        <svg
          viewBox="0 0 10 8"
          className="w-2.5"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.5"
        >
          <path d="m1 4 2.5 2.5L9 1" />
        </svg>
      </div>
    </Frame>
  );
}

/* ── Curves: every stage runs down into one end point ───────────────── */

const CENTRES = [12.5, 37.5, 62.5, 87.5];

function Connectors({ shown }: { shown: boolean }) {
  return (
    <div className="relative mt-3">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={cn(
          "hidden h-28 w-full lg:block transition-[clip-path] duration-[1600ms]",
          EASE,
        )}
        style={{
          clipPath: shown ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transitionDelay: "1500ms",
        }}
        fill="none"
      >
        {CENTRES.map((x) => (
          <path
            key={x}
            d={`M ${x} 0 C ${x} 62, 50 38, 50 100`}
            stroke={GOLD}
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            strokeOpacity="0.85"
          />
        ))}
      </svg>

      {/* end point */}
      <div
        className={cn(
          "flex flex-col items-center gap-3 transition-opacity duration-1000",
          EASE,
        )}
        style={{
          opacity: shown ? 1 : 0,
          transitionDelay: "2400ms",
        }}
      >
        <span className="block h-8 w-px bg-(--att-black)/25 lg:hidden" />
        <span className="relative grid size-3 place-items-center">
          <span
            className="absolute inline-flex size-full animate-ping rounded-full opacity-50 motion-reduce:hidden"
            style={{ background: GOLD }}
          />
          <span
            className="relative size-3 rounded-full"
            style={{ background: GOLD }}
          />
        </span>
        <span className="text-[0.85rem] leading-none font-medium text-(--att-black)">
          Verified evidence
        </span>
        <span className={caption}>Delivered to the client dashboard</span>
      </div>
    </div>
  );
}

/* ── The flow ────────────────────────────────────────────────────────── */

export function AttRequestFlow({ className }: { className?: string }) {
  const [ref, shown] = useShown<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-fx="text"
      role="group"
      aria-label="Verification request flow: request, coordination, field verification, reporting, verified evidence"
      className={cn("relative", className)}
    >
      <ol className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((s, i) => (
          <li key={s.title} className="flex min-w-0 flex-col">
            <h4 className="att-heading text-[clamp(1.25rem,1rem+0.7vw,1.6rem)]! leading-[1.08]! font-medium! tracking-[-0.02em]! text-(--att-black)">
              {s.title}
            </h4>
            <p className="att-body mt-2.5 mb-6 max-w-[28ch] text-[0.86rem]! leading-snug! text-(--att-black)/55! sm:min-h-[4.1em]">
              {s.line}
            </p>

            <div
              className={cn(
                "min-h-[20rem] flex-1 transition-[opacity,transform] duration-1000",
                EASE,
              )}
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? "none" : "translateY(14px)",
                transitionDelay: `${i * 300}ms`,
              }}
            >
              {i === 0 && <RequestWire />}
              {i === 1 && <CoordinationWire shown={shown} />}
              {i === 2 && <FieldWire shown={shown} />}
              {i === 3 && <ReportWire shown={shown} />}
            </div>
          </li>
        ))}
      </ol>

      <Connectors shown={shown} />
    </div>
  );
}
