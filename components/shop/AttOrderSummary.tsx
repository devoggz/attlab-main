"use client";

import { AttButton } from "@/components/buttons/AttButton";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";
import { cn } from "@/lib/utils/cn";

/**
 * The live summary and the way out, in one panel: what the customer has
 * chosen, how many choices are still needed, and the hand-off to the quote
 * request. Sits at the end of the Configure chapter (anchor: #summary).
 */
export function AttOrderSummary() {
  const { product, rows, fields, errors, showErrors, submit } =
    useShopConfigurator();

  const required = fields.filter((f) => f.required);
  const outstanding = required.filter((f) => errors[f.id]);
  const ready = outstanding.length === 0;

  return (
    <div
      id="summary"
      className="mt-[var(--att-sp-lg)] scroll-mt-[9.5rem] border border-[var(--att-line)] bg-[var(--att-paper-dim)] p-5 sm:p-6 md:scroll-mt-24"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="att-eyebrow">Your selection</h3>
        <p aria-live="polite" className="att-label">
          {ready
            ? "Ready to send"
            : `${outstanding.length} ${outstanding.length === 1 ? "choice" : "choices"} to go`}
        </p>
      </div>

      {rows.length > 0 ? (
        <dl className="mt-4 grid sm:grid-cols-2 sm:gap-x-10">
          {rows.map((row) => {
            const wide = row.value.length > 56 || row.value.includes("\n");
            return (
              <div
                key={row.id}
                className={cn(
                  "flex flex-col gap-0.5 border-t border-[var(--att-line)] py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6",
                  wide && "sm:col-span-2",
                )}
              >
                <dt className="att-label shrink-0">{row.label}</dt>
                <dd className="att-body whitespace-pre-line break-words text-[0.9rem]! text-[var(--att-black)]! sm:text-right">
                  {row.value}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : (
        <p className="att-body mt-3 text-[0.9rem]! text-[var(--att-black)]/70!">
          Nothing selected yet.
        </p>
      )}

      {showErrors && outstanding.length > 0 && (
        <p className="att-body mt-3 text-[0.9rem]! text-[var(--att-black)]/85!">
          Still needed: {outstanding.map((f) => f.label).join(", ")}.
        </p>
      )}

      {product.detail.supplierNotice && (
        <p className="att-body mt-4 max-w-[38rem] border-l-2 border-[var(--att-signal)] pl-4 text-[0.85rem]! text-[var(--att-black)]/80!">
          {product.detail.supplierNotice}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--att-line)] pt-5">
        <AttButton onClick={submit} arrow>
          Continue to quote request
        </AttButton>
        <p className="att-body max-w-sm text-[0.8rem]! leading-snug! text-[var(--att-black)]/65!">
          No price is shown here. ATTLAB confirms pricing and availability in
          your quotation, and nothing is sent until you submit the request.
        </p>
      </div>
    </div>
  );
}
