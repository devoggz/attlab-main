import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";

export const metadata: Metadata = {
  title: "About",
  description:
    "ATTLAB is an independent creative and production studio working across advertising, print, digital and film.",
};

export default function AboutPage() {
  return (
    <>
      <AttPageHeader eyebrow="ABOUT" title="We like making things." />

      <AttSection>
        <AttContainer>
          <div className="att-body max-w-2xl space-y-5 text-lg">
            <p>Ideas are only useful when they become real.</p>
            <p>
              We work across advertising, print, digital and film — an
              independent creative and production studio, not a printing
              company, not a template agency.
            </p>
            <p>
              Sometimes that&apos;s a campaign. Sometimes a publication.
              Sometimes a documentary. The brief decides the medium, not the
              other way round.
            </p>
            <p className="att-mono text-[var(--att-signal)]">
              We think. We make. We produce. We deliver.
            </p>
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)] bg-[var(--att-paper-dim)]">
        <AttContainer>
          <p className="att-eyebrow mb-4">HOW WE WORK</p>
          <div className="flex flex-wrap gap-x-2 gap-y-2">
            {["Think", "Make", "Produce", "Deliver"].map((step, i, arr) => (
              <div key={step} className="flex items-center gap-2">
                <span className="att-mono border border-[var(--att-black)] px-3 py-1.5 text-sm uppercase tracking-wide">
                  {step}
                </span>
                {i < arr.length - 1 && (
                  <span className="att-mono text-[var(--att-signal)]">→</span>
                )}
              </div>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <h2 className="att-heading max-w-xl">Have a brief?</h2>
          <p className="att-body mt-4 max-w-md text-[var(--att-black)]/70">
            Let&apos;s make it properly.
          </p>
          <div className="mt-6">
            <AttButton href="/request-a-quote" arrow>
              Send a brief
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}