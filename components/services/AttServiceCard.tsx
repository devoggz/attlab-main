import Link from "next/link";
import type { ServiceGroup } from "@/lib/content/services";

export function AttServiceCard({
  group,
  index,
  href,
}: {
  group: ServiceGroup;
  /** 1-based position — rendered as "01", "02", ... */
  index?: number;
  href?: string;
}) {
  return (
    <div className="border-t border-[var(--att-line)] pt-6">
      {typeof index === "number" && (
        <p className="att-index mb-3">{String(index).padStart(2, "0")}</p>
      )}
      <h3 className="att-heading text-xl uppercase">{group.title}.</h3>
      <ul className="att-body mt-4 space-y-1.5 text-[var(--att-black)]/70">
        {group.items.map((item) => (
          <li key={item}>{item}.</li>
        ))}
      </ul>
      {href && (
        <Link
          href={href}
          className="att-label mt-5 inline-flex items-center gap-1.5 hover:text-[var(--att-signal)]"
        >
          Explore <span className="att-arrow">→</span>
        </Link>
      )}
    </div>
  );
}