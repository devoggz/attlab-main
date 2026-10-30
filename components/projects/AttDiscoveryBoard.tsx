"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Bell,
  Building2,
  CalendarHeart,
  Cctv,
  Coins,
  Eye,
  FileText,
  Handshake,
  HardHat,
  MapPin,
  MapPinned,
  MessageSquare,
  ShieldCheck,
  Store,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type {
  DiscoveryCategory,
  DiscoveryConcern,
  DiscoveryIcon,
  DiscoveryInsight,
  DiscoverySource,
  DiscoveryStat,
  ProjectDiscovery,
  ProjectImage,
} from "@/types/project";

/* ── Brand ────────────────────────────────────────────────────────────────
   GRUTH's confirmed greens, used for the dark panels. A panel re-points the
   site's own tokens (--att-black, --att-line …) so everything inside it
   keeps using the same classes as the rest of the page.                   */

export const BRAND = {
  forest: "#1B2812",
  moss: "#3F5A24",
  gold: "#C49A36",
  sage: "#C9D6A8",
  cream: "#F4F2EA",
} as const;

export const DARK_PANEL = {
  backgroundColor: BRAND.forest,
  color: BRAND.cream,
  "--att-black": BRAND.cream,
  "--att-ink": "#D8D4C8",
  "--att-line": "rgb(244 242 234 / 0.16)",
  "--att-signal": BRAND.gold,
} as CSSProperties;

export const ICONS: Record<DiscoveryIcon, LucideIcon> = {
  eye: Eye,
  pin: MapPin,
  shield: ShieldCheck,
  users: Users,
  handshake: Handshake,
  hardhat: HardHat,
  store: Store,
  building: Building2,
  land: MapPinned,
  trend: TrendingUp,
  coins: Coins,
  camera: Cctv,
  calendar: CalendarHeart,
  bell: Bell,
  file: FileText,
  message: MessageSquare,
};

/* ── Motion ───────────────────────────────────────────────────────────────
   One quiet language, shared with the rest of the case study: long soft
   landings (expo / quint), small travel, nothing that bounces. Everything
   plays once when it scrolls into view. With reduced motion, or before the
   page hydrates, everything simply shows its final state.                 */

export const EASE = "ease-(--att-ease-out-quint)";
export const EXPO = "var(--att-ease-out-expo)";
export const APPLE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const pad = (n: number) => String(n).padStart(2, "0");

/** True once `ref` has scrolled into view. Starts true so nothing is hidden
    without JavaScript; hides, then reveals, only when motion is allowed. */
export function useReveal<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || typeof IntersectionObserver === "undefined")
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

/** Counts from its current value to `target` (ease-out quint) once `run`. */
export function useCount(target: number, run: boolean, delay = 0, duration = 1500) {
  const [n, setN] = useState(target);
  const cur = useRef(target);

  useEffect(() => {
    let raf = 0;

    if (prefersReduced()) {
      raf = requestAnimationFrame(() => {
        cur.current = target;
        setN(target);
      });
      return () => cancelAnimationFrame(raf);
    }

    if (!run) {
      raf = requestAnimationFrame(() => {
        cur.current = 0;
        setN(0);
      });
      return () => cancelAnimationFrame(raf);
    }

    const from = cur.current;
    if (from === target) return;

    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now + delay;
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const v = Math.round(from + (target - from) * (1 - (1 - t) ** 5));
      cur.current = v;
      setN(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, delay, duration]);

  return n;
}

export function Count({
  to,
  run,
  delay,
  duration,
  suffix = "",
}: {
  to: number;
  run: boolean;
  delay?: number;
  duration?: number;
  suffix?: string;
}) {
  const n = useCount(to, run, delay, duration);
  return (
    <>
      <span aria-hidden="true">
        {n}
        {suffix}
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </>
  );
}

/** Soft fade-up with a small per-item delay. Instant when hiding. */
export const rise = (shown: boolean, i = 0, ms = 900): CSSProperties =>
  shown
    ? {
        opacity: 1,
        transform: "none",
        transition: `opacity ${ms}ms ${EXPO} ${i * 70}ms, transform ${ms}ms ${EXPO} ${i * 70}ms`,
      }
    : {
        opacity: 0,
        transform: "translate3d(0, 14px, 0)",
        transition: "none",
      };

export function splitLead(text: string) {
  const t = text.trim();
  const cut = t.search(/[.!?](\s|$)/);
  return cut >= 0
    ? { lead: t.slice(0, cut + 1), rest: t.slice(cut + 1).trim() }
    : { lead: t, rest: "" };
}

/* Same anatomy as the colour and type sections: a figure, then a caption row. */
function Caption({ text, n }: { text: string; n: number }) {
  return (
    <figcaption className="mt-3 flex items-start justify-between gap-4">
      <p className="min-w-0 text-[0.9rem] leading-snug">{text}</p>
      <p className="att-index shrink-0">{pad(n)}</p>
    </figcaption>
  );
}

/** Round disc with a line icon — the brand's way of marking a point. */
export function Disc({
  icon,
  size = 40,
  className,
}: {
  icon?: DiscoveryIcon;
  size?: number;
  className?: string;
}) {
  const Icon = icon ? ICONS[icon] : null;
  if (!Icon) return null;
  return (
    <span
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center rounded-full", className)}
      style={{
        width: size,
        height: size,
        backgroundColor: BRAND.moss,
        color: BRAND.cream,
      }}
    >
      <Icon size={Math.round(size * 0.46)} strokeWidth={1.6} />
    </span>
  );
}

/* A photo that never leaves a hole: if the file is missing it falls back to
   a brand-green tile with the category icon. The shield stops drag and save. */
function Photo({
  image,
  icon,
  sizes,
  quality = 75,
  priority = false,
  className,
}: {
  image?: ProjectImage;
  icon?: DiscoveryIcon;
  sizes: string;
  quality?: 75 | 85 | 90;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const Icon = icon ? ICONS[icon] : null;

  useEffect(() => {
    /* An error that fired before hydration is never seen by onError. */
    const raf = requestAnimationFrame(() => {
      const el = ref.current;
      if (el && el.complete && el.naturalWidth === 0) setFailed(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const showImage = image && !failed;
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        background: `linear-gradient(140deg, ${BRAND.moss}, ${BRAND.forest})`,
      }}
    >
      {showImage ? (
        <Image
          ref={ref}
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          draggable={false}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover transition-[scale] duration-[1400ms] select-none group-hover:scale-[1.045]",
            APPLE,
          )}
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      ) : (
        Icon && (
          <Icon
            aria-hidden="true"
            strokeWidth={1}
            className="absolute top-1/2 left-1/2 size-1/4 -translate-x-1/2 -translate-y-1/2 opacity-25"
            style={{ color: BRAND.cream }}
          />
        )
      )}
      <span aria-hidden="true" className="absolute inset-0" />
    </div>
  );
}

/* ── 00 Header: the photo, and the research in three numbers ─────────── */

function Header({
  hero,
  stats,
}: {
  hero?: ProjectDiscovery["hero"];
  stats?: DiscoveryStat[];
}) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.35);
  if (!hero && !(stats && stats.length)) return null;

  return (
    <div className="grid gap-3 md:grid-cols-12" ref={ref}>
      {hero && (
        <figure
          className={cn(
            "group relative overflow-hidden rounded-sm",
            stats?.length ? "md:col-span-7" : "md:col-span-12",
          )}
          style={rise(shown, 0, 1100)}
        >
          <Photo
            image={hero.image}
            icon="eye"
            sizes="(min-width: 768px) 45vw, 100vw"
            quality={85}
            className="aspect-4/3 size-full md:aspect-auto md:min-h-full"
          />
          {hero.overlay && hero.overlay.length > 0 && (
            <p
              className="att-mono pointer-events-none absolute top-4 left-4 text-[0.66rem]! leading-relaxed! tracking-[0.14em] uppercase md:top-5 md:left-5"
              style={{ color: BRAND.cream, textShadow: "0 1px 8px rgb(0 0 0 / 0.45)" }}
            >
              {hero.overlay.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          )}
        </figure>
      )}

      {stats && stats.length > 0 && (
        <dl
          className={cn(
            "att-surface-card flex flex-col rounded-sm p-5 md:p-6",
            hero ? "md:col-span-5" : "md:col-span-12",
          )}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "py-4 first:pt-0 last:pb-0",
                i > 0 && "border-t border-(--att-line)",
              )}
              style={rise(shown, i + 1)}
            >
              <dt className="att-label text-[0.62rem]!">{s.label}</dt>
              <dd className="mt-2 flex items-baseline gap-3">
                <span className="att-heading text-[clamp(var(--att-fs-4),1.4rem+2vw,var(--att-fs-6))]! leading-none! font-medium! tracking-[-0.04em]! tabular-nums">
                  <Count to={s.value} run={shown} delay={i * 140} />
                </span>
                {s.note && (
                  <span className="att-body text-[0.8rem]! leading-snug! text-(--att-black)/60!">
                    {s.note}
                  </span>
                )}
              </dd>
              {s.detail && (
                <p className="att-body mt-2 text-[0.72rem]! leading-snug! text-(--att-black)/45!">
                  {s.detail}
                </p>
              )}
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/* ── 01 The big picture ──────────────────────────────────────────────────
   Contour lines, like a survey map, draw themselves in behind the words.  */

const CONTOURS = Array.from({ length: 9 }, (_, i) => {
  const r = 34 + i * 38;
  const s = i * 0.7;
  const pts = Array.from({ length: 72 }, (_, k) => {
    const a = (k / 72) * Math.PI * 2;
    const wob =
      1 + 0.11 * Math.sin(3 * a + s) + 0.07 * Math.sin(5 * a + 2 * s + 1.3);
    return `${(520 + Math.cos(a) * r * wob * 1.35).toFixed(1)} ${(210 + Math.sin(a) * r * wob).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
});

function BigPicture({
  data,
}: {
  data: NonNullable<ProjectDiscovery["bigPicture"]>;
}) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const note = data.note ? splitLead(data.note) : null;

  return (
    <div
      ref={ref}
      className="relative isolate overflow-hidden rounded-sm p-[clamp(1.75rem,4.5vw,3.25rem)]"
      style={DARK_PANEL}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 800 420"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 size-full"
      >
        {CONTOURS.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            fill="none"
            stroke="rgb(244 242 234 / 0.075)"
            strokeWidth={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: shown ? 0 : 1,
              transition: shown
                ? `stroke-dashoffset 2600ms ${EXPO} ${i * 140}ms`
                : "none",
            }}
          />
        ))}
      </svg>

      <div className="flex flex-col gap-(--att-sp-md)">
        {data.kicker && (
          <p data-fx="text" className="att-eyebrow text-(--att-ink)!">
            {data.kicker}
          </p>
        )}
        <h3
          data-fx="text"
          className="att-heading max-w-[12em] text-[clamp(var(--att-fs-3),1.2rem+3vw,var(--att-fs-5))]! leading-[1.04]! tracking-[-0.035em]! text-balance"
        >
          <span className="text-(--att-black)">{data.lead}</span>
          <br />
          <span style={{ color: BRAND.sage }}>{data.emphasis}</span>
        </h3>
        {note && (
          <p
            data-fx="text"
            className="att-body max-w-[30em] text-[clamp(1rem,0.92rem+0.4vw,1.15rem)]! leading-[1.618]!"
          >
            <span className="text-(--att-black)/90">{note.lead}</span>
            {note.rest && (
              <span className="text-(--att-black)/65"> {note.rest}</span>
            )}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── 02 Key insights ─────────────────────────────────────────────────────
   Four raised cards, each with the voice behind it. The one with a number
   in it counts up.                                                        */

function InsightCard({ item, n }: { item: DiscoveryInsight; n: number }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.6);
  const { figure } = item;

  return (
    <li className="att-surface-card flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)] rounded-sm p-[clamp(1.5rem,2.4vw,2.25rem)]">
      <div className="flex items-start justify-between gap-4">
        <Disc icon={item.icon} size={44} />
        {figure ? (
          <div ref={ref} className="text-right">
            <p className="att-heading text-[clamp(var(--att-fs-3),1.2rem+1.6vw,var(--att-fs-5))]! leading-none! font-medium! tracking-[-0.04em]! tabular-nums">
              <Count to={figure.value} run={shown} duration={1400} />
              {figure.unit && (
                <span className="att-mono ml-1.5 align-baseline text-[0.7rem]! tracking-[0.08em] uppercase opacity-60">
                  {figure.unit}
                </span>
              )}
            </p>
            <p className="att-label mt-2 text-[0.62rem]!">{figure.label}</p>
          </div>
        ) : (
          <span className="att-index block text-(--att-signal)">{pad(n)}</span>
        )}
      </div>

      <div>
        <p className="att-heading text-(length:--att-fs-1)! leading-snug! font-medium! text-(--att-black)">
          {item.title}
        </p>
        <p
          className="att-body mt-[0.618em] text-[0.95rem]! text-(--att-black)/60!"
          style={{ lineHeight: 1.618 }}
        >
          {item.text}
        </p>
      </div>

      {item.quote && (
        <blockquote className="mt-auto border-l-2 border-(--att-signal) pl-4">
          <p className="att-body text-[0.95rem]! leading-snug! text-(--att-black)/85! italic">
            {item.quote}
          </p>
          {item.source && (
            <footer className="att-label mt-2.5 text-[0.62rem]!">
              {item.source}
            </footer>
          )}
        </blockquote>
      )}
    </li>
  );
}

/* ── 03 Top client concerns ──────────────────────────────────────────────
   A ring and five bars. They fill and count up on arrival; hover or focus a
   row and the ring follows it while the others recede.                    */

const RING_R = 62;
const RING_C = 2 * Math.PI * RING_R;

function Concerns({ items }: { items: DiscoveryConcern[] }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  const big = useCount(current.value, shown, 0, 1100);

  return (
    <div
      ref={ref}
      className="flex h-full flex-col gap-(--att-sp-md) rounded-sm p-5 md:p-6"
      style={DARK_PANEL}
    >
      <p className="att-label text-[0.62rem]!">Top client concerns</p>

      <div className="relative mx-auto aspect-square w-full max-w-44">
        <svg
          viewBox="0 0 160 160"
          aria-hidden="true"
          className="size-full -rotate-90"
        >
          <circle
            cx="80"
            cy="80"
            r={RING_R}
            fill="none"
            stroke="rgb(244 242 234 / 0.14)"
            strokeWidth="11"
          />
          <circle
            cx="80"
            cy="80"
            r={RING_R}
            fill="none"
            stroke={BRAND.sage}
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            strokeDashoffset={
              shown ? RING_C * (1 - current.value / 100) : RING_C
            }
            style={{
              transition: shown
                ? `stroke-dashoffset 1400ms ${EXPO}`
                : "none",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p
            aria-hidden="true"
            className="att-heading text-[2.1rem]! leading-none! font-medium! tracking-[-0.04em]! tabular-nums"
          >
            {big}
            <span style={{ color: BRAND.sage }}>%</span>
          </p>
          <p
            key={current.label}
            className="att-fade-up att-body mt-1.5 text-[0.66rem]! leading-tight! text-(--att-black)/70!"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            <span className="sr-only">{current.value}% </span>
            {current.label}
          </p>
        </div>
      </div>

      <ul className="flex flex-col" onMouseLeave={() => setActive(0)}>
        {items.map((c, i) => {
          const on = i === active;
          return (
            <li
              key={c.label}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(0)}
              onClick={() => setActive(i)}
              className={cn(
                "border-t border-(--att-line) py-2.5 outline-offset-2",
                "transition-opacity duration-500",
                EASE,
                "focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                "motion-reduce:transition-none",
                !on && "opacity-50",
              )}
            >
              <div style={rise(shown, i, 800)}>
                <div className="flex items-baseline gap-3">
                  <span className="att-mono w-10 shrink-0 text-[0.8rem]! tabular-nums">
                    <Count
                      to={c.value}
                      run={shown}
                      delay={250 + i * 110}
                      duration={1500}
                      suffix="%"
                    />
                  </span>
                  <span className="att-body text-[0.82rem]! leading-snug! text-(--att-black)!">
                    {c.label}
                  </span>
                </div>
                <div className="mt-2 ml-[calc(2.5rem+0.75rem)] h-0.5 overflow-hidden rounded-full bg-(--att-black)/12">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${c.value}%`,
                      backgroundColor: on ? BRAND.sage : "var(--att-black)",
                      transformOrigin: "left center",
                      transform: shown ? "scaleX(1)" : "scaleX(0)",
                      transition: shown
                        ? `transform 1500ms ${EXPO} ${250 + i * 110}ms, background-color 400ms ease`
                        : "none",
                    }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── 04 Where we listened ────────────────────────────────────────────────
   A real outline of Kenya (Natural Earth, public domain) that draws itself,
   then drops a pin on each place. Positions are projected from latitude and
   longitude, so the dots are where the places really are.                */

export const MAP = { w: 475.2, h: 589.6 };
export const KENYA_PATH =
  "M398.9 427.8L397.0 428.3L398.0 425.3L403.7 421.5L406.0 422.4L406.4 423.2L406.3 424.0L405.3 424.8L398.9 427.8ZM30.2 367.7L30.0 358.8L31.3 336.3L31.1 316.5L32.2 306.6L37.1 300.3L39.4 295.7L41.0 289.3L43.6 284.1L49.4 279.9L50.4 277.6L56.6 270.5L60.3 261.4L63.0 258.3L66.5 255.5L69.0 254.0L73.0 252.5L76.2 251.6L76.7 250.9L77.0 249.4L75.9 243.8L77.3 241.9L79.5 238.2L81.9 234.7L84.1 232.4L85.4 230.1L86.0 226.2L86.1 223.4L86.0 218.8L85.3 208.4L82.7 199.6L81.1 189.9L82.3 186.7L80.2 180.9L79.2 180.6L77.6 179.4L75.4 174.0L73.8 169.1L72.8 167.8L65.8 163.5L62.4 153.4L58.5 151.1L56.4 141.0L56.0 138.1L58.2 128.1L58.0 125.8L55.6 123.6L49.1 121.5L43.8 117.3L44.5 115.9L44.9 114.4L42.1 113.4L34.0 96.1L44.4 85.8L55.0 75.3L68.5 62.1L80.9 49.9L91.6 39.4L101.2 30.0L100.9 31.8L101.0 34.2L102.2 35.6L104.1 36.6L106.9 35.6L109.2 34.1L111.6 33.8L125.9 37.7L128.4 41.1L128.2 44.8L128.8 47.4L127.7 50.1L126.5 58.2L126.9 65.6L131.2 71.1L135.0 75.4L138.1 81.4L140.3 83.3L143.5 84.2L153.3 84.5L168.0 84.9L182.0 85.2L183.3 85.4L186.3 86.2L199.2 94.4L211.1 101.8L221.1 108.3L230.9 114.6L240.3 120.8L247.7 125.9L254.9 127.4L266.7 128.1L274.8 128.4L282.3 130.5L293.5 132.5L301.9 133.6L306.9 134.7L320.9 135.9L323.2 135.2L329.4 129.6L336.3 120.4L339.0 115.3L347.9 110.3L363.6 103.3L374.7 98.4L387.0 93.4L392.6 97.7L400.3 104.6L403.7 108.0L406.5 109.5L410.7 110.5L415.8 110.6L418.6 110.4L424.3 109.5L437.6 108.7L445.2 108.8L438.8 117.9L431.1 128.9L417.0 149.1L406.2 159.8L398.1 167.8L397.4 169.2L397.4 178.2L397.5 200.1L397.6 243.9L397.8 287.8L398.0 331.6L398.1 353.5L398.1 360.9L405.2 370.1L412.2 379.1L421.4 391.0L426.3 397.4L427.2 399.5L426.9 403.8L419.3 412.7L413.1 416.7L404.8 418.7L402.3 418.3L399.0 417.0L397.7 419.2L396.7 422.5L394.9 421.8L393.5 420.8L394.3 426.7L395.2 429.7L393.9 433.6L389.8 437.1L389.5 440.0L380.7 447.7L368.2 448.5L361.7 452.3L358.8 455.4L356.5 462.2L357.3 472.6L353.9 480.6L353.2 484.6L346.8 489.8L343.9 494.6L341.8 499.5L340.0 501.6L337.8 512.5L334.8 519.1L334.0 521.3L333.2 523.2L330.9 527.1L329.4 529.8L328.3 531.5L320.7 548.5L314.8 556.1L310.2 555.2L307.1 558.2L306.7 559.6L305.1 558.8L301.2 556.0L293.2 550.3L285.2 544.5L277.3 538.8L269.3 533.0L261.3 527.3L253.3 521.5L245.3 515.8L237.3 510.0L232.7 506.7L230.6 504.7L229.0 500.7L228.2 499.7L226.0 498.5L223.5 498.2L222.8 497.4L222.9 495.5L223.7 492.8L226.7 487.5L227.0 484.4L226.4 480.9L225.5 475.2L224.7 474.0L219.4 471.0L208.3 464.8L197.2 458.6L186.1 452.4L175.1 446.3L164.0 440.1L152.9 433.9L141.8 427.7L130.7 421.5L119.6 415.3L108.5 409.1L97.5 402.9L86.4 396.7L75.3 390.6L64.2 384.4L53.1 378.2L42.0 372.0L37.9 369.7L34.1 367.7L30.2 367.7Z";

/* x, y in map units; label offset and side per place. */
export const PLACES: Record<
  string,
  { x: number; y: number; dx: number; dy: number; end?: boolean; leader?: boolean }
> = {
  Eldoret: { x: 101.2, y: 288.9, dx: -12, dy: 4, end: true },
  Nakuru: { x: 143.4, y: 331.4, dx: 12, dy: 4 },
  Kisumu: { x: 75.1, y: 320.4, dx: -12, dy: 4, end: true },
  Kiambu: { x: 182.7, y: 376.5, dx: 24, dy: -14, leader: true },
  Nairobi: { x: 181.9, y: 382.8, dx: -12, dy: 4, end: true },
  Machakos: { x: 204.9, y: 394.5, dx: 18, dy: 16, leader: true },
  Mombasa: { x: 329.9, y: 525.9, dx: 12, dy: 4 },
};

function KenyaMap({ places }: { places: string[] }) {
  const [ref, shown] = useReveal<SVGSVGElement>(0.35);
  const [hot, setHot] = useState<string | null>(null);
  const found = places.filter((p) => PLACES[p]);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${MAP.w} ${MAP.h}`}
      role="img"
      aria-label={`Map of Kenya: ${places.join(", ")}`}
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
        const pop: CSSProperties = {
          transformBox: "fill-box",
          transformOrigin: "center",
          transform: shown ? "scale(1)" : "scale(0)",
          transition: shown
            ? `transform 900ms ${EXPO} ${delay}ms`
            : "none",
        };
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
                style={{ opacity: shown ? 1 : 0, transition: `opacity 700ms ease ${delay}ms` }}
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
  );
}

function Listening({
  locations,
  sources,
}: {
  locations?: string[];
  sources?: DiscoverySource[];
}) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.35);
  const hasMap = !!locations?.length;

  return (
    <div className="flex h-full flex-col gap-3" ref={ref}>
      {hasMap && (
        <div className="att-surface-card flex flex-1 flex-col rounded-sm p-5 md:p-6">
          <p className="att-label text-[0.62rem]!">Research locations</p>
          <div className="mt-3 flex flex-1 items-center justify-center">
            <KenyaMap places={locations!} />
          </div>
        </div>
      )}

      {sources && sources.length > 0 && (
        <div className="att-surface-card rounded-sm p-5 md:p-6">
          <p className="att-label text-[0.62rem]!">Insights shaped by</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">
            {sources.map((s, i) => (
              <li
                key={s.label}
                className="flex items-start gap-3"
                style={rise(shown, i, 800)}
              >
                <Disc icon={s.icon} size={34} />
                <span className="min-w-0">
                  <span className="att-body block text-[0.85rem]! leading-snug! text-(--att-black)!">
                    {s.label}
                  </span>
                  {s.note && (
                    <span className="att-body mt-0.5 block text-[0.72rem]! leading-snug! text-(--att-black)/50!">
                      {s.note}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ── 05 Verification categories ──────────────────────────────────────────
   Every category gets a photograph and a brand disc. The first leads, laid
   across the full width; the other six sit three to a row.                */

/** Column spans for the category grid. The lead card runs full width; the rest
    sit in threes when they divide evenly, otherwise in pairs (an odd one out
    spans the row), so the last row is never left with a gap. */
function categorySpan(i: number, total: number) {
  if (i === 0) return "sm:col-span-2 md:col-span-12";
  const rest = total - 1;
  if (rest % 3 === 0) return "md:col-span-4";
  const orphan = rest % 2 === 1 && i === total - 1;
  return orphan ? "sm:col-span-2 md:col-span-12" : "md:col-span-6";
}

function CategoryCard({
  item,
  index,
  span,
}: {
  item: DiscoveryCategory;
  index: number;
  span: string;
}) {
  const hero = index === 0;
  const wide = span.includes("md:col-span-6");
  return (
    <li className={cn("min-h-0", span)}>
      <div
        className={cn(
          "att-surface-card group flex size-full flex-col overflow-hidden rounded-sm",
          hero && "md:grid md:grid-cols-5",
        )}
      >
        <div className={cn("relative", hero && "md:col-span-3")}>
          <Photo
            image={item.image}
            icon={item.icon}
            sizes={
              hero
                ? "(min-width: 768px) 45vw, 100vw"
                : wide
                  ? "(min-width: 768px) 36vw, 50vw"
                  : "(min-width: 768px) 24vw, 50vw"
            }
            className={cn(
              "aspect-4/3 w-full",
              hero && "md:aspect-auto md:h-full md:min-h-72",
            )}
          />
          <Disc
            icon={item.icon}
            size={42}
            className={cn(
              "absolute bottom-0 left-4 translate-y-1/2",
              hero && "md:top-auto md:right-0 md:bottom-6 md:left-auto md:translate-x-1/2 md:translate-y-0",
            )}
          />
        </div>

        <div
          className={cn(
            "flex flex-col gap-2 px-4 pb-5 md:px-5",
            item.icon ? "pt-8" : "pt-5",
            hero && "justify-center md:col-span-2 md:p-8",
          )}
        >
          {item.optional && (
            <div className="flex items-center justify-end">
              <span className="att-mono rounded-full border border-(--att-line) px-2.5 py-1 text-[0.6rem]! tracking-[0.08em] uppercase">
                Optional
              </span>
            </div>
          )}
          <p
            className={cn(
              "att-heading leading-tight! font-medium! text-(--att-black)",
              hero ? "text-[clamp(1.25rem,2vw,1.75rem)]!" : "text-[1.05rem]!",
            )}
          >
            {item.title}
          </p>
          {item.tags && item.tags.length > 0 ? (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <li
                  key={t}
                  className="att-mono rounded-full border border-(--att-line) px-2.5 py-1 text-[0.62rem]! tracking-[0.06em] uppercase"
                >
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            item.text && (
              <p className="att-body text-[0.85rem]! leading-snug! text-(--att-black)/60!">
                {item.text}
              </p>
            )
          )}
        </div>
      </div>
    </li>
  );
}

/**
 * The whole Discovery section, drawn from data: the research in numbers, the
 * big picture, key insights, client concerns, a map of where we listened and
 * the seven verification categories.
 */
export function AttDiscoveryBoard({
  discovery,
  className,
}: {
  discovery: ProjectDiscovery;
  className?: string;
}) {
  const {
    intro,
    hero,
    stats,
    bigPicture,
    insights,
    concerns,
    locations,
    sources,
    categories,
    closing,
  } = discovery;

  const introText = intro ? splitLead(intro) : null;
  const catBody = categories?.body ? splitLead(categories.body) : null;

  let n = 1;
  return (
    <div
      className={cn("flex flex-col gap-14 lg:gap-(--att-sp-xl)", className)}
    >
      {(introText || hero || (stats && stats.length > 0)) && (
        <div className="flex flex-col gap-(--att-sp-lg)">
          {introText && (
            <p
              data-fx="text"
              className="att-body max-w-[36em] text-[clamp(1.0625rem,0.95rem+0.55vw,1.3rem)]! leading-[1.618]!"
            >
              <span className="text-(--att-black)/90">{introText.lead}</span>
              {introText.rest && (
                <span className="text-(--att-black)/55"> {introText.rest}</span>
              )}
            </p>
          )}
          <Header hero={hero} stats={stats} />
        </div>
      )}

      {bigPicture && <BigPicture data={bigPicture} />}

      {insights && insights.length > 0 && (
        <figure>
          <ol data-fx="stagger" className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {insights.map((item, i) => (
              <InsightCard key={item.title} item={item} n={i + 1} />
            ))}
          </ol>
          <Caption text="Key insights" n={n++} />
        </figure>
      )}

      {((concerns && concerns.length > 0) ||
        (locations && locations.length > 0) ||
        (sources && sources.length > 0)) && (
        <figure>
          <div className="grid gap-3 md:grid-cols-12 md:items-stretch">
            {concerns && concerns.length > 0 && (
              <div className="md:col-span-5">
                <Concerns items={concerns} />
              </div>
            )}
            {((locations && locations.length > 0) ||
              (sources && sources.length > 0)) && (
              <div className={concerns?.length ? "md:col-span-7" : "md:col-span-12"}>
                <Listening locations={locations} sources={sources} />
              </div>
            )}
          </div>
          <Caption text="Concerns, and where we listened" n={n++} />
        </figure>
      )}

      {categories && categories.items.length > 0 && (
        <div className="flex flex-col gap-(--att-sp-lg)">
          <div>
            <p data-fx="text" className="att-eyebrow">
              Verification categories
            </p>
            {categories.heading && (
              <h3
                data-fx="text"
                className="att-heading mt-(--att-sp-md) max-w-[16em] text-[clamp(var(--att-fs-2),1.1rem+1.8vw,var(--att-fs-5))]! leading-[1.05]! tracking-[-0.03em]! text-balance"
              >
                {categories.heading}
              </h3>
            )}
            {catBody && (
              <p
                data-fx="text"
                className="att-body mt-(--att-sp-md) max-w-[36em] text-[clamp(1.0625rem,0.95rem+0.55vw,1.3rem)]! leading-[1.618]! lg:ml-[38.2%]"
              >
                <span className="text-(--att-black)/90">{catBody.lead}</span>
                {catBody.rest && (
                  <span className="text-(--att-black)/55"> {catBody.rest}</span>
                )}
              </p>
            )}
          </div>
          <figure>
            <ul
              data-fx="stagger"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-12 md:gap-3"
            >
              {categories.items.map((item, i) => (
                <CategoryCard
                  key={`${item.title}-${i}`}
                  item={item}
                  index={i}
                  span={categorySpan(i, categories.items.length)}
                />
              ))}
            </ul>
            <Caption text="Categories" n={n++} />
          </figure>
        </div>
      )}

      {closing && (
        <div
          data-fx="text"
          className="flex flex-wrap items-center gap-x-5 gap-y-3"
        >
          <p className="att-heading text-(length:--att-fs-1)! tracking-[0.12em]!">
            {closing.title}
          </p>
          <span
            aria-hidden="true"
            className="hidden h-px min-w-8 flex-1 bg-(--att-line) sm:block"
          />
          <p className="att-mono text-[0.62rem]! tracking-[0.16em] text-(--att-black)/55! uppercase">
            {closing.line}
          </p>
        </div>
      )}
    </div>
  );
}
