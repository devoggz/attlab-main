import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttQuoteRequestForm } from "@/components/quotes/AttQuoteRequestForm";
import { getShopProductBySlug } from "@/lib/content/shop-products";

// Metadata must live in a server component; the form itself is client-side.
export const metadata = {
  title: "Request a Quote",
  description: "Start a project with ATTLAB — tell us what you're making.",
};

export default async function RequestAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  // /shop/[slug] links here with ?product=<slug> — prefill the project name.
  const { product } = await searchParams;
  const selected =
    typeof product === "string" ? getShopProductBySlug(product) : undefined;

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
            initialValues={selected ? { projectName: selected.name } : undefined}
          />
        </AttContainer>
      </AttSection>
    </>
  );
}
