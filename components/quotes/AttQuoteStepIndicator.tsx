"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export const QUOTE_STEPS = [
  { title: "What we're making", hint: "Pick the closest fit" },
  { title: "Project details", hint: "Who, what and when" },
  { title: "Upload brief", hint: "Optional files" },
  { title: "Review & send", hint: "Check and submit" },
] as const;

/**
 * Progress for the quote flow.
 *  - mobile / tablet: compact "Step 2 of 4" label + segmented bar
 *  - desktop (lg+):   vertical stepper that sits in the sidebar
 * Completed steps are clickable so people can jump back and edit.
 * All colours come from theme tokens, so it adapts to light and dark.
 */
export function AttQuoteStepIndicator({
  current,
  onNavigate,
}: {
  current: number;
  onNavigate?: (step: number) => void;
}) {
  const total = QUOTE_STEPS.length;

  return (
    <nav aria-label="Quote request progress">
      {/* Compact — below lg */}
      <div className="lg:hidden">
        <p className="text-sm font-medium text-[var(--att-black)]">
          Step {current} of {total}
          <span className="font-normal text-[var(--att-black)]/70">
            {" "}
            · {QUOTE_STEPS[current - 1].title}
          </span>
        </p>
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={current}
          aria-label={`Step ${current} of ${total}`}
          className="mt-3 flex gap-1.5"
        >
          {QUOTE_STEPS.map((s, i) => (
            <span
              key={s.title}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                i + 1 < current && "bg-[var(--att-black)]",
                i + 1 === current && "bg-[var(--att-signal)]",
                i + 1 > current && "bg-[var(--att-black)]/15",
              )}
            />
          ))}
        </div>
      </div>

      {/* Vertical — lg and up */}
      <ol className="hidden lg:block">
        {QUOTE_STEPS.map((s, i) => {
          const step = i + 1;
          const active = step === current;
          const done = step < current;
          const clickable = done && !!onNavigate;
          const Tag = clickable ? "button" : "div";

          return (
            <li key={s.title} className="relative pb-9 last:pb-0">
              {step < total && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-4 top-10 bottom-1 w-px -translate-x-1/2",
                    done ? "bg-[var(--att-black)]" : "bg-[var(--att-black)]/20",
                  )}
                />
              )}
              <Tag
                {...(clickable
                  ? {
                      type: "button" as const,
                      onClick: () => onNavigate?.(step),
                    }
                  : {})}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex w-full items-start gap-4 text-left",
                  clickable && "group cursor-pointer",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-8 flex-none place-items-center rounded-full border text-sm font-semibold transition-colors",
                    done &&
                      "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]",
                    // Signal red is the same in both themes, so pin the text colour.
                    active &&
                      "border-[var(--att-signal)] bg-[var(--att-signal)] text-[#0a0a0a]",
                    !done &&
                      !active &&
                      "border-[var(--att-black)]/45 text-[var(--att-black)]/70",
                  )}
                >
                  {done ? <Check size={16} strokeWidth={3} /> : step}
                </span>
                <span className="pt-0.5">
                  <span
                    className={cn(
                      "block text-[0.9375rem] leading-tight",
                      active || done
                        ? "font-semibold text-[var(--att-black)]"
                        : "font-medium text-[var(--att-black)]/70",
                      clickable && "group-hover:underline",
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="mt-1 block text-sm text-[var(--att-black)]/65">
                    {s.hint}
                  </span>
                </span>
              </Tag>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
