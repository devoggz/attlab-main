"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type {
  GalleryId,
  ProjectGalleries,
  ProjectImage,
} from "@/types/project";
import { AttPlateGrid } from "@/components/projects/AttPlateGrid";

const TABS: { id: GalleryId; label: string }[] = [
  { id: "brand", label: "Brand design" },
  { id: "report", label: "Report design" },
  { id: "wireframes", label: "Wireframes" },
  { id: "ui", label: "UX / UI" },
  { id: "web", label: "Website" },
  { id: "photography", label: "Photography" },
  { id: "film", label: "Film" },
];

/**
 * Tabbed gallery for projects that don't use the chapter-based case study.
 * The grid itself (layout, zoom, lightbox, film player) lives in
 * AttPlateGrid, shared with the chapter sections.
 */
export function AttProjectGallery({
  galleries,
}: {
  galleries: ProjectGalleries;
}) {
  const uid = useId();
  const tabs = useMemo(
    () => TABS.filter((t) => (galleries[t.id]?.length ?? 0) > 0),
    [galleries],
  );

  const [active, setActive] = useState<GalleryId | undefined>(tabs[0]?.id);
  const [interacted, setInteracted] = useState(false);

  const current: GalleryId | undefined =
    active && tabs.some((t) => t.id === active) ? active : tabs[0]?.id;

  const select = useCallback((id: GalleryId) => {
    setActive(id);
    setInteracted(true);
  }, []);

  if (!current) return null;

  const images =
    current === "film" ? [] : (galleries[current] as ProjectImage[]);
  const videos = current === "film" ? (galleries.film ?? []) : [];

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (tabs.length < 2) return;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].id);
    document.getElementById(`${uid}-tab-${tabs[next].id}`)?.focus();
  };

  return (
    <div>
      <div className="att-split mb-[var(--att-sp-lg)]">
        <div>
          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            Gallery
          </p>
          <h2 data-fx="title" className="att-mega">
            Project
            <br />
            <span className="att-mega-accent">gallery</span>
          </h2>
        </div>

        {tabs.length > 1 && (
          <div
            data-fx="text"
            role="tablist"
            aria-label="Gallery"
            className="flex flex-wrap gap-2 lg:justify-self-end"
          >
            {tabs.map((t, i) => {
              const on = t.id === current;
              return (
                <button
                  key={t.id}
                  id={`${uid}-tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(t.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={cn(
                    "att-mono border px-3 py-1.5 text-xs uppercase tracking-wide transition-colors",
                    on
                      ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
                      : "border-[var(--att-line)] text-[var(--att-black)]/70 hover:border-[var(--att-black)]",
                  )}
                >
                  {t.label}
                  <span className="ml-2 opacity-50">
                    {galleries[t.id]?.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        key={current}
        id={`${uid}-panel`}
        role={tabs.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={tabs.length > 1 ? `${uid}-tab-${current}` : undefined}
      >
        <AttPlateGrid images={images} videos={videos} animateIn={interacted} />
      </div>
    </div>
  );
}
