import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";
import { impactServices } from "@/lib/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Impact",
  description:
    "Advertising, print, digital and film production applied to NGOs, development organisations and institutions in Kenya.",
  path: "/impact",
});

const capabilities = ["Advertising", "Print", "Digital", "Film"];

export default function ImpactPage() {
  return (
    <>
      <AttPageHeader
        eyebrow="IMPACT / SECTOR"
        title="For organisations that have something to say."
        description="The same four capabilities — applied to NGOs, development organisations, institutions and corporate communications."
      />

      <AttSection>
        <AttContainer>
          <p className="att-eyebrow mb-4">APPLIED TO THIS SECTOR</p>
          <div className="flex flex-wrap items-center gap-2">
            {capabilities.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="att-mono border border-[var(--att-black)] px-3 py-1.5 text-sm uppercase tracking-wide">
                  {step}
                </span>
                {i < capabilities.length - 1 && (
                  <span className="att-mono text-[var(--att-signal)]">→</span>
                )}
              </div>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)] bg-[var(--att-paper-dim)]">
        <AttContainer>
          <p className="att-eyebrow mb-4">WHAT THAT LOOKS LIKE</p>
          <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 md:grid-cols-3">
            {impactServices.map((service) => (
              <p key={service} className="att-body">{service}.</p>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <h2 className="att-heading max-w-xl">Documenting a programme?</h2>
          <p className="att-body mt-4 max-w-md text-[var(--att-black)]/70">
            Send us the brief. We&apos;ll figure out the production.
          </p>
          <div className="mt-6">
            <AttButton href="/request-a-quote" arrow>
              Start a project
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}