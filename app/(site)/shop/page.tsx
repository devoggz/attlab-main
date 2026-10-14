import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttProductCard } from "@/components/shop/AttProductCard";
import { AttButton } from "@/components/buttons/AttButton";
import { shopProducts } from "@/lib/content/shop-products";

export const metadata: Metadata = pageMetadata({
  title: "Shop",
  description:
    "Curated products for corporate and personal brands — apparel, welcome kits, hospitality print, delegate kits, digital cards and landscape prints, specified and produced by ATTLAB.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <AttPageHeader
        eyebrow="SHOP"
        title="Shop"
        description="We supply curated products for corporate and personal brands: considered pieces, specified to your identity and produced as one coherent system. Every colour, finish and material is chosen to carry your brand with the same discipline as your logo, so it is felt in the hand and not only seen on a screen."
      />

      <AttSection>
        <AttContainer>
          <div className="att-work-grid grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {shopProducts.map((product) => (
              <AttProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-[var(--att-sp-xl)] flex flex-col items-start gap-4 border-t border-[var(--att-line)] pt-[var(--att-sp-lg)] sm:flex-row sm:items-center sm:justify-between">
            <p className="att-body max-w-md">
              Need something that isn&apos;t listed? Send us the brief.
            </p>
            <AttButton href="/request-a-quote" arrow>
              Start a project
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
