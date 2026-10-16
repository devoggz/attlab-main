import Image from "next/image";
import type {
  ShopBreakdownGroup,
  ShopKitItem,
  ShopKitItemStatus,
} from "@/types/shop";

const STATUS_TAG: Record<ShopKitItemStatus, string> = {
  included: "Included",
  optional: "Optional",
  quoted: "Quoted",
};

const WORDS = [
  "No",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
];
const word = (n: number) => WORDS[n] ?? String(n);

function leadFor(kit: ShopKitItem[] | undefined): string {
  if (!kit || kit.length === 0) {
    return "What you receive, and what is quoted separately.";
  }
  const included = kit.filter((i) => i.status === "included").length;
  const optional = kit.filter((i) => i.status === "optional").length;
  if (included === 0) return "Specified to your brief and quoted separately.";

  const set = `${word(included)} ${included === 1 ? "piece" : "pieces"}, designed as one set`;
  return optional > 0
    ? `${set} — plus ${optional} optional ${optional === 1 ? "extra" : "extras"}.`
    : `${set}.`;
}

/**
 * Chapter 01 — what the customer receives.
 *
 * With a kit: every piece gets its own mockup, name and a line of copy, in
 * the same caption style as the Shop tiles. Without one (e.g. a single
 * print) the breakdown groups are listed instead.
 *
 * Underneath, one quiet two-column list holds what the customer chooses and
 * what is quoted separately. When a kit is shown, the kit grid already
 * covers the "included" and "optional" groups, so only those two remain.
 */
export function AttProductBreakdown({
  kit,
  groups,
  supplierNotice,
}: {
  kit?: ShopKitItem[];
  groups: ShopBreakdownGroup[];
  supplierNotice?: string;
}) {
  const hasKit = !!kit && kit.length > 0;
  const notes = groups.filter((g) =>
    hasKit ? g.kind === "customisation" || g.id === "quote" : true,
  );

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        {hasKit ? "The kit" : "Details"}
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        {leadFor(kit)}
      </p>

      {hasKit && (
        <ul className="mt-[var(--att-sp-lg)] grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {kit.map((item, i) => (
            <li key={item.id} data-fx="text" className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[var(--att-ink)]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width:1280px) 24vw, (min-width:640px) 40vw, 92vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--att-ease-out-expo)] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                  style={
                    item.image.position
                      ? { objectPosition: item.image.position }
                      : undefined
                  }
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3 className="att-heading text-[0.9rem]! font-bold! normal-case! leading-snug! tracking-normal!">
                  {item.name}
                </h3>
                <p className="att-label shrink-0 text-[0.65rem]! opacity-60">
                  <span className="att-index mr-2 text-[0.65rem]!">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {STATUS_TAG[item.status]}
                </p>
              </div>
              <p className="att-body mt-1.5 max-w-md text-[0.9rem]! text-[var(--att-black)]/70!">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      )}

      {notes.length > 0 && (
        <div
          data-fx="text"
          className="mt-[var(--att-sp-xl)] grid gap-x-12 gap-y-8 border-t border-[var(--att-line)] pt-[var(--att-sp-md)] md:grid-cols-2"
        >
          {notes.map((group) => (
            <div key={group.id}>
              <h3 className="att-label text-[var(--att-black)]!">
                {group.label}
              </h3>
              {group.intro && (
                <p className="att-body mt-1 text-[0.85rem]! text-[var(--att-black)]/65!">
                  {group.intro}
                </p>
              )}
              <ul className="mt-3 divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className="att-body py-2.5 text-[0.9rem]! leading-snug! text-[var(--att-black)]!"
                  >
                    {item.label}
                    {item.note && (
                      <span className="mt-0.5 block text-[0.8rem] text-[var(--att-black)]/60">
                        {item.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {supplierNotice && (
        <p className="att-body mt-[var(--att-sp-md)] max-w-[38rem] border-l-2 border-[var(--att-signal)] pl-4 text-[0.9rem]! text-[var(--att-black)]/80!">
          {supplierNotice}
        </p>
      )}
      <p className="att-body mt-[var(--att-sp-md)] max-w-[38rem] text-[0.8rem]! text-[var(--att-black)]/55!">
        Options are subject to availability and confirmed in your quotation.
      </p>
    </div>
  );
}
