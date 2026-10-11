import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttQuoteRequestForm } from "@/components/quotes/AttQuoteRequestForm";
import { getShopProductBySlug } from "@/lib/content/shop-products";
import { enquiryPrefill } from "@/lib/shop/configurator";

// Metadata must live in a server component; the form itself is client-side.
export const metadata = {
  title: "Request a Quote",
  description: "Start a project with ATTLAB — tell us what you're making.",
};

type Param = string | string[] | undefined;
const first = (v: Param) => (typeof v === "string" ? v : undefined);

export default async function RequestAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: Param; qty?: Param; config?: Param }>;
}) {
  // /shop/[slug] links here with ?product=<slug> — prefill the project name.
  // Configurable products also pass ?qty= and ?config= (their summary).
  const { product, qty, config } = await searchParams;
  const slug = first(product);
  const selected = slug ? getShopProductBySlug(slug) : undefined;
  const prefill = selected
    ? enquiryPrefill(selected, { qty: first(qty), config: first(config) })
    : undefined;

  return (
    <>
      <AttPageHeader
        eyebrow="START A PROJECT"
        title="Have a brief?"
        description="Send it over. We'll figure out the production."
      />
      <AttSection>
        {/* Full-width container so the form's left edge lines up with the
            page header; the form lays out its own sidebar + panel. */}
        <AttContainer>
          <AttQuoteRequestForm
            initialValues={prefill?.values}
            initialWhatAreWeMaking={prefill?.making}
          />
        </AttContainer>
      </AttSection>
    </>
  );
}
