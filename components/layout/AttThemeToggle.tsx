"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const QUERY = "(prefers-color-scheme: dark)";

/**
 * Light / dark switch.
 *
 * Theme lives on <html data-theme="light|dark"> (set before paint by the
 * inline script in app/layout.tsx, and here on click). With no attribute
 * the OS preference wins — see the dark-mode block in globals.css.
 * useSyncExternalStore keeps the icon in step with both the attribute and
 * the OS setting without an effect.
 */
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);

  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => {
    mq.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

function getSnapshot(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia(QUERY).matches ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function AttThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("att-theme", next);
    } catch {
      /* storage unavailable — the choice just won't persist */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="grid size-[2.618rem] cursor-pointer place-items-center rounded-full border border-[var(--att-black)]/25 text-[var(--att-black)] transition-colors duration-200 hover:border-[var(--att-black)]"
    >
      {theme === "dark" ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}
