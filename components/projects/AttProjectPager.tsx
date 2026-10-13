import Link from "next/link";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils/cn";

function PagerLink({
  project,
  direction,
}: {
  project: Project;
  direction: "prev" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/work/${project.slug}`}
      rel={isNext ? "next" : "prev"}
      className={cn(
        "group flex flex-col gap-3 py-(--att-sp-lg) transition-colors duration-500",
        isNext ? "items-end text-right sm:pl-(--att-sp-lg)" : "items-start",
      )}
    >
      <span className="att-label flex items-center gap-2 transition-colors duration-300 group-hover:text-(--att-signal)!">
        {!isNext && (
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-1"
          >
            ←
          </span>
        )}
        {isNext ? "Next project" : "Previous project"}
        {isNext && (
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        )}
      </span>
      <span className="att-heading text-(length:--att-fs-2)! leading-tight! text-balance transition-colors duration-300 group-hover:text-(--att-signal)!">
        {project.title}
      </span>
      <span className="att-label text-(--att-black)/55!">
        {project.client} · {project.year}
      </span>
    </Link>
  );
}

/** Previous / next project, wrapping around the archive. */
export function AttProjectPager({
  prev,
  next,
}: {
  prev: Project | null;
  next: Project | null;
}) {
  if (!prev && !next) return null;
  return (
    <nav
      aria-label="More projects"
      data-fx="text"
      className="grid divide-(--att-line) sm:grid-cols-2 sm:divide-x max-sm:divide-y"
    >
      <div>{prev && <PagerLink project={prev} direction="prev" />}</div>
      <div className="max-sm:border-t max-sm:border-(--att-line)">
        {next && <PagerLink project={next} direction="next" />}
      </div>
    </nav>
  );
}
