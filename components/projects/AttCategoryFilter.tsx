import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export function AttCategoryFilter({
  categories,
  active,
}: {
  categories: string[];
  active?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/work"
        className={cn(
          "att-mono border px-3 py-1.5 text-xs uppercase tracking-wide transition-colors",
          !active
            ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
            : "border-[var(--att-line)] text-[var(--att-black)]/70 hover:border-[var(--att-black)]"
        )}
      >
        All
      </Link>
      {categories.map((category) => (
        <Link
          key={category}
          href={`/work?category=${encodeURIComponent(category)}`}
          className={cn(
            "att-mono border px-3 py-1.5 text-xs uppercase tracking-wide transition-colors",
            active === category
              ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
              : "border-[var(--att-line)] text-[var(--att-black)]/70 hover:border-[var(--att-black)]"
          )}
        >
          {category}
        </Link>
      ))}
    </div>
  );
}
