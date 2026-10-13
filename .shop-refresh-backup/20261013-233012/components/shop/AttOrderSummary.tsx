"use client";

import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";

/** Section D — the live summary of what the customer has selected. */
export function AttOrderSummary() {
  const { product, rows, fields, errors, showErrors } = useShopConfigurator();

  const outstanding = fields.filter((f) => errors[f.id]);

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Order summary
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        {product.name}
      </p>

      <div aria-live="polite" className="mt-[var(--att-sp-md)] max-w-[40rem]">
        {rows.length > 0 ? (
          <dl className="divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <dt className="att-label shrink-0">{row.label}</dt>
                <dd className="att-body whitespace-pre-line break-words text-[0.95rem]! text-[var(--att-black)]! sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-8 py-3">
              <dt className="att-label">Price</dt>
              <dd className="att-mono text-right text-xs uppercase tracking-wide">
                {product.priceLabel}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="att-body text-[var(--att-black)]/70!">
            Nothing selected yet. Choose your options above.
          </p>
        )}

        <p className="att-body mt-[var(--att-sp-sm)] text-[0.9rem]! text-[var(--att-black)]/70!">
          ATTLAB confirms pricing, availability and timings in your quotation.
        </p>

        {outstanding.length > 0 && (
          <p className="att-body mt-[var(--att-sp-sm)] text-[0.9rem]! text-[var(--att-black)]/85!">
            {showErrors
              ? `Still needed: ${outstanding.map((f) => f.label).join(", ")}.`
              : `${outstanding.length} ${
                  outstanding.length === 1 ? "choice" : "choices"
                } still needed before you can enquire.`}
          </p>
        )}
      </div>
    </div>
  );
}
