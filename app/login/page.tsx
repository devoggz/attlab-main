import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";

export default function LoginPage() {
  return (
    <AttSection>
      <AttContainer className="max-w-md">
        <AttPageHeader
          eyebrow="CLIENT LOGIN"
          title="Coming soon."
          description="The client portal is not open yet. We will follow up on your request directly."
        />
        <div className="mt-8">
          <AttButton href="/contact" arrow>
            Contact us
          </AttButton>
        </div>
      </AttContainer>
    </AttSection>
  );
}
