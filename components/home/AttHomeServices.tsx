"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type HomeService = {
  id: string;
  title: string;
  /** One short sentence. */
  copy: string;
  href: string;
};

/**
 * Minimal services accordion for the home page.
 *
 * One row open at a time. Each <li> is a [data-rv] item so AttHomeStack fades
 * it up on scroll like every other block on the page. Opening a row changes
 * the page height, so ScrollTrigger is refreshed once the panel has settled
 * — otherwise the scrubbed sections below would be a few pixels off.
 */
export function AttHomeServices({ items }: { items: HomeService[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => window.clearTimeout(t);
  }, [open]);

  const focusAt = (i: number) => {
    const n = items.length;
    buttons.current[((i % n) + n) % n]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusAt(i + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusAt(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusAt(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusAt(items.length - 1);
    }
  };

  return (
    <ul className="att-svc-list border-t border-(--att-line)">
      {items.map((item, i) => {
        const isOpen = open === item.id;
        const btnId = `${uid}-btn-${item.id}`;
        const panelId = `${uid}-panel-${item.id}`;

        return (
          <li
            key={item.id}
            data-rv
            data-open={isOpen}
            className="att-svc-row group/row border-b border-(--att-line)"
          >
            <h3>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="flex w-full cursor-pointer items-center gap-(--att-sp-md) py-[clamp(1.1rem,2.2vw,1.75rem)] text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--att-signal)"
              >
                <span className="att-index w-7 shrink-0 transition-colors duration-300 group-data-[open=true]/row:text-(--att-signal)!">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="att-svc-title att-heading min-w-0 flex-1 text-[clamp(1.5rem,3.2vw,2.75rem)]! leading-[1.1]! font-medium! tracking-[-0.02em]! text-(--att-black)">
                  {item.title}
                </span>

                <span
                  aria-hidden="true"
                  className="att-svc-toggle relative grid size-9 shrink-0 place-items-center rounded-full border border-(--att-black)/15 text-(--att-black)/60"
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-data-[open=true]/row:scale-y-0" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              data-open={isOpen}
              inert={!isOpen}
              className="att-acc-panel"
            >
              <div>
                <div className="flex flex-col gap-(--att-sp-sm) pb-[clamp(1.5rem,3vw,2.5rem)] pl-[calc(1.75rem+var(--att-sp-md))] md:flex-row md:items-end md:justify-between md:gap-(--att-sp-lg)">
                  <p className="att-body max-w-[30rem] text-[1.05rem]! text-(--att-black)/70!">
                    {item.copy}
                  </p>
                  <Link
                    href={item.href}
                    tabIndex={isOpen ? 0 : -1}
                    className="att-label group inline-flex shrink-0 items-center gap-1.5 hover:text-(--att-signal)"
                  >
                    Learn more <span className="att-arrow">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
