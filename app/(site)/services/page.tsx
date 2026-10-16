import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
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
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            Practice {number}
          </p>
          <h2 data-fx="title" className="att-mega text-balance">
            {practice.label}
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4">
            <p
              data-fx="text"
              className="att-heading text-[clamp(1.4rem,2.4vw,2.1rem)]! leading-[1.1]! text-(--att-signal) md:col-span-2"
            >
              {practice.headline}
            </p>
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
            >
              {practice.intro.map((p, i) => (
                <p
                  key={i}
                  className={`att-body max-w-[34rem] ${
                    i === 0 ? "text-[1.05rem]!" : "text-(--att-black)/70"
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </AttContainer>
      </AttSection>

      <AttSection className="pt-0!">
        <AttContainer>
          <AttColumnRules>
            <div
              data-fx="stagger"
              data-fx-items=":scope > ul > li"
              className="border-t border-(--att-black)/15"
            >
              <AttServiceAccordion
                items={practice.services}
                startIndex={startIndex}
                defaultOpenFirst={startIndex === 0}
              />
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>
    </>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Remove this line if <AttScrollFx /> already lives in your root layout */}
      <AttScrollFx />

      {/* INTRO */}
      <AttSection data-glow-host className="relative isolate overflow-hidden">
        <AttHeroGrid />
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            Services
          </p>
          <h1 data-fx="title" className="att-mega text-balance">
            Two practices. <br />
            <span className="att-mega-accent">One connected approach</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h1>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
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
          <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
            <div className="md:col-span-2">
              <h2 data-fx="title" className="att-mega">
                One partner.
                <br />
                <span className="att-mega-accent">A more connected brand</span>
                <span className="att-dot" aria-hidden="true" />
                <span className="sr-only">.</span>
              </h2>
            </div>

            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
            >
              <p className="att-body text-[1.05rem]!">
                Some projects call for a single specialist. Others need brand,
                digital experience and operations working as one.
              </p>
              <p className="att-body max-w-[34rem] text-(--att-black)/70">
                Every service can be commissioned on its own. Combined, they
                share one strategy, one design language and one team, so what
                people see and how the business runs stay aligned.
              </p>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* ENQUIRY */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer className="flex flex-col items-center text-center">
          <p data-fx="text" className="att-label">
            Project enquiries
          </p>
          <h2
            data-fx="title"
            className="att-mega mt-(--att-sp-md) text-balance text-center"
          >
            Have a project
            <br />
            <span className="att-mega-accent">in mind?</span>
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
