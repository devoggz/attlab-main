"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

/* ── GRUTH · Request to evidence ──────────────────────────────────────────
   The verification request flow, drawn in code: four stages, each with a
   quiet piece of the real product UI. Minimal by intent: sentence-case type,
   soft surfaces instead of outlines, wide cards, one gold accent. Plays once
   on scroll; with reduced motion (or before hydration) it shows its final
   state.                                                                  */

const BRAND = {
  forest: "#1B2812",
  moss: "#3F5A24",
  gold: "#C49A36",
  sage: "#C9D6A8",
  cream: "#F4F2EA",
} as const;

const PANEL = {
  backgroundColor: BRAND.forest,
  color: BRAND.cream,
  "--att-black": BRAND.cream,
  "--att-ink": "#D8D4C8",
  "--att-line": "rgb(244 242 234 / 0.12)",
  "--att-signal": BRAND.gold,
} as CSSProperties;

const EASE = "ease-(--att-ease-out-quint)";
const SURFACE = "rgb(244 242 234 / 0.05)";
const pad = (n: number) => String(n).padStart(2, "0");

/** True once `ref` is on screen. Starts true so nothing is hidden without JS. */
function useShown<T extends Element>(threshold = 0.25) {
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
        { threshold, rootMargin: "0px 0px -8% 0px" },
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

type Stage = { title: string; role: string; line: string };

const STAGES: Stage[] = [
  {
    title: "Request",
    role: "Client",
    line: "Service, county and turnaround. Priced on the server.",
  },
  {
    title: "Coordination",
    role: "Admin",
    line: "Reviewed, confirmed and assigned to a vetted inspector.",
  },
  {
    title: "Field verification",
    role: "Inspector",
    line: "Geotagged, timestamped evidence recorded on site.",
  },
  {
    title: "Reporting",
    role: "Client",
    line: "Ratings, evidence and recommendations in the dashboard.",
  },
];

/* ── Mock UI building blocks ─────────────────────────────────────────── */

const caption = "text-[0.72rem] leading-none text-(--att-black)/50";

function Window({
  title,
  status,
  children,
}: {
  title: string;
  status: string;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col gap-4 rounded-[14px] p-4"
      style={{ backgroundColor: SURFACE }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.8rem] leading-none font-medium text-(--att-black)/90">
          {title}
        </span>
        <span
          className="flex items-center gap-1.5 text-[0.72rem] leading-none"
          style={{ color: BRAND.sage }}
        >
          <span
            className="size-1 rounded-full"
            style={{ backgroundColor: BRAND.sage }}
          />
          {status}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className={caption}>{label}</p>
      <div
        className="flex items-center justify-between rounded-[10px] px-3 py-2.5"
        style={{ backgroundColor: "rgb(244 242 234 / 0.06)" }}
      >
        <span className="text-[0.8rem] leading-none text-(--att-black)/95">
          {value}
        </span>
        <ChevronDown className="size-3.5 shrink-0 text-(--att-black)/40" />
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
    <div className="h-[3px] overflow-hidden rounded-full bg-(--att-line)">
      <div
        className={cn(
          "h-full origin-left rounded-full transition-transform duration-1000",
          EASE,
        )}
        style={{
          width: `${value}%`,
          background: BRAND.gold,
          transform: shown ? "scaleX(1)" : "scaleX(0)",
          transitionDelay: `${delay}ms`,
        }}
      />
    </div>
  );
}

/* ── The four screens ────────────────────────────────────────────────── */

function RequestScreen() {
  return (
    <Window title="New request" status="Step 1 of 4">
      <Field label="Service" value="Construction verification" />
      <Field label="County" value="Nairobi" />
      <div className="flex flex-col gap-2">
        <p className={caption}>Turnaround</p>
        <div className="grid grid-cols-2 gap-1.5">
          <span
            className="rounded-[10px] px-3 py-2.5 text-center text-[0.76rem] leading-none font-medium"
            style={{ backgroundColor: BRAND.gold, color: BRAND.forest }}
          >
            48 hours
          </span>
          <span
            className="rounded-[10px] px-3 py-2.5 text-center text-[0.76rem] leading-none text-(--att-black)/60"
            style={{ backgroundColor: "rgb(244 242 234 / 0.06)" }}
          >
            Standard
          </span>
        </div>
      </div>
      <div className="mt-auto flex items-baseline justify-between">
        <span className={caption}>Total</span>
        <span className="att-mono text-[1rem] leading-none text-(--att-black)">
          KES 19,500
        </span>
      </div>
      <span
        className="rounded-full py-3 text-center text-[0.78rem] leading-none font-medium"
        style={{ backgroundColor: BRAND.cream, color: BRAND.forest }}
      >
        Submit request
      </span>
    </Window>
  );
}

function CoordinationScreen({ shown }: { shown: boolean }) {
  const rows = [
    { label: "Request reviewed", done: true },
    { label: "Payment confirmed", done: true },
    { label: "Inspector assigned", done: true },
    { label: "Visit scheduled", done: false },
  ];
  return (
    <Window title="Request 0482" status="In progress">
      <div>
        <p className="text-[0.95rem] leading-none font-medium text-(--att-black)">
          Construction, Nairobi
        </p>
        <p className={cn(caption, "mt-2")}>Urgent · 48 hours</p>
      </div>
      <ul className="flex flex-col gap-1">
        {rows.map((r, i) => (
          <li
            key={r.label}
            className={cn(
              "flex items-center gap-3 rounded-[10px] px-3 py-2.5 transition-opacity duration-700",
              EASE,
            )}
            style={{
              opacity: shown ? 1 : 0,
              transitionDelay: `${500 + i * 160}ms`,
              backgroundColor: r.done ? "transparent" : "rgb(244 242 234 / 0.06)",
            }}
          >
            <span
              className="relative grid size-4 shrink-0 place-items-center rounded-full"
              style={
                r.done
                  ? { backgroundColor: BRAND.moss }
                  : { border: `1px solid ${BRAND.gold}` }
              }
            >
              {r.done ? (
                <Check className="size-2.5" strokeWidth={3} />
              ) : (
                <>
                  <span
                    className="absolute inline-flex size-full animate-ping rounded-full opacity-40 motion-reduce:hidden"
                    style={{ backgroundColor: BRAND.gold }}
                  />
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: BRAND.gold }}
                  />
                </>
              )}
            </span>
            <span
              className={cn(
                "text-[0.8rem] leading-none",
                r.done ? "text-(--att-black)/60" : "text-(--att-black)",
              )}
            >
              {r.label}
            </span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

function FieldScreen({ shown }: { shown: boolean }) {
  return (
    <Window title="Site visit" status="Recording">
      <div
        className="relative aspect-[16/11] overflow-hidden rounded-[10px]"
        style={{
          background: `radial-gradient(120% 90% at 30% 20%, ${BRAND.moss} 0%, #22331A 55%, #16200F 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(rgb(244 242 234 / 0.25) 1px, transparent 1px), linear-gradient(90deg, rgb(244 242 234 / 0.25) 1px, transparent 1px)",
            backgroundSize: "33.333% 33.333%",
          }}
        />
        {[
          "left-2.5 top-2.5 border-l border-t",
          "right-2.5 top-2.5 border-r border-t",
          "left-2.5 bottom-2.5 border-l border-b",
          "right-2.5 bottom-2.5 border-r border-b",
        ].map((c) => (
          <span
            key={c}
            className={cn("absolute size-3", c)}
            style={{ borderColor: BRAND.cream }}
          />
        ))}
        <span
          className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: BRAND.gold }}
        />
        <span
          className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border motion-safe:animate-ping"
          style={{ borderColor: BRAND.gold, opacity: 0.5 }}
        />
        <span className="att-mono absolute bottom-3 left-7 text-[0.58rem] text-(--att-black)/85">
          1.2921° S, 36.8219° E
        </span>
        <span className="att-mono absolute top-3 right-7 text-[0.58rem] text-(--att-black)/85">
          14:32 EAT
        </span>
      </div>
      <div className="flex gap-1.5">
        {["12 photos", "2 videos"].map((t) => (
          <span
            key={t}
            className="rounded-full px-3 py-1.5 text-[0.72rem] leading-none whitespace-nowrap text-(--att-black)/75"
            style={{ backgroundColor: "rgb(244 242 234 / 0.06)" }}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className={caption}>Upload</span>
          <span
            className="text-[0.72rem] leading-none"
            style={{ color: BRAND.sage }}
          >
            14 of 14
          </span>
        </div>
        <Bar value={100} shown={shown} delay={700} />
      </div>
    </Window>
  );
}

function ReportScreen({ shown }: { shown: boolean }) {
  const ratings = [
    { label: "Work quality", score: "4.5", value: 90 },
    { label: "Safety compliance", score: "4.0", value: 80 },
  ];
  return (
    <Window title="Report" status="Delivered">
      {ratings.map((r, i) => (
        <div key={r.label} className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[0.8rem] leading-none text-(--att-black)/85">
              {r.label}
            </span>
            <span className="att-mono text-[0.78rem] leading-none text-(--att-black)">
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
          <span className="h-1.5 w-full rounded-full bg-(--att-line)" />
          <span className="h-1.5 w-[82%] rounded-full bg-(--att-line)" />
          <span className="h-1.5 w-[58%] rounded-full bg-(--att-line)" />
        </div>
      </div>
      <div
        className="mt-auto flex items-center justify-between rounded-[10px] px-3 py-3"
        style={{ backgroundColor: "rgb(196 154 54 / 0.14)" }}
      >
        <span
          className="text-[0.78rem] leading-none font-medium"
          style={{ color: BRAND.gold }}
        >
          Verified evidence
        </span>
        <Check
          className="size-3.5"
          strokeWidth={2.5}
          style={{ color: BRAND.gold }}
        />
      </div>
    </Window>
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
      aria-label="Verification request flow: request, coordination, field verification, reporting"
      className={cn(
        "relative isolate overflow-hidden rounded-sm p-[clamp(0.875rem,2vw,1.5rem)] pt-[clamp(1.5rem,3vw,2.25rem)]",
        className,
      )}
      style={PANEL}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/3 -left-1/4 -z-10 h-[90%] w-[70%] rounded-full opacity-40 blur-3xl"
        style={{
          background: `radial-gradient(closest-side, ${BRAND.moss}, transparent)`,
        }}
      />

      <div className="mb-[clamp(1.5rem,3vw,2.5rem)] flex items-baseline justify-between gap-6 px-[clamp(0.25rem,1vw,0.75rem)]">
        <p className="text-[0.9rem] leading-none font-medium text-(--att-black)/90">
          Request to report
        </p>
        <p className="hidden text-[0.8rem] leading-none text-(--att-black)/45 sm:block">
          Four stages, three roles
        </p>
      </div>

      <ol className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((s, i) => {
          const last = i === STAGES.length - 1;
          return (
            <li key={s.title} className="flex min-w-0 flex-col">
              <div className="mb-5 flex items-center gap-3 px-[clamp(0.25rem,1vw,0.75rem)]">
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full transition-colors duration-700",
                    EASE,
                  )}
                  style={{
                    backgroundColor: shown ? BRAND.gold : "transparent",
                    border: `1px solid ${BRAND.gold}`,
                    transitionDelay: `${i * 380}ms`,
                  }}
                />
                {!last && (
                  <span className="relative hidden h-px flex-1 overflow-hidden bg-(--att-line) lg:block">
                    <span
                      className={cn(
                        "absolute inset-0 origin-left transition-transform duration-1000",
                        EASE,
                      )}
                      style={{
                        backgroundColor: BRAND.gold,
                        transform: shown ? "scaleX(1)" : "scaleX(0)",
                        transitionDelay: `${i * 380 + 200}ms`,
                      }}
                    />
                  </span>
                )}
              </div>

              <div className="px-[clamp(0.25rem,1vw,0.75rem)]">
                <p className="mb-3 flex items-baseline gap-2 text-[0.78rem] leading-none">
                  <span className="att-mono" style={{ color: BRAND.gold }}>
                    {pad(i + 1)}
                  </span>
                  <span className="text-(--att-black)/45">{s.role}</span>
                </p>
                <h4 className="att-heading text-[clamp(1.25rem,1rem+0.7vw,1.6rem)]! leading-[1.08]! font-medium! tracking-[-0.02em]! text-(--att-black)">
                  {s.title}
                </h4>
                <p className="att-body mt-2.5 mb-6 max-w-[28ch] text-[0.86rem]! leading-snug! text-(--att-black)/55! sm:min-h-[4.1em]">
                  {s.line}
                </p>
              </div>

              <div
                className={cn(
                  "min-h-[20rem] flex-1 transition-[opacity,transform] duration-1000",
                  EASE,
                )}
                style={{
                  opacity: shown ? 1 : 0,
                  transform: shown ? "none" : "translateY(14px)",
                  transitionDelay: `${i * 380 + 150}ms`,
                }}
              >
                {i === 0 && <RequestScreen />}
                {i === 1 && <CoordinationScreen shown={shown} />}
                {i === 2 && <FieldScreen shown={shown} />}
                {i === 3 && <ReportScreen shown={shown} />}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
