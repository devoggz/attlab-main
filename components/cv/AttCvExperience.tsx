"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { CvRole } from "@/lib/content/cv";

/**
 * Experience as an accordion, reusing the site's .att-acc-* rows so the
 * hover, signal-red and open/close motion match the services accordion.
 * The most recent role starts open; "Expand all" opens the lot.
 */
export function AttCvExperience({ roles }: { roles: readonly CvRole[] }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set([0]));
  const allOpen = open.size === roles.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div>
      <div className="mb-(--att-sp-sm) flex justify-end">
        <button
          type="button"
          onClick={() =>
            setOpen(allOpen ? new Set() : new Set(roles.map((_, i) => i)))
          }
          className="att-label cursor-pointer transition-colors hover:text-(--att-signal)"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <ul className="border-b border-(--att-black)/15">
        {roles.map((r, i) => {
          const isOpen = open.has(i);
          return (
            <li
              key={`${r.org}-${i}`}
              data-open={isOpen}
              className="att-acc-row border-t border-(--att-black)/15"
            >
              <button
                type="button"
                id={`cv-role-${i}`}
                aria-expanded={isOpen}
                aria-controls={`cv-role-panel-${i}`}
                onClick={() => toggle(i)}
                className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-start gap-x-(--att-sp-md) gap-y-(--att-sp-2xs) py-(--att-sp-md) text-left md:grid-cols-[1fr_2fr_1fr_auto]"
              >
                <span className="att-index order-2 col-span-2 flex items-baseline gap-3 md:order-none md:col-span-1">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="att-label">{r.period ?? ""}</span>
                </span>

                <span className="col-start-1 md:col-start-auto">
                  <span className="att-mega att-mega-sm att-acc-title block">
                    {r.org}
                  </span>
                  <span className="att-body mt-1 block text-(--att-black)/75">
                    {r.role}
                  </span>
                </span>

                <span className="att-label hidden self-center md:block">
                  {r.note ?? ""}
                </span>

                <span
                  aria-hidden="true"
                  className="att-acc-toggle col-start-2 row-start-1 flex size-9 shrink-0 items-center justify-center self-center rounded-full border border-(--att-black)/25 md:col-start-auto md:row-start-auto"
                >
                  <ChevronDown size={16} />
                </span>
              </button>

              <div
                id={`cv-role-panel-${i}`}
                role="region"
                aria-labelledby={`cv-role-${i}`}
                className="att-acc-panel"
                data-open={isOpen}
              >
                <div>
                  <ul className="grid gap-(--att-sp-xs) pb-(--att-sp-lg) md:grid-cols-[1fr_2fr_1fr_auto] md:gap-x-(--att-sp-md)">
                    {r.note && (
                      <li className="att-label md:hidden">{r.note}</li>
                    )}
                    {r.points.map((p, j) => (
                      <li
                        key={j}
                        className="att-body relative max-w-136 pl-5 text-(--att-black)/80 before:absolute before:top-[0.6em] before:left-0 before:size-[0.4em] before:bg-(--att-signal) md:col-start-2"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
