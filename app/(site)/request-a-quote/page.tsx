import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttQuoteRequestForm } from "@/components/quotes/AttQuoteRequestForm";

// Metadata must live in a server component; the form itself is client-side.
export const metadata = {
  title: "Request a Quote",
  description: "Start a project with ATTLAB — tell us what you're making.",
};

export default function RequestAQuotePage() {
  return (
    <>
      <AttPageHeader
        eyebrow="START A PROJECT"
        title="Have a brief?"
        description="Send it over. We'll figure out the production."
      />
      <AttSection>
        <AttContainer className="max-w-3xl">
          <AttQuoteRequestForm />
        </AttContainer>
      </AttSection>
    </>
  );
}
