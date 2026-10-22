"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { cn } from "@/lib/utils/cn";

export type AttProjectSubSection = {
  /** Anchor id of the sub-section in the page. */
  id: string;
  label: string;
  /** Shown at the bottom of the desktop sidebar while this sub-section is active. */
  description?: { heading?: string; body?: string[] };
};

export type AttProjectSection = {
  id: string;
  /** Short name shown in the sidebar and mobile pill bar. */
  label: string;
  /** Optional one-liner shown inside the active sidebar card. */
  summary?: string;
  /** Heading + copy shown at the bottom-left of the desktop sidebar while this chapter is active. */
  description?: { heading?: string; body?: string[] };
  /** Sub-sections — shown under the chapter while it is active. */
  children?: AttProjectSubSection[];
  content: ReactNode;
};

const EASE = "ease-(--att-ease-out-quint)";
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
  const chapterNav = useRef<HTMLElement>(null);
  const subNav = useRef<HTMLElement>(null);

  /* Mobile: slide the active pill to the middle of its row. */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const nav of [chapterNav.current, subNav.current]) {
      const el = nav?.querySelector<HTMLElement>('[aria-current="true"]');
      if (!nav || !el || nav.clientWidth === 0) continue;
      nav.scrollTo({
        left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }, [activeId]);

  /* Document-ordered list of every anchor: chapter, then its sub-sections. */
  const anchors = useCallback(
    () => sections.flatMap((s) => [s.id, ...(s.children?.map((c) => c.id) ?? [])]),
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Anchors carry scroll-margin, so scrollIntoView lands clear of the header.
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setActiveId(id);
  };

  if (sections.length === 0) return null;

  const activeChapter =
    sections.find(
      (s) => s.id === activeId || s.children?.some((c) => c.id === activeId),
    ) ?? sections[0];

  const activeChild = sections
    .flatMap((s) => s.children ?? [])
    .find((c) => c.id === activeId);
  // A sub-section's own description wins; otherwise the chapter's intro shows.
  const description = activeChild?.description ?? activeChapter.description;
  const descriptionOwner = activeChild?.description ? activeChild : activeChapter;
  const descriptionLabel = descriptionOwner.label;

  return (
    <>
      {/* Mobile bar (rounded, minimal): chapter pills, then the active chapter's sub-sections */}
      <div className="sticky top-[calc(3.5rem+1px)] z-30 att-glass rounded-b-[1.25rem] md:hidden">
        <AttContainer>
          <nav
            ref={chapterNav}
            aria-label="Project sections"
            className="relative flex gap-1.5 overflow-x-auto py-2.5 [-webkit-mask-image:linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)] [mask-image:linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    "att-mono inline-flex shrink-0 items-center rounded-full px-3.5 py-2 text-xs tracking-wide transition-[background-color,color] duration-300 outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                    EASE,
                    on
                      ? "bg-(--att-black) text-(--att-paper)"
                      : "text-(--att-black)/60 active:bg-(--att-black)/5",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-[0.35rem] shrink-0 bg-(--att-signal) transition-[width,margin,opacity] duration-500",
                      EASE,
                      on ? "mr-2 w-[0.35rem] opacity-100" : "mr-0 w-0 opacity-0",
                    )}
                  />
                  {section.label}
                </button>
              );
            })}
          </nav>

          {activeChapter.children && activeChapter.children.length > 0 && (
            <nav
              ref={subNav}
              aria-label={`${activeChapter.label} sections`}
              className="relative flex gap-1 overflow-x-auto pb-3 [-webkit-mask-image:linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)] [mask-image:linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                      "att-label shrink-0 rounded-full px-3 py-1.5 whitespace-nowrap transition-[background-color,color] duration-300 outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--att-signal)",
                      EASE,
                      on
                        ? "bg-(--att-signal)/10 text-(--att-signal)!"
                        : "text-(--att-black)/55!",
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
        <div className="md:grid md:grid-cols-[16.18rem_minmax(0,1fr)] md:gap-(--att-sp-lg) lg:gap-(--att-sp-xl)">
          {/* Desktop sidebar — quiet type on the φ scale: titles 1rem, indices
              and sub-items 0.786rem. The active chapter is marked by a signal
              rule and its sub-sections; no boxes, no repeated copy. */}
          <aside className="hidden md:block">
            <div className="sticky top-24 flex h-[calc(100vh-7rem)] flex-col pb-4 pt-(--att-sp-md)">
              <nav
                aria-label="Project sections"
                className="flex min-h-0 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {sections.map((section, i) => {
                  const on = activeChapter.id === section.id;
                  const hasChildren = (section.children?.length ?? 0) > 0;
                  const first = i === 0;
                  const last = i === sections.length - 1;
                  /* The dot sits on the first text line (button py-2 + half of
                     a snug 1rem line ≈ 1.19rem). The line runs dot to dot. */
                  const DOT_Y = "1.19rem";
                  return (
                    <div key={section.id} className="relative">
                      {/* Grey leading line — one continuous rule through every
                          item and the open sub-sections. */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute left-[calc(0.4rem-1px)] w-0.5 bg-(--att-line) transition-[bottom] duration-500",
                          EASE,
                        )}
                        style={{
                          top: first ? DOT_Y : 0,
                          bottom: last
                            ? on && hasChildren
                              ? "0.5rem"
                              : `calc(100% - ${DOT_Y})`
                            : 0,
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => scrollTo(section.id)}
                        aria-current={on ? "true" : undefined}
                        className="group relative flex w-full items-baseline gap-3 py-2 pl-6 pr-2 text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--att-signal)"
                      >
                        {/* Square marker: invisible until active, then the red square on the line */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "att-side-dot absolute left-[0.1rem] top-[0.89rem] z-10 size-[0.6rem] bg-(--att-signal) transition-[opacity,transform] duration-500",
                            EASE,
                            on ? "scale-110 opacity-100" : "scale-50 opacity-0",
                          )}
                        />
                        <span
                          className={cn(
                            "att-index text-(length:--att-fs-s)! transition-colors duration-300",
                            on && "text-(--att-signal)!",
                          )}
                        >
                          {pad(i + 1)}
                        </span>
                        <span
                          className={cn(
                            "att-heading text-(length:--att-fs-0)! leading-snug! font-medium! transition-colors duration-300",
                            on
                              ? "text-(--att-black)"
                              : "text-(--att-black)/55 group-hover:text-(--att-black)",
                          )}
                        >
                          {section.label}
                        </span>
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
                            {section.children!.map((child) => {
                              const childOn = activeId === child.id;
                              return (
                                <li key={child.id}>
                                  <button
                                    type="button"
                                    tabIndex={on ? 0 : -1}
                                    onClick={() => scrollTo(child.id)}
                                    aria-current={childOn ? "true" : undefined}
                                    className="group/sub flex w-full items-center py-1 pl-[3.4rem] pr-2 text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--att-signal)"
                                  >
                                    <span
                                      className={cn(
                                        "text-(length:--att-fs-s) font-medium transition-colors duration-300",
                                        childOn
                                          ? "text-(--att-black)"
                                          : "text-(--att-black)/50 group-hover/sub:text-(--att-black)",
                                      )}
                                    >
                                      {child.label}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                            <li aria-hidden="true" className="h-2" />
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {(description || sidebarFooter) && (
                <div className="mt-auto shrink-0 pt-4">
                  {description ? (
                    <div
                      key={descriptionOwner.id}
                      aria-label={`${descriptionLabel} description`}
                      className="att-fade-up max-h-[38vh] overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      style={{ "--d": "0ms" } as CSSProperties}
                    >
                      <p className="att-eyebrow mb-3">{descriptionLabel}</p>
                      {description.heading && (
                        <p className="att-heading mb-2 text-(length:--att-fs-0)! leading-snug!">
                          {description.heading}
                        </p>
                      )}
                      {description.body?.map((paragraph, i) => (
                        <p
                          key={i}
                          className="att-body mt-2 text-[0.8rem]! leading-relaxed! text-(--att-black)/70!"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : (
                    sidebarFooter
                  )}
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
                    "scroll-mt-[9.5rem] pb-(--att-sp-xl) pt-(--att-sp-xl) md:scroll-mt-24",
                    next && "border-b border-(--att-line)",
                  )}
                >
                  {section.content}
                </section>
              );
            })}
          </div>
        </div>
      </AttContainer>
    </>
  );
}
