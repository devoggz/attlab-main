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

function AttProjectTile({
  project,
  size,
}: {
  project: Project;
  size: "sm" | "lg";
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="att-work-card group flex h-full flex-col gap-4"
    >
      <div
        className={cn(
          "relative overflow-hidden bg-[var(--att-ink)]",
          size === "sm"
            ? "aspect-[4/5]"
            : "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-0 lg:flex-1",
        )}
      >
        <AttArtwork tone={toneForCategory[project.category] ?? "ink"} />
        <span className="att-label absolute left-3 top-3 bg-[var(--att-paper)] px-2 py-1 text-[var(--att-black)]!">
          {project.category}
        </span>
        <span
          className="att-work-badge absolute right-3 top-3 grid size-10 place-items-center bg-[var(--att-signal)] text-lg text-[var(--att-black)]"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>

      <div className="flex min-h-[3.75rem] items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="att-heading text-base! leading-snug! decoration-[var(--att-signal)] decoration-2 underline-offset-4 group-hover:underline sm:text-lg!">
            {project.title}
          </h3>
          <p className="att-label mt-1.5">{project.client}</p>
        </div>
        <p className="att-index shrink-0 pt-1">{project.year}</p>
      </div>
    </Link>
  );
}
