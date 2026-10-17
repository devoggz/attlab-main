"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Expertise } from "@/lib/content/expertise";
import { AttButton } from "@/components/buttons/AttButton";

const SERVICE_COLORS: Record<string, string> = {
  branding: "#A126BF",
  advertising: "#2B8AD8",
  digital: "#00A892",
  film: "#CB7738",
  print: "#61A253",
  web: "#3B5BDB",
  "ux-ui": "#7048E8",
  systems: "#0C8599",
  ai: "#D6336C",
  crm: "#2F9E44",
};

const FALLBACK_COLOR = "var(--att-signal)";

function colorFor(item: Expertise) {
  const byTitle = item.title.trim().toLowerCase();
  const byId = String(item.id).trim().toLowerCase();
  return SERVICE_COLORS[byTitle] ?? SERVICE_COLORS[byId] ?? FALLBACK_COLOR;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services accordion — typography only, no imagery.
 *
 * Closed: number · title · deliverable count · "+".
 * Open:   the copy and action on the left; on the right the deliverables set
 *         as large type, numbered and ruled like a spec sheet. A ghost
 *         numeral in the service colour sits behind it.
 *
 * Opening a row changes the page height, so ScrollTrigger is refreshed once
 * the panel has settled (otherwise scroll-driven blocks below would drift).
 */
export function AttServiceAccordion({
  items,
  startIndex = 0,
  defaultOpenFirst = true,
}: {
  items: Expertise[];
  /** Offset for the row numbers, so a second list can continue at 06. */
  startIndex?: number;
  defaultOpenFirst?: boolean;
}) {
  const [open, setOpen] = useState<string | null>(
    defaultOpenFirst ? (items[0]?.id ?? null) : null,
  );
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 700);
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
    <ul className="att-spec-acc">
      {items.map((item, i) => {
        const isOpen = open === item.id;
        const btnId = `${uid}-btn-${item.id}`;
        const panelId = `${uid}-panel-${item.id}`;
        const number = pad(i + 1 + startIndex);

        return (
          <li
            key={item.id}
            data-open={isOpen}
            style={{ "--svc": colorFor(item) } as CSSProperties}
            className="att-spec-row group/row border-b border-(--att-line)"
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
                className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-(--att-sp-md) py-[clamp(1.25rem,2.6vw,2.25rem)] text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--svc)"
              >
                <span className="att-index w-7 transition-colors duration-300 group-data-[open=true]/row:text-(--svc)!">
                  {number}
                </span>

                <span className="att-spec-title att-heading min-w-0 text-[clamp(1.6rem,1rem+3vw,3.25rem)]! leading-[1.05]! font-medium! tracking-[-0.025em]! text-(--att-black)">
                  {item.title}
                </span>

                <span className="flex items-center gap-(--att-sp-md)">
                  <span className="att-label hidden text-[0.62rem]! opacity-55 md:block">
                    {item.tags.length} deliverables
                  </span>
                  <span
                    aria-hidden="true"
                    className="att-spec-toggle relative grid size-9 shrink-0 place-items-center rounded-full border border-(--att-black)/15 text-(--att-black)/60"
                  >
                    <span className="absolute h-px w-3 bg-current" />
                    <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-data-[open=true]/row:scale-y-0" />
                  </span>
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
                <div className="relative grid gap-(--att-sp-lg) pb-[clamp(2rem,4vw,3.5rem)] pl-[calc(1.75rem+var(--att-sp-md))] md:grid-cols-[1fr_1.618fr] md:gap-(--att-sp-xl)">
                  {/* Ghost numeral — the service colour at a whisper */}
                  <span
                    aria-hidden="true"
                    className="att-spec-ghost pointer-events-none absolute -top-4 right-0 select-none text-[clamp(7rem,18vw,15rem)] leading-none font-semibold tracking-[-0.06em]"
                  >
                    {number}
                  </span>

                  <div className="relative z-10 flex flex-col gap-(--att-sp-md) self-start">
                    <p className="att-body max-w-[26rem] text-[1.05rem]!">
                      {item.copy}
                    </p>
                    <AttButton
                      href={item.href}
                      variant="secondary"
                      arrow
                      className="self-start border-(--svc)! text-(--svc)! hover:border-(--svc)! hover:bg-(--svc)! hover:text-white!"
                    >
                      Explore {item.title}
                    </AttButton>
                  </div>

                  <ol className="att-spec-list relative z-10">
                    {item.tags.map((tag, t) => (
                      <li
                        key={tag}
                        style={{ "--i": t } as CSSProperties}
                        className="att-spec-item border-t border-(--att-line) last:border-b"
                      >
                        <span className="flex items-baseline gap-(--att-sp-sm) py-3.5">
                          <span className="att-spec-num att-index w-6 shrink-0 text-[0.62rem]!">
                            {pad(t + 1)}
                          </span>
                          <span className="att-spec-text att-heading min-w-0 text-[clamp(1.05rem,0.95rem+0.7vw,1.5rem)]! leading-[1.2]! font-medium! tracking-[-0.01em]! text-(--att-black)">
                            {tag}
                          </span>
                          <span
                            aria-hidden="true"
                            className="att-spec-arrow ml-auto shrink-0 text-(--svc)"
                          >
                            →
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
