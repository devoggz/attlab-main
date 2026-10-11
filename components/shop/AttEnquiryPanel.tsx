"use client";

import { AttButton } from "@/components/buttons/AttButton";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";

/** Section E — hands the configuration to the existing quote request. */
export function AttEnquiryPanel() {
  const { product, submit } = useShopConfigurator();

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Enquiry
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Send your configuration as a quote request.
      </p>
      <p className="att-body mt-[var(--att-sp-sm)] max-w-[38rem] text-[0.95rem]! text-[var(--att-black)]/70!">
        Your selections are carried over, so you won&apos;t need to enter them
        again. On the next step you add your contact details and a deadline.
        Nothing is submitted until you send the request there.
      </p>

      {product.detail.supplierNotice && (
        <p className="att-body mt-[var(--att-sp-sm)] max-w-[38rem] border-l-2 border-[var(--att-signal)] pl-4 text-[0.95rem]! text-[var(--att-black)]/80!">
          {product.detail.supplierNotice}
        </p>
      )}

      <div className="mt-[var(--att-sp-md)] flex flex-wrap gap-3">
        <AttButton onClick={submit} arrow>
          Continue to quote request
        </AttButton>
        <AttButton href="/shop" variant="secondary">
          Back to shop
        </AttButton>
      </div>
    </div>
  );
}
