"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectMilestone } from "@/types/project";
import { cn } from "@/lib/utils/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Milestones as one compact rail instead of a tall list.
 *
 *  · year cards sit in a single row you swipe, scroll, or step with the arrows
 *  · a progress line and a "03 / 08" counter show where you are
 *  · the right edge fades while there is more to come
 *  · when every card fits, the controls disappear and it is just a row
 *
 * Scroll-snap does the movement, so it is native on touch and keyboard
 * (focus the rail and use ← →). Reduced motion jumps instead of gliding.
 */
export function AttMilestoneRail({
  items,
  label,
}: {
  items: ProjectMilestone[];
  label: string;
}) {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [overflow, setOverflow] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setOverflow(max > 4);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setProgress(
      el.scrollWidth > 0
        ? Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth)
        : 1,
    );

    /* Active = the card whose left edge is nearest the rail's left edge. */
    const left = el.getBoundingClientRect().left;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(child.getBoundingClientRect().left - left);
      if (d < bestDistance) {
        best = i;
        bestDistance = d;
      }
    });
    setActive(el.scrollLeft >= max - 4 && max > 4 ? items.length - 1 : best);
  }, [items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onChange = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * (first.getBoundingClientRect().width + gap),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const first = items[0]?.year.split(/\s|&/)[0];
  const last = items[items.length - 1]?.year.split(/\s|&/).pop();

  const arrow =
    "att-label grid size-9 place-items-center border border-(--att-line) transition-colors duration-300 hover:border-(--att-black) hover:text-(--att-black)! disabled:pointer-events-none disabled:opacity-30";

  return (
    <div data-fx="text" className="flex flex-col gap-(--att-sp-sm)">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="att-eyebrow">Milestones</p>
          {first && last && first !== last && (
            <p className="att-index mt-2">
              {first} — {last}
            </p>
          )}
        </div>

        {overflow && (
          <div className="flex items-center gap-3">
            <p className="att-index tabular-nums" aria-hidden="true">
              {pad(active + 1)} / {pad(items.length)}
            </p>
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous milestone"
              className={arrow}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Next milestone"
              className={arrow}
            >
              →
            </button>
          </div>
        )}
      </div>

      <ol
        ref={track}
        tabIndex={0}
        aria-label={`${label}: milestones`}
        className={cn(
          "flex snap-x snap-mandatory gap-x-(--att-sp-md) overflow-x-auto overscroll-x-contain pb-1 outline-offset-4 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-(--att-signal) [&::-webkit-scrollbar]:hidden",
          overflow &&
            !atEnd &&
            "[-webkit-mask-image:linear-gradient(to_right,#000_86%,transparent)] [mask-image:linear-gradient(to_right,#000_86%,transparent)]",
        )}
      >
        {items.map((m, i) => (
          <li
            key={`${m.year}-${i}`}
            className="w-[clamp(14.5rem,23vw,17.5rem)] shrink-0 snap-start border-t border-(--att-line) pt-4"
          >
            <p className="att-index mb-3">{pad(i + 1)}</p>
            <p className="att-heading text-balance text-[clamp(var(--att-fs-2),1rem+1.3vw,var(--att-fs-4))]! leading-none! tracking-[-0.03em]! text-(--att-signal)">
              {m.year}
            </p>
            <p className="att-body mt-3 text-[0.9rem]! leading-[1.55]! text-(--att-black)/75!">
              {m.text}
            </p>
          </li>
        ))}
      </ol>

      {overflow && (
        <div aria-hidden="true" className="h-px bg-(--att-line)">
          <div
            className="h-px bg-(--att-signal) transition-[width] duration-500 ease-[var(--att-ease)]"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
