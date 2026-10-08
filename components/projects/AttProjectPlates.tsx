import type { Plate } from "@/types/project";

/**
 * Text-only plates for projects that don't have photography yet.
 * Same rhythm as the image gallery — quiet tiles, one caption row.
 */
export function AttProjectPlates({ plates }: { plates: Plate[] }) {
  if (plates.length === 0) return null;

  return (
    <div
      data-fx="stagger"
      className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[1.75%]"
    >
      {plates.map((plate, i) => (
        <figure key={plate.caption}>
          <div className="flex aspect-[4/3] items-end bg-[var(--att-paper-dim)] p-5">
            <p className="att-mono text-[var(--att-signal)]">{plate.spec}</p>
          </div>
          <figcaption className="mt-3 flex items-start justify-between gap-4">
            <p className="min-w-0 text-[0.9rem] leading-snug">
              {plate.caption}
            </p>
            <p className="att-index shrink-0">
              {String(i + 1).padStart(2, "0")}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
