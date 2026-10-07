import type { Plate } from "@/types/project";

// ATTLAB has no real project photography yet, and the brand explicitly
// avoids generic stock imagery — so gallery entries render as production
// plates (caption + spec) rather than photographs. Swap in real images
// here once ATTLAB's own photography library exists.
export function AttProjectGallery({ plates }: { plates: Plate[] }) {
  if (plates.length === 0) return null;

  return (
    <div className="grid gap-px overflow-hidden border border-[var(--att-line)] bg-[var(--att-line)] sm:grid-cols-2 lg:grid-cols-3">
      {plates.map((plate, i) => (
        <div
          key={plate.caption}
          className="flex aspect-[4/3] flex-col justify-between bg-[var(--att-paper-dim)] p-5"
        >
          <p className="att-spec">
            <span>PLATE</span>
            <span>{String(i + 1).padStart(2, "0")}</span>
          </p>
          <div>
            <p className="att-body text-sm text-[var(--att-black)]/80">
              {plate.caption}
            </p>
            <p className="att-mono mt-1 text-xs text-[var(--att-signal)]">
              {plate.spec}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
