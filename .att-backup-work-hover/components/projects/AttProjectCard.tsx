import Link from "next/link";
import type { Project } from "@/types/project";
import { AttWorkTile } from "@/components/projects/AttWorkTile";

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
  fill: "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-0",
};

export function AttProjectCard({
  project,
  index,
  variant = "row",
  shape,
  size = "sm",
}: Props) {
  if (variant === "tile") {
    const resolved = shape ?? (size === "lg" ? "large" : "square");
    return <AttWorkTile project={project} className={aspect[resolved]} />;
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
