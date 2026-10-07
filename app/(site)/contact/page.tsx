import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";
import { AttSpec } from "@/components/typography/AttSpec";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with ATTLAB — Nairobi, Kenya.",
};

export default function ContactPage() {
  return (
    <>
      <AttPageHeader
        eyebrow="CONTACT"
        title="Let's talk production."
        description="Have a brief, a deadline, or just an idea? Tell us what you're making."
      />

      <AttSection>
        <AttContainer className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <AttSpec label="STUDIO" value="ATTLAB" />
            <AttSpec label="BASE" value="NAIROBI, KENYA" />
            <AttSpec label="EMAIL" value="HELLO@ATTLAB.STUDIO" />
            <AttSpec label="HOURS" value="MON–FRI, 08:00–18:00 EAT" />
          </div>

          <div className="att-card p-6">
            <p className="att-eyebrow mb-2">HAVE A BRIEF?</p>
            <p className="att-body mb-6 text-[var(--att-black)]/70">
              The fastest way to start is a quote request — tell us what
              you&apos;re making and we&apos;ll figure out the production.
            </p>
            <AttButton href="/request-a-quote" arrow>Start a project</AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}