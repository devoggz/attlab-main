import { cn } from "@/lib/utils/cn";
import type { ShopBreakdownGroup, ShopItemKind } from "@/types/shop";

const KIND_TAG: Record<ShopItemKind, string> = {
  included: "Included",
  extra: "Optional",
  customisation: "Your choice",
  quote: "Quoted separately",
};

/**
 * Section B — what the customer receives. Included items sit in solid
 * frames; everything else uses a dashed frame and a tag, so an optional
 * extra can never be mistaken for something included.
 */
export function AttProductBreakdown({
  groups,
  supplierNotice,
}: {
  groups: ShopBreakdownGroup[];
  supplierNotice?: string;
}) {
  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Breakdown
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        What you receive, what is optional and what is quoted separately.
      </p>

      <div className="mt-[var(--att-sp-lg)] flex flex-col gap-[var(--att-sp-lg)]">
        {groups.map((group) => (
          <div key={group.id} data-fx="text">
            <div className="mb-[var(--att-sp-sm)] flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="att-heading text-[1.15rem]!">{group.label}</h3>
              <span className="att-label">{KIND_TAG[group.kind]}</span>
            </div>
            {group.intro && (
              <p className="att-body mb-[var(--att-sp-sm)] max-w-[38rem] text-[0.95rem]! text-[var(--att-black)]/70!">
                {group.intro}
              </p>
            )}
            <ul className="grid gap-3 sm:grid-cols-2">
              {group.items.map((item, i) => (
                <li
                  key={item.label}
                  className={cn(
                    "border p-5",
                    group.kind === "included"
                      ? "border-[var(--att-line)]"
                      : "border-dashed border-[var(--att-black)]/30",
                  )}
                >
                  <span className="att-index block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="att-body mt-3 text-[0.95rem]! font-medium leading-snug! text-[var(--att-black)]!">
                    {item.label}
                  </p>
                  {item.note && (
                    <p className="att-body mt-1 text-[0.85rem]! text-[var(--att-black)]/65!">
                      {item.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {supplierNotice && (
        <p className="att-body mt-[var(--att-sp-lg)] max-w-[38rem] border-l-2 border-[var(--att-signal)] pl-4 text-[0.95rem]! text-[var(--att-black)]/80!">
          {supplierNotice}
        </p>
      )}
      <p className="att-body mt-[var(--att-sp-md)] max-w-[38rem] text-[0.85rem]! text-[var(--att-black)]/60!">
        Options are subject to availability and confirmed in your quotation.
        This page shows no prices, stock levels or lead times.
      </p>
    </div>
  );
}
