"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";
import type {
  DiscoveryCategory,
  DiscoveryConcern,
  DiscoveryInsight,
  DiscoverySource,
  ProjectDiscovery,
} from "@/types/project";

/* ── Motion ───────────────────────────────────────────────────────────────
   One quiet language, shared with the rest of the case study: long soft
   landings (expo / quint), small travel, nothing that bounces. Everything
   plays once when it scrolls into view. With reduced motion, or before the
   page hydrates, everything simply shows its final state.                 */

const EASE = "ease-(--att-ease-out-quint)";
const EXPO = "var(--att-ease-out-expo)";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pad = (n: number) => String(n).padStart(2, "0");

/** True once `ref` has scrolled into view. Starts true so nothing is hidden
    without JavaScript; hides, then reveals, only when motion is allowed. */
function useReveal<T extends HTMLElement>(threshold = 0.3) {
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
function useCount(target: number, run: boolean, delay = 0, duration = 1500) {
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

function Count({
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
const rise = (shown: boolean, i = 0, ms = 900): CSSProperties =>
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

function splitLead(text: string) {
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

/* ── 00 Numbers at a glance ───────────────────────────────────────────── */

function Stats({ items }: { items: { value: number; label: string }[] }) {
  const [ref, shown] = useReveal<HTMLDListElement>(0.4);
  if (items.length === 0) return null;

  return (
    <dl
      ref={ref}
      className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-(--att-line) py-(--att-sp-md) md:grid-cols-4"
    >
      {items.map((s, i) => (
        <div
          key={s.label}
          className="flex flex-col-reverse gap-2"
          style={rise(shown, i)}
        >
          <dt className="att-label">{s.label}</dt>
          <dd className="att-heading text-[clamp(var(--att-fs-3),1.2rem+2.4vw,var(--att-fs-6))]! leading-none! font-medium! tracking-[-0.04em]! tabular-nums">
            <Count to={s.value} run={shown} delay={i * 120} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ── 01 Key insights ─────────────────────────────────────────────────────
   Four raised cards, each with the voice behind it. The one with a number
   in it counts up.                                                        */

function InsightCard({ item, n }: { item: DiscoveryInsight; n: number }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.6);
  const { figure } = item;

  return (
    <li className="att-surface-card flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)] rounded-sm p-[clamp(1.5rem,2.4vw,2.25rem)]">
      <div className="flex items-start justify-between gap-4">
        <span className="att-index block text-(--att-signal)">{pad(n)}</span>
        {figure && (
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
          <p className="att-body text-[0.95rem]! leading-snug! text-(--att-black)/85!">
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

function Insights({ items }: { items: DiscoveryInsight[] }) {
  return (
    <ol data-fx="stagger" className="grid gap-4 md:grid-cols-2 lg:gap-6">
      {items.map((item, i) => (
        <InsightCard key={item.title} item={item} n={i + 1} />
      ))}
    </ol>
  );
}

/* ── 02 Top client concerns ──────────────────────────────────────────────
   Bars grow and the percentages count up. Hover or focus a row and the big
   number follows it; the others recede.                                   */

function Concerns({ items }: { items: DiscoveryConcern[] }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  const big = useCount(current.value, shown, 0, 1100);

  return (
    <div
      ref={ref}
      className="grid gap-(--att-sp-lg) md:grid-cols-12 md:gap-x-(--att-sp-xl)"
    >
      <div className="flex flex-col justify-end md:col-span-5">
        <p
          aria-hidden="true"
          className="att-heading text-[clamp(5rem,12vw,9.5rem)]! leading-[0.9]! font-medium! tracking-[-0.05em]! tabular-nums"
        >
          {big}
          <span className="text-(--att-signal)">%</span>
        </p>
        <p
          key={current.label}
          className="att-fade-up att-body mt-4 text-[1.0625rem]! text-(--att-black)/75!"
          style={{ "--d": "0ms" } as CSSProperties}
        >
          <span className="sr-only">{current.value}% </span>
          {current.label}
        </p>
      </div>

      <ul
        className="flex flex-col md:col-span-7"
        onMouseLeave={() => setActive(0)}
      >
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
                "border-t border-(--att-line) py-4 outline-offset-4 last:border-b",
                "transition-opacity duration-500",
                EASE,
                "focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                "motion-reduce:transition-none",
                !on && "opacity-45",
              )}
            >
              <div style={rise(shown, i, 800)}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="att-body text-[1rem]! text-(--att-black)!">
                    {c.label}
                  </p>
                  <p className="att-mono shrink-0 text-[0.8rem]! tabular-nums">
                    <Count
                      to={c.value}
                      run={shown}
                      delay={250 + i * 110}
                      duration={1500}
                      suffix="%"
                    />
                  </p>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-(--att-black)/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${c.value}%`,
                      backgroundColor: on
                        ? "var(--att-signal)"
                        : "var(--att-black)",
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

/* ── 03 Research footprint ───────────────────────────────────────────── */

function Research({
  locations,
  sources,
}: {
  locations?: string[];
  sources?: DiscoverySource[];
}) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.35);

  return (
    <div
      ref={ref}
      className="grid gap-(--att-sp-lg) md:grid-cols-12 md:gap-x-(--att-sp-xl)"
    >
      {locations && locations.length > 0 && (
        <div className="md:col-span-6">
          <p className="att-label mb-(--att-sp-sm)">Research locations</p>
          <ul className="flex flex-wrap gap-2">
            {locations.map((place, i) => (
              <li
                key={place}
                style={rise(shown, i, 800)}
                className="att-mono inline-flex items-center gap-2 rounded-full border border-(--att-line) px-3.5 py-2 text-[0.72rem]! tracking-[0.08em] uppercase"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 bg-(--att-signal)"
                />
                {place}
              </li>
            ))}
          </ul>
        </div>
      )}

      {sources && sources.length > 0 && (
        <div className="md:col-span-6">
          <p className="att-label mb-(--att-sp-sm)">Insights shaped by</p>
          <ol className="divide-y divide-(--att-line) border-y border-(--att-line)">
            {sources.map((s, i) => (
              <li
                key={s.label}
                style={rise(shown, i + 2, 800)}
                className="flex items-baseline justify-between gap-(--att-sp-md) py-3"
              >
                <span className="flex items-baseline gap-(--att-sp-md)">
                  <span className="att-index shrink-0">{pad(i + 1)}</span>
                  <span className="att-body text-[0.95rem]! text-(--att-black)!">
                    {s.label}
                  </span>
                </span>
                {s.note && (
                  <span className="att-label shrink-0 text-[0.62rem]!">
                    {s.note}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/* ── 04 Verification categories ──────────────────────────────────────────
   Bento, like the palette: the first category leads. Class names are
   written out in full so Tailwind can see them.                           */

const LAYOUT: Record<number, string[]> = {
  7: [
    "sm:col-span-2 md:col-span-6 md:row-span-2",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-6",
    "md:col-span-6",
  ],
};

function CategoryTile({
  item,
  index,
  slot,
}: {
  item: DiscoveryCategory;
  index: number;
  slot: string;
}) {
  const hero = index === 0;
  return (
    <li className={cn("min-h-0", slot)}>
      <div className="att-surface-card relative flex size-full min-h-48 flex-col justify-between gap-6 rounded-sm p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="att-index text-(--att-signal)">{pad(index + 1)}</span>
          {item.optional && (
            <span className="att-mono rounded-full border border-(--att-line) px-2.5 py-1 text-[0.6rem]! tracking-[0.08em] uppercase">
              Optional
            </span>
          )}
        </div>

        <div>
          <p
            className={cn(
              "att-heading leading-tight! font-medium! text-(--att-black)",
              hero
                ? "text-[clamp(1.25rem,2vw,1.75rem)]!"
                : "text-[1.05rem]!",
            )}
          >
            {item.title}
          </p>

          {item.tags && item.tags.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <li
                  key={t}
                  className="att-mono rounded-full border border-(--att-line) px-2.5 py-1 text-[0.66rem]! tracking-[0.06em] uppercase"
                >
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            item.text && (
              <p className="att-body mt-2 max-w-96 text-[0.85rem]! leading-snug! text-(--att-black)/60!">
                {item.text}
              </p>
            )
          )}
        </div>
      </div>
    </li>
  );
}

function Categories({ items }: { items: DiscoveryCategory[] }) {
  const layout = LAYOUT[items.length];
  return (
    <ul
      data-fx="stagger"
      className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[minmax(12rem,auto)] md:gap-3"
    >
      {items.map((item, i) => (
        <CategoryTile
          key={`${item.title}-${i}`}
          item={item}
          index={i}
          slot={layout?.[i] ?? "md:col-span-4"}
        />
      ))}
    </ul>
  );
}

/**
 * The whole Discovery section, drawn from data: numbers at a glance, the big
 * picture, key insights, client concerns, research footprint and the seven
 * verification categories. No images — the data is the picture.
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
    bigPicture,
    insights,
    concerns,
    locations,
    sources,
    categories,
    closing,
  } = discovery;

  const stats = [
    locations?.length && { value: locations.length, label: "Research locations" },
    sources?.length && { value: sources.length, label: "Research methods" },
    insights?.length && { value: insights.length, label: "Key insights" },
    categories?.items.length && {
      value: categories.items.length,
      label: "Verification categories",
    },
  ].filter(Boolean) as { value: number; label: string }[];

  const introText = intro ? splitLead(intro) : null;
  const noteText = bigPicture?.note ? splitLead(bigPicture.note) : null;
  const catBody = categories?.body ? splitLead(categories.body) : null;

  let n = 1;
  return (
    <div
      className={cn("flex flex-col gap-14 lg:gap-(--att-sp-xl)", className)}
    >
      {(introText || stats.length > 0) && (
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
          <Stats items={stats} />
        </div>
      )}

      {bigPicture && (
        <div className="flex flex-col gap-(--att-sp-md)">
          {bigPicture.kicker && (
            <p data-fx="text" className="att-eyebrow">
              {bigPicture.kicker}
            </p>
          )}
          <h3
            data-fx="text"
            className="att-heading max-w-[14em] text-[clamp(var(--att-fs-3),1.2rem+3vw,var(--att-fs-6))]! leading-[1.02]! tracking-[-0.035em]! text-balance"
          >
            <span className="text-(--att-black)/45">{bigPicture.lead}</span>
            <br />
            <span className="text-(--att-black)">{bigPicture.emphasis}</span>
            <span className="att-signal-mark" aria-hidden="true" />
          </h3>
          {noteText && (
            <p
              data-fx="text"
              className="att-body max-w-[36em] text-[clamp(1.0625rem,0.95rem+0.55vw,1.3rem)]! leading-[1.618]! lg:ml-[38.2%]"
            >
              <span className="text-(--att-black)/90">{noteText.lead}</span>
              {noteText.rest && (
                <span className="text-(--att-black)/55"> {noteText.rest}</span>
              )}
            </p>
          )}
        </div>
      )}

      {insights && insights.length > 0 && (
        <figure>
          <Insights items={insights} />
          <Caption text="Key insights" n={n++} />
        </figure>
      )}

      {concerns && concerns.length > 0 && (
        <figure>
          <Concerns items={concerns} />
          <Caption text="Top client concerns" n={n++} />
        </figure>
      )}

      {((locations && locations.length > 0) ||
        (sources && sources.length > 0)) && (
        <figure>
          <Research locations={locations} sources={sources} />
          <Caption text="Research footprint" n={n++} />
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
            <Categories items={categories.items} />
            <Caption text="Categories" n={n++} />
          </figure>
        </div>
      )}

      {closing && (
        <div
          data-fx="text"
          className="flex flex-wrap items-end justify-between gap-6 border-t border-(--att-line) pt-(--att-sp-md)"
        >
          <p className="att-heading text-(length:--att-fs-1)!">
            {closing.title}
            <span className="att-signal-mark" aria-hidden="true" />
          </p>
          <p className="att-body max-w-[22em] text-[0.95rem]! text-(--att-black)/60! sm:text-right">
            {closing.line}
          </p>
        </div>
      )}
    </div>
  );
}
