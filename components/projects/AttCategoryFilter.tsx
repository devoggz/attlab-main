import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const chip =
  "att-mono inline-flex items-center gap-2 px-3 py-1.5 text-xs  rounded-full tracking-wide transition-colors duration-200";
const chipActive =
  " bg-[var(--att-black)] rounded-full text-[var(--att-paper)]";
const chipIdle =
  " text-[var(--att-black)]/70 hover:border-[var(--att-black)] border border-(--att-line) rounded-full hover:text-[var(--att-black)]";

/**
 * Category chips for the work archive. Server-rendered links, so filtering
 * works without JS; `scroll={false}` keeps the reader's place on the page.
 * `counts` / `total` are optional and add a small project count to each chip.
 */
export function AttCategoryFilter({
  categories,
  active,
  counts,
  total,
}: {
  categories: string[];
  active?: string;
  counts?: Record<string, number>;
  total?: number;
}) {
  const count = (n?: number) =>
    typeof n === "number" ? (
      <span aria-hidden="true" className="tabular-nums opacity-60">
        {String(n).padStart(2, "0")}
      </span>
    ) : null;

  return (
    <nav aria-label="Filter work by category" className="flex flex-wrap gap-2">
      <Link
        href="/work"
        scroll={false}
        aria-current={!active ? "page" : undefined}
        className={cn(chip, !active ? chipActive : chipIdle)}
      >
        All
      </Link>
      {categories.map((category) => (
        <Link
          key={category}
          href={`/work?category=${encodeURIComponent(category)}`}
          scroll={false}
          aria-current={active === category ? "page" : undefined}
          className={cn(chip, active === category ? chipActive : chipIdle)}
        >
          {category}
        </Link>
      ))}
    </nav>
  );
}
