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
 * Layout: four equal columns that line up with the section's column rules.
 *   cols 1–2  index ("01.") above the title
 *   col 3     first half of the tags
 *   col 4     second half of the tags
 * The open row reveals the image in columns 3–4 (third rule → right edge,
 * the same span as the tags above it), then the copy and the Explore
 * button aligned to column 3.
 *
 * Colour: every service owns a colour, set once per row as `--svc`.
 */
const SERVICE_COLORS: Record<string, string> = {
  branding: "#A126BF",
  advertising: "#2B8AD8",
  digital: "#00A892",
  film: "#CB7738",
  print: "#61A253",
};

const FALLBACK_COLOR = "var(--att-signal)";

/**
 * true  → every title always wears its service colour.
 * false → titles stay neutral until the row is hovered or open (as in the
 *         reference screenshot).
 */
const COLOR_ALL_TITLES = true;

const titleColor = COLOR_ALL_TITLES
  ? "text-[var(--svc)]!"
  : "group-hover/head:text-[var(--svc)]! group-data-[open=true]/row:text-[var(--svc)]!";

function colorFor(item: Expertise) {
  const byTitle = item.title.trim().toLowerCase();
  const byId = String(item.id).trim().toLowerCase();
  return SERVICE_COLORS[byTitle] ?? SERVICE_COLORS[byId] ?? FALLBACK_COLOR;
}

/** Split up to six tags into two columns (3 + 3, or 2 + 1, etc). */
function tagColumns(tags: string[]) {
  const shown = tags.slice(0, 6);
  const half = Math.ceil(shown.length / 2);
  return [shown.slice(0, half), shown.slice(half)];
}

function TagColumn({ tags }: { tags: string[] }) {
  return (
    <span className="flex flex-col gap-[var(--att-sp-2xs)]">
      {tags.map((tag) => (
        <span
          key={tag}
          className="att-label text-[0.62rem]! leading-snug! opacity-60"
        >
          {tag}
        </span>
      ))}
    </span>
  );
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
    <ul>
      {items.map((item, i) => {
        const isOpen = open === item.id;
        const btnId = `${uid}-btn-${item.id}`;
        const panelId = `${uid}-panel-${item.id}`;
        const [colA, colB] = tagColumns(item.tags);

        return (
          <li
            key={item.id}
            data-open={isOpen}
            style={{ "--svc": colorFor(item) } as CSSProperties}
            className="att-acc-row group/row"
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
                className="group/head relative grid w-full cursor-pointer grid-cols-1 items-start py-[var(--att-sp-md)] text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--svc)] md:grid-cols-4"
              >
                {/* Index above the title */}
                <span className="block pr-12 md:col-span-2 md:pr-0">
                  <span className="att-index block transition-colors duration-300 group-data-[open=true]/row:text-[var(--svc)]!">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <span
                    className={`att-acc-title att-mega att-mega-sm mt-1 block min-w-0 ${titleColor} transition-[opacity,color] duration-300 group-hover/head:opacity-80`}
                  >
                    {item.title}
                  </span>
                </span>

                {/* Tags: two columns that sit on the 50% and 75% rules */}
                <span className="hidden md:block md:pl-2">
                  <TagColumn tags={colA} />
                </span>
                <span className="hidden md:block md:pl-2 md:pr-11">
                  <TagColumn tags={colB} />
                </span>

                {/* Expand hint — a quiet "+" at the right edge. It warms to
                    the service colour on hover and when open, and the
                    vertical bar collapses so it reads as "−" while open. */}
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-[var(--att-black)]/15 text-[var(--att-black)]/50 transition-colors duration-300 group-hover/head:border-[var(--svc)] group-hover/head:text-[var(--svc)] group-data-[open=true]/row:border-[var(--svc)] group-data-[open=true]/row:text-[var(--svc)] md:size-9"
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
                <div className="pb-[var(--att-sp-lg)] md:pb-[var(--att-sp-xl)]">
                  {/* Image: full width on small screens; from the third rule
                      to the right edge (columns 3–4) from md up, so it lines
                      up with the tags above and the copy below. Height follows
                      the width via the aspect ratio. Remove `md:pl-2` to sit
                      flush on the rule instead of in line with the text. */}
                  <div className="md:grid md:grid-cols-4">
                    <div className="md:col-span-2 md:col-start-3 md:pl-2">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--att-ink)] sm:aspect-[16/9] md:aspect-[1.618]">
                        {/* Eases from a slight zoom when opened */}
                        <div className="absolute inset-0 scale-[1.07] transition-transform duration-[1400ms]! ease-[var(--att-ease)]! group-data-[open=true]/row:scale-100 motion-reduce:scale-100 motion-reduce:transition-none">
                          <AttArtwork tone={item.tone} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Copy + Explore, aligned to the third column. Row gap only:
                      a column gap would push column 3 off the rule. */}
                  <div className="mt-[var(--att-sp-md)] grid gap-y-[var(--att-sp-md)] md:grid-cols-4">
                    <div className="flex flex-col gap-[var(--att-sp-md)] md:col-span-2 md:col-start-3 md:pl-2">
                      <p className="att-body max-w-[26.18rem] text-[1.05rem]">
                        {item.copy}
                      </p>

                      {/* Tags are hidden in the row header on small screens,
                          so list them here instead */}
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 md:hidden">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="att-label text-[0.65rem]! opacity-60"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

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
            </div>
          </li>
        );
      })}
    </ul>
  );
}
