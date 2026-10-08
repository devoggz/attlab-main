"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttButton } from "@/components/buttons/AttButton";
import { primaryNav } from "@/components/navigation/nav-links";

/**
 * Hamburger menu — the same control and the same panel on mobile and desktop.
 *
 * The panel drops down from the bottom edge of the sticky header. It closes
 * on link click, route change, Escape, and a click outside it.
 *
 * "Open" is stored as the pathname it was opened on, so navigating
 * automatically counts as closed without needing an effect to reset state.
 */
export function AttMenu() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenAt(null);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const bar =
    "absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpenAt(open ? null : pathname)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-[2.618rem] cursor-pointer place-items-center text-[var(--att-black)] transition-colors duration-200 hover:text-[var(--att-signal)]"
      >
        <span className="relative block h-[9px] w-[18px]" aria-hidden="true">
          <span
            className={`${bar} top-0 ${open ? "translate-y-[4px] rotate-45" : ""}`}
          />
          <span
            className={`${bar} bottom-0 ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
          />
        </span>
      </button>

      <div
        id={panelId}
        inert={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpenAt(null);
        }}
        className={`absolute inset-x-0 top-full border-b border-[var(--att-line)] bg-[var(--att-paper)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <AttContainer className="max-h-[calc(100svh-3.5rem)] overflow-y-auto py-[var(--att-sp-md)] md:max-h-[calc(100svh-4rem)] md:py-[var(--att-sp-lg)]">
          <nav aria-label="Primary">
            <ul>
              {primaryNav.map((item, i) => (
                <li
                  key={item.href}
                  className="border-t border-[var(--att-line)] first:border-t-0"
                >
                  <Link
                    href={item.href}
                    className="group flex items-baseline justify-between gap-4 py-3 text-[var(--att-black)] transition-colors duration-200 hover:text-[var(--att-signal)] md:py-4"
                  >
                    <span className="text-[clamp(1.618rem,4vw,2.618rem)] leading-tight tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="att-label text-[var(--att-grey)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-[var(--att-sp-md)] flex items-center justify-between gap-4 border-t border-[var(--att-line)] pt-[var(--att-sp-md)]">
            <Link
              href="/login"
              className="att-label transition-colors hover:text-[var(--att-signal)]"
            >
              Login
            </Link>
            <AttButton href="/request-a-quote" arrow>
              Start a project
            </AttButton>
          </div>
        </AttContainer>
      </div>
    </div>
  );
}
