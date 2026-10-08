import Link from "next/link";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils/cn";
import { AttArtwork, toneForCategory } from "@/components/visuals/AttArtwork";

type Props = {
  project: Project;
  /** 1-based position in the current list — rendered as "01", "02", ... */
  index?: number;
  /**
   * "row"  — the original editorial text card (work archive, related projects).
   * "tile" — image-led card for the homepage bento grid.
   */
  variant?: "row" | "tile";
  /** Tile only. "lg" cards are the wide ones in the bento. */
  size?: "sm" | "lg";
};

export function AttProjectCard({
  project,
  index,
  variant = "row",
  size = "sm",
}: Props) {
  if (variant === "tile") {
    return <AttProjectTile project={project} size={size} />;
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
 * Homepage bento tile. The whole card is one surface:
 *  - it eases up ~3% on hover / keyboard focus (and lifts above neighbours)
 *  - the artwork zooms slightly inside the frame
 *  - title and details sit INSIDE the card on a bottom gradient, sliding up
 *    on hover. On touch devices (no hover) they stay visible.
 *
 * Timing utilities use `!` so the global `a { transition-* }` rules in
 * globals.css can't override them.
 */
function AttProjectTile({
  project,
  size,
}: {
  project: Project;
  size: "sm" | "lg";
}) {
  const isLg = size === "lg";

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "att-work-card group relative block h-full overflow-hidden bg-[var(--att-ink)]",
        // soft scale + lift
        "transition-transform duration-700! ease-[var(--att-ease)]!",
        "hover:z-10 hover:scale-[1.03] focus-visible:z-10 focus-visible:scale-[1.03]",
        "motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100",
        "outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
        isLg ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto" : "aspect-[4/5]",
      )}
    >
      {/* Artwork — zooms a touch inside the frame */}
      <div
        className={cn(
          "absolute inset-0",
          "transition-transform duration-[1200ms]! ease-[var(--att-ease)]!",
          "group-hover:scale-[1.06] group-focus-visible:scale-[1.06]",
          "motion-reduce:transition-none motion-reduce:group-hover:scale-100",
        )}
      >
        <AttArtwork tone={toneForCategory[project.category] ?? "ink"} />
      </div>

      {/* Category tag + arrow badge */}
      <span className="att-label absolute left-3 top-3 z-10 bg-[var(--att-paper)] px-2 py-1 text-[var(--att-black)]!">
        {project.category}
      </span>
      <span
        className="att-work-badge absolute right-3 top-3 z-10 grid size-10 place-items-center bg-[var(--att-signal)] text-lg text-[var(--att-black)]"
        aria-hidden="true"
      >
        ↗
      </span>

      {/* Details — inside the card, revealed on hover / focus */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4",
          "bg-linear-to-t from-black/85 via-black/45 to-transparent",
          "px-3 pb-3 pt-20 sm:px-4 sm:pb-4",
          // hidden at rest
          "translate-y-3 opacity-0",
          "transition-[opacity,translate] duration-500! ease-[var(--att-ease)]!",
          // revealed on hover / keyboard focus
          "group-hover:translate-y-0 group-hover:opacity-100",
          "group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
          // touch devices have no hover: keep the details visible
          "[@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100",
          "motion-reduce:transition-none",
        )}
      >
        <div className="min-w-0">
          <h3
            className={cn(
              "att-heading leading-snug! text-white!",
              isLg ? "text-base! sm:text-xl!" : "text-sm! sm:text-lg!",
            )}
          >
            {project.title}
          </h3>
          <p className="att-label mt-1 text-white/75!">{project.client}</p>
          {isLg && (
            <p className="att-body mt-2 hidden max-w-[30rem] text-[0.9rem]! text-white/70! sm:line-clamp-2">
              {project.brief}
            </p>
          )}
        </div>
        <p className="att-index shrink-0 text-white/75!">{project.year}</p>
      </div>
    </Link>
  );
}
