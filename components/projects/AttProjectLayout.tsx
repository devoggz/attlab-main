"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { cn } from "@/lib/utils/cn";

export type AttProjectSubSection = {
  /** Anchor id of the sub-section in the page. */
  id: string;
  label: string;
};

export type AttProjectSection = {
  id: string;
  /** Short name shown in the sidebar and mobile pill bar. */
  label: string;
  /** Optional one-liner shown inside the active sidebar card. */
  summary?: string;
  /** Sub-sections — shown under the chapter while it is active. */
  children?: AttProjectSubSection[];
  content: ReactNode;
};

const EASE = "ease-[var(--att-ease-out-quint)]";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Case-study body: a sticky two-level sidebar on the left (desktop), a sticky
 * two-row pill bar (mobile), and the chapters on the right.
 *
 * - The active chapter / sub-section follows the reader's scroll.
 * - The active chapter expands to list its sub-sections, so e.g. "Typography"
 *   is one click away without scrolling back to a tab bar.
 * - Each chapter ends with a link to the next one.
 *
 * Motion is CSS-only on the site's easing tokens; chapter content keeps its
 * own `data-fx` reveals.
 */
export function AttProjectLayout({
  sections,
  sidebarFooter,
}: {
  sections: AttProjectSection[];
  /** Pinned to the bottom-left of the desktop sidebar (e.g. production details). */
  sidebarFooter?: ReactNode;
}) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const frame = useRef<number | null>(null);

  /* Document-ordered list of every anchor: chapter, then its sub-sections. */
  const anchors = useCallback(
    () =>
      sections.flatMap((s) => [s.id, ...(s.children?.map((c) => c.id) ?? [])]),
    [sections],
  );

  /* Active = the last anchor whose top has passed the reading line. */
  useEffect(() => {
    const update = () => {
      frame.current = null;
      const line = window.innerWidth < 768 ? 190 : 140;
      let current = sections[0]?.id ?? "";
      for (const id of anchors()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const last = sections[sections.length - 1];
        current = last.children?.at(-1)?.id ?? last.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (frame.current === null) {
        frame.current = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [sections, anchors]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Anchors carry scroll-margin, so scrollIntoView lands clear of the header.
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setActiveId(id);
  };

  if (sections.length === 0) return null;

  const activeChapter =
    sections.find(
      (s) => s.id === activeId || s.children?.some((c) => c.id === activeId),
    ) ?? sections[0];

  return (
    <>
      {/* Mobile bar: chapters, then the active chapter's sub-sections */}
      <div className="sticky top-[calc(3.5rem+1px)] z-30 border-b border-(--att-line) bg-(--att-paper)/95 backdrop-blur md:hidden">
        <AttContainer>
          <nav
            aria-label="Project sections"
            className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sections.map((section) => {
              const on = activeChapter.id === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollTo(section.id)}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "att-mono shrink-0 border px-3 py-1.5 text-xs uppercase tracking-wide transition-colors duration-300",
                    EASE,
                    on
                      ? "border-(--att-black) bg-(--att-black) text-(--att-paper)"
                      : "border-(--att-line) text-(--att-black)/70",
                  )}
                >
                  {section.label}
                </button>
              );
            })}
          </nav>

          {activeChapter.children && activeChapter.children.length > 0 && (
            <nav
              aria-label={`${activeChapter.label} sections`}
              className="flex gap-4 overflow-x-auto border-t border-(--att-line) py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {activeChapter.children.map((child) => {
                const on = activeId === child.id;
                return (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => scrollTo(child.id)}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "att-label shrink-0 whitespace-nowrap transition-colors duration-300",
                      EASE,
                      on ? "text-(--att-signal)!" : "text-(--att-black)/60!",
                    )}
                  >
                    {child.label}
                  </button>
                );
              })}
            </nav>
          )}
        </AttContainer>
      </div>

      <AttContainer>
        <div className="md:grid md:grid-cols-[17rem_minmax(0,1fr)] md:gap-14 lg:gap-20">
          {/* Desktop sidebar */}
          <aside className="hidden md:block">
            <div className="sticky top-24 flex h-[calc(100vh-7rem)] flex-col pb-4 pt-(--att-sp-sm)">
              <nav
                aria-label="Project sections"
                className="flex min-h-0 flex-col gap-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {sections.map((section, i) => {
                  const on = activeChapter.id === section.id;
                  const hasChildren = (section.children?.length ?? 0) > 0;
                  return (
                    <div key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(section.id)}
                        aria-current={on ? "true" : undefined}
                        className={cn(
                          "group w-full border px-5 text-left outline-offset-4 transition-[background-color,border-color] duration-500 focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                          EASE,
                          on
                            ? "border-(--att-line) bg-(--att-paper-dim) py-5"
                            : "border-transparent py-3 hover:bg-(--att-paper-dim)/60",
                        )}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="att-index">{pad(i + 1)}</span>
                          <span
                            className={cn(
                              "att-heading text-[0.95rem] transition-colors duration-300",
                              on
                                ? "text-(--att-black)"
                                : "text-(--att-black)/60 group-hover:text-(--att-black)",
                            )}
                          >
                            {section.label}
                          </span>
                          {on && (
                            <span
                              aria-hidden="true"
                              className="ml-auto size-1.5 self-center bg-(--att-signal)"
                            />
                          )}
                        </span>

                        {section.summary && (
                          <span
                            className={cn(
                              "grid transition-[grid-template-rows,opacity] duration-500",
                              EASE,
                              on
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0",
                            )}
                          >
                            <span className="overflow-hidden">
                              <span className="mt-3 line-clamp-3 block text-xs leading-relaxed text-(--att-black)/60">
                                {section.summary}
                              </span>
                            </span>
                          </span>
                        )}
                      </button>

                      {/* Sub-sections of the active chapter */}
                      {hasChildren && (
                        <div
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-500",
                            EASE,
                            on
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <ul className="overflow-hidden" aria-hidden={!on}>
                            <li className="pt-2" />
                            {section.children!.map((child) => {
                              const childOn = activeId === child.id;
                              return (
                                <li key={child.id}>
                                  <button
                                    type="button"
                                    tabIndex={on ? 0 : -1}
                                    onClick={() => scrollTo(child.id)}
                                    aria-current={childOn ? "true" : undefined}
                                    className={cn(
                                      "group/sub flex w-full items-center gap-3 py-1 pl-[3.25rem] pr-5 text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                                    )}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className={cn(
                                        "h-px bg-current transition-[width,color] duration-500",
                                        EASE,
                                        childOn
                                          ? "w-4 text-(--att-signal)"
                                          : "w-2 text-(--att-black)/30 group-hover/sub:w-3 group-hover/sub:text-(--att-black)",
                                      )}
                                    />
                                    <span
                                      className={cn(
                                        "text-[0.8rem] transition-colors duration-300",
                                        childOn
                                          ? "text-(--att-black)"
                                          : "text-(--att-black)/55 group-hover/sub:text-(--att-black)",
                                      )}
                                    >
                                      {child.label}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                            <li className="pb-2" />
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {sidebarFooter && (
                <div className="mt-auto shrink-0 border-t border-(--att-line) pt-4">
                  {sidebarFooter}
                </div>
              )}
            </div>
          </aside>

          {/* Chapters */}
          <div className="min-w-0">
            {sections.map((section, i) => {
              const next = sections[i + 1];
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={cn(
                    "scroll-mt-[9.5rem] pb-(--att-sp-lg) pt-(--att-sp-lg) md:scroll-mt-24",
                    next && "border-b border-(--att-line)",
                  )}
                >
                  {section.content}

                  {next && (
                    <div className="mt-(--att-sp-lg) flex justify-end">
                      <button
                        type="button"
                        onClick={() => scrollTo(next.id)}
                        className="att-label group inline-flex items-center gap-2 transition-colors hover:text-(--att-signal)!"
                      >
                        Next — {next.label}
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </button>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </AttContainer>
    </>
  );
}
