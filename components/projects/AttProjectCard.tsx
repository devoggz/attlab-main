import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils/cn";
import { AttArtwork, toneForCategory } from "@/components/visuals/AttArtwork";

type Shape = "square" | "wide" | "large" | "standard" | "fill";

type Props = {
  project: Project;
  /** 1-based position in the current list — rendered as "01", "02", ... */
  index?: number;
  /**
   * "row"  — the original editorial text card (work archive, related projects).
   * "tile" — image-led card for the homepage bento grid.
   */
  variant?: "row" | "tile";
  /** Tile only. Image shape: square 1:1 · wide 16:9 · large 9:8 · standard 4:3. */
  shape?: Shape;
  /** Tile only. Legacy: "lg" maps to the large shape, "sm" to square. */
  size?: "sm" | "lg";
};

const aspect: Record<Shape, string> = {
  square: "aspect-square",
  wide: "aspect-[16/9]",
  large: "aspect-[9/8]",
  standard: "aspect-[4/3]",
  // Bento: 4:3 on phones / tablets; from `lg` it stretches to fill its grid cell.
  fill: "aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1",
};

export function AttProjectCard({
  project,
  index,
  variant = "row",
  shape,
  size = "sm",
}: Props) {
  if (variant === "tile") {
    return (
      <AttProjectTile
        project={project}
        shape={shape ?? (size === "lg" ? "large" : "square")}
      />
    );
  }

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col justify-between border-t border-[var(--att-line)] pt-6 transition-colors"
    >
      <div>
        <p className="att-index mb-4">
          {typeof index === "number"
            ? String(index).padStart(2, "0")
            : project.projectNumber}
        </p>
        <h3 className="att-heading text-xl group-hover:text-[var(--att-signal)]">
          {project.title}
        </h3>
        <p className="att-label mt-2">
          {project.client} · {project.category} · {project.year}
        </p>
        <p className="att-body mt-4 text-[var(--att-black)]/70">
          {project.brief}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--att-line)] pt-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {project.specifications.slice(0, 2).map((spec) => (
            <p key={spec.label} className="att-spec">
              <span>{spec.label}</span>
              <span className="text-[var(--att-black)]">{spec.value}</span>
            </p>
          ))}
        </div>
        <span className="att-label inline-flex items-center gap-1.5 group-hover:text-[var(--att-signal)]">
          View <span className="att-arrow">→</span>
        </span>
      </div>
    </Link>
  );
}

/**
 * Homepage tile: a clean, full-bleed image with the caption underneath.
 *   [ image ]
 *   Title (black, bold)                 Year
 *   CATEGORY
 *
 * Focus effect: the grid wrapper (.att-work-grid in page.tsx) greys out every
 * OTHER card while one is hovered or keyboard-focused. The rules live in
 * globals.css and target .att-work-media and .att-work-caption.
 * The active card's artwork also zooms softly inside its frame.
 */
/**
 * Homepage tile: a clean, full-bleed image with the caption underneath.
 *   [ image ]
 *   Title (black, bold)                 Year
 *   CATEGORY
 *
 * Focus effect (desktop only): the grid wrapper (.att-work-grid in page.tsx)
 * greys out every OTHER card while one is hovered or keyboard-focused. The
 * rules live in globals.css and target .att-work-media and .att-work-caption.
 * The active card's artwork also zooms softly inside its frame — that zoom is
 * handled in CSS too, so the markup carries no motion classes.
 */
function AttProjectTile({
  project,
  shape,
}: {
  project: Project;
  shape: Shape;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "att-work-card group block outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
        shape === "fill" && "lg:flex lg:min-h-0 lg:flex-1 lg:flex-col",
      )}
    >
      <div
        className={cn(
          "att-work-media relative w-full overflow-hidden bg-[var(--att-ink)]",
          aspect[shape],
        )}
      >
        <div className="absolute inset-0">
          {project.cover ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw"
              className="object-cover"
              style={
                project.cover.position
                  ? { objectPosition: project.cover.position }
                  : undefined
              }
            />
          ) : (
            <AttArtwork tone={toneForCategory[project.category] ?? "ink"} />
          )}
        </div>
      </div>

      <div className="att-work-caption mt-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="att-heading text-[0.9rem]! font-bold! normal-case! leading-snug! tracking-normal! text-(--att-black)!">
            {project.title}
          </h3>
          <p className="att-label mt-1 text-[0.65rem]! opacity-60">
            {project.category}
          </p>
        </div>
        <p className="shrink-0 text-[0.9rem] leading-snug">{project.year}</p>
      </div>
    </Link>
  );
}
