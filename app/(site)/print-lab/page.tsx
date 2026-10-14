import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";
import { AttServiceCard } from "@/components/services/AttServiceCard";
import { printLabGroups } from "@/lib/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Print Production",
  description:
    "Corporate stationery, publications, campaign and event production, and branded materials — specified, produced and finished properly.",
  path: "/print-lab",
});

export default function PrintLabPage() {
  return (
    <>
      <AttPageHeader
        eyebrow="02 / PRINT"
        title="Things people touch."
        description="Print production for organisations that need it done properly — from a single business card to a full campaign kit."
      />

      <AttSection>
        <AttContainer>
          <div className="grid gap-8 sm:grid-cols-2">
            {printLabGroups.map((group, i) => (
              <AttServiceCard key={group.id} group={group} index={i + 1} />
            ))}
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)] bg-[var(--att-paper-dim)]">
        <AttContainer>
          <p className="att-eyebrow mb-3">SPEC SHEET</p>
          <div className="att-spec flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <span>STOCK / 130–350 GSM</span>
            <span>FINISH / MATTE, SOFT-TOUCH, GLOSS, FOIL</span>
            <span>BINDING / SADDLE-STITCH, PERFECT, WIRO</span>
            <span>FORMAT / A4, A5, CUSTOM</span>
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <h2 className="att-heading max-w-xl">Have a print job?</h2>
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