import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";
import { visualLabGroups } from "@/lib/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Photography, Film & Digital",
  description:
    "Photography, film and digital content across people, places, stories and content — production for brands, products and stories.",
  path: "/visual-lab",
});

export default function VisualLabPage() {
  return (
    <>
      <AttPageHeader
        eyebrow="03–04 / DIGITAL & FILM"
        title="Things people remember."
        description="Photography, film and digital content treated as storytelling, not generic media services."
      />

      <AttSection>
        <AttContainer>
          <div className="grid gap-px overflow-hidden border border-[var(--att-line)] bg-[var(--att-line)] sm:grid-cols-2">
            {visualLabGroups.map((group, i) => (
              <div key={group.id} className="bg-[var(--att-white)] p-6">
                <p className="att-index mb-2">{String(i + 1).padStart(2, "0")}</p>
                <p className="att-eyebrow mb-1">{group.title.toUpperCase()}</p>
                <p className="att-body mb-4 text-[var(--att-black)]/60">
                  {group.description}
                </p>
                <ul className="att-body space-y-1.5 text-[var(--att-black)]/80">
                  {group.items.map((item) => (
                    <li key={item}>{item}.</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <h2 className="att-heading max-w-xl">Have a shoot coming up?</h2>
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