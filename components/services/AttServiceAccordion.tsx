"use client";

import { useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Expertise } from "@/lib/content/expertise";
import { AttArtwork } from "@/components/visuals/AttArtwork";
import { AttButton } from "@/components/buttons/AttButton";

/**
 * "What we make" — one open row at a time. Keyboard: Enter/Space toggles,
 * ↑ ↓ Home End move between rows. Collapsed panels are `inert`, so their
 * links are skipped by Tab and hidden from assistive tech.
 *
 * Balance: header row and open panel share one golden column grid
 *   index · title (1.618fr) · tags / copy (1fr) · toggle
 * so the artwork sits under the title and the copy under the tags.
 * The artwork itself is a 1.618 : 1 rectangle.
 *
 * Colour: every service owns a colour. It is set once per row as the CSS
 * variable `--svc`, and the title, the +/− toggle and the Explore button
 * all read from it.
 */
const SERVICE_COLORS: Record<string, string> = {
  branding: "#A126BF",
  advertising: "#2B8AD8",
  digital: "#00A892",
  film: "#CB7738",
  print: "#61A253",
};

const FALLBACK_COLOR = "var(--att-signal)";

function colorFor(item: Expertise) {
  const byTitle = item.title.trim().toLowerCase();
  const byId = String(item.id).trim().toLowerCase();
  return SERVICE_COLORS[byTitle] ?? SERVICE_COLORS[byId] ?? FALLBACK_COLOR;
}

export function AttServiceAccordion({ items }: { items: Expertise[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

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
    <ul className="border-b border-[var(--att-black)]/15">
      {items.map((item, i) => {
        const isOpen = open === item.id;
        const btnId = `${uid}-btn-${item.id}`;
        const panelId = `${uid}-panel-${item.id}`;

        return (
          <li
            key={item.id}
            data-open={isOpen}
            style={{ "--svc": colorFor(item) } as CSSProperties}
            className="att-acc-row group/row border-t border-[var(--att-black)]/15"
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
                className="group/head grid w-full cursor-pointer grid-cols-[2rem_1fr_2.618rem] items-center gap-x-4 py-[var(--att-sp-md)] text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--svc)] md:grid-cols-[3.33rem_1.618fr_1fr_2.618rem] md:gap-x-[var(--att-sp-md)] md:py-[var(--att-sp-lg)]"
              >
                <span className="att-index">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="att-acc-title att-mega att-mega-sm min-w-0 text-[var(--svc)]! transition-opacity duration-200 group-hover/head:opacity-80">
                  {item.title}
                </span>

                <span className="att-acc-tags hidden grid-cols-2 gap-x-[var(--att-sp-md)] gap-y-[var(--att-sp-2xs)] md:grid">
                  {item.tags.slice(0, 6).map((tag) => (
                    <span key={tag} className="att-label leading-snug!">
                      {tag}
                    </span>
                  ))}
                </span>

                {/* +/− toggle: service-colour border at rest; on hover, focus
                    or when open it fills with the service colour. Every
                    colour is !important so globals.css hover rules (the red
                    signal fill) can't override it. */}
                <span
                  className="att-acc-toggle relative grid size-[2.618rem] place-items-center rounded-none border border-[var(--svc)]! bg-transparent! text-[var(--svc)]! transition-colors duration-300 group-hover/row:border-[var(--svc)]! group-hover/row:bg-[var(--svc)]! group-hover/row:text-white! group-focus-visible/head:bg-[var(--svc)]! group-focus-visible/head:text-white! group-data-[open=true]/row:bg-[var(--svc)]! group-data-[open=true]/row:text-white!"
                  aria-hidden="true"
                >
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span
                    className="absolute h-3.5 w-px bg-current transition-transform duration-300"
                    style={{ transform: isOpen ? "scaleY(0)" : "scaleY(1)" }}
                  />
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
                <div className="pb-[var(--att-sp-lg)] md:grid md:grid-cols-[3.33rem_1.618fr_1fr_2.618rem] md:gap-x-[var(--att-sp-md)] md:pb-[var(--att-sp-xl)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--att-ink)] md:col-start-2 md:aspect-[1.618]">
                    <AttArtwork tone={item.tone} />
                  </div>

                  <div className="mt-[var(--att-sp-md)] flex flex-col justify-between gap-[var(--att-sp-md)] md:col-span-2 md:col-start-3 md:mt-0">
                    <div className="flex flex-col gap-[var(--att-sp-md)]">
                      <p className="att-body max-w-[26.18rem] text-[1.05rem]">
                        {item.copy}
                      </p>
                      <ul className="flex flex-wrap gap-[var(--att-sp-xs)]">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="att-label rounded-full border border-[var(--att-black)]/20 px-3 py-1.5 normal-case! tracking-normal!"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <AttButton
                      href={item.href}
                      variant="secondary"
                      arrow
                      className="self-start border-[var(--svc)]! text-[var(--svc)]! hover:border-[var(--svc)]! hover:bg-[var(--svc)]! hover:text-white!"
                    >
                      Explore {item.title}
                    </AttButton>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
