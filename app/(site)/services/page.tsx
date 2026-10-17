import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroGrid } from "@/components/home/AttHeroGrid";
import { AttServiceAccordion } from "@/components/services/AttServiceAccordion";
import { practices, type Practice } from "@/lib/content/practices";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Two connected practices: Visual Communication, and Digital Products & Systems. Brand, campaigns, content, film, print, web, UX/UI, systems, automation and CRM.",
  path: "/services",
});

/* Type logic is the home page's:
   · att-eyebrow labels name a section
   · statements are sentence-case, medium weight, on the 1 : 2.618 golden grid
   · att-mega is reserved for the closing call to action */
const GOLDEN_GRID =
  "grid gap-(--att-sp-lg) lg:grid-cols-[1fr_2.618fr] lg:gap-(--att-sp-xl)";

function PracticeBlock({
  practice,
  number,
  startIndex,
}: {
  practice: Practice;
  number: string;
  startIndex: number;
}) {
  return (
    <>
      <AttSection
        id={practice.id}
        className="scroll-mt-24 border-t border-(--att-line) pb-(--att-sp-lg)!"
      >
        <AttContainer>
          <div className={GOLDEN_GRID}>
            <p data-fx="text" className="att-eyebrow self-start">
              Practice {number}
            </p>

            <div className="min-w-0">
              <h2
                data-fx="title"
                className="att-heading max-w-[14em] text-[clamp(2rem,1.2rem+3.2vw,4rem)]! leading-[1.05]! font-medium! tracking-[-0.025em]! text-(--att-black)! text-balance"
              >
                {practice.label}
                <span className="att-dot" aria-hidden="true" />
                <span className="sr-only">.</span>
              </h2>

              <p
                data-fx="text"
                className="att-heading mt-(--att-sp-md) text-[clamp(1.25rem,2vw,1.75rem)]! leading-[1.15]! font-medium! tracking-tight! text-(--att-signal)"
              >
                {practice.headline}
              </p>

              <div
                data-fx="text"
                className="mt-(--att-sp-md) flex max-w-[36rem] flex-col gap-(--att-sp-md)"
              >
                {practice.intro.map((p, i) => (
                  <p
                    key={i}
                    className={`att-body ${
                      i === 0 ? "text-[1.05rem]!" : "text-(--att-black)/70"
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="pt-0!">
        <AttContainer>
          <div className={GOLDEN_GRID}>
            <p
              data-fx="text"
              className="att-label hidden self-start pt-(--att-sp-md) opacity-60 lg:block"
            >
              {String(practice.services.length).padStart(2, "0")} services
            </p>

            <div
              data-fx="stagger"
              data-fx-items=":scope > ul > li"
              className="min-w-0 border-t border-(--att-line)"
            >
              <AttServiceAccordion
                items={practice.services}
                startIndex={startIndex}
                defaultOpenFirst={startIndex === 0}
              />
            </div>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}

export default function ServicesPage() {
  return (
    <>
      <AttScrollFx />

      {/* INTRO */}
      <AttSection data-glow-host className="relative isolate overflow-hidden">
        <AttHeroGrid />
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            Services
          </p>
          <h1
            data-fx="title"
            className="att-statement max-w-[14em] text-[clamp(2.5rem,1.2rem+6vw,6.5rem)]! leading-none! tracking-[-0.03em]! text-balance"
          >
            Two practices.
            <br />
            One connected approach
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h1>

          <div className={`mt-(--att-sp-lg) lg:mt-(--att-sp-xl) ${GOLDEN_GRID}`}>
            <span aria-hidden="true" className="hidden lg:block" />
            <div
              data-fx="text"
              className="flex max-w-[34rem] flex-col gap-(--att-sp-md)"
            >
              <p className="att-body text-[1.05rem]! text-(--att-black)/80">
                We bring creative thinking and technical execution together to
                help businesses communicate with clarity, create better digital
                experiences and build more effective ways of working.
              </p>
              <p className="att-body text-(--att-black)/70">
                From shaping a brand and producing its campaigns to designing
                digital products and connecting the systems behind business
                operations, we turn complex challenges into purposeful
                solutions.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
                <AttButton href="#digital-products-systems" variant="secondary">
                  Jump to digital
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {practices.map((practice, i) => (
        <PracticeBlock
          key={practice.id}
          practice={practice}
          number={String(i + 1).padStart(2, "0")}
          startIndex={i * 5}
        />
      ))}

      {/* HOW THE PRACTICES WORK TOGETHER */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <div className={GOLDEN_GRID}>
            <p data-fx="text" className="att-eyebrow self-start">
              Together
            </p>
            <div className="min-w-0">
              <h2
                data-fx="title"
                className="att-heading max-w-[14em] text-[clamp(2rem,1.2rem+3.2vw,4rem)]! leading-[1.05]! font-medium! tracking-[-0.025em]! text-(--att-black)! text-balance"
              >
                One partner. A more connected brand
                <span className="att-dot" aria-hidden="true" />
                <span className="sr-only">.</span>
              </h2>
              <div
                data-fx="text"
                className="mt-(--att-sp-md) flex max-w-[36rem] flex-col gap-(--att-sp-md)"
              >
                <p className="att-body text-[1.05rem]!">
                  Some projects call for a single specialist. Others need
                  brand, digital experience and operations working as one.
                </p>
                <p className="att-body text-(--att-black)/70">
                  Every service can be commissioned on its own. Combined, they
                  share one strategy, one design language and one team, so what
                  people see and how the business runs stay aligned.
                </p>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* ENQUIRY — same closing note as the home page */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer className="flex flex-col items-center text-center">
          <p data-fx="text" className="att-eyebrow">
            Project enquiries
          </p>
          <h2
            data-fx="title"
            className="att-mega mt-(--att-sp-md) text-balance text-center"
          >
            Have a project
            <span className="att-mega-accent"> in mind</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">?</span>
          </h2>
          <div data-fx="text" className="mt-(--att-sp-lg)">
            <AttButton href="/request-a-quote" arrow>
              Send a brief
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
