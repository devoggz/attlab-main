import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttServiceAccordion } from "@/components/services/AttServiceAccordion";
import { accordionServices } from "@/lib/content/service-accordion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Advertising, brand identity, print, film, photography and digital experiences. Strategy, creativity and craft in one studio.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Remove this line if <AttScrollFx /> already lives in your root layout */}
      <AttScrollFx />

      {/* INTRO */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
              Services
            </p>
            <h1 data-fx="title" className="att-mega text-balance">
              Good work deserves{" "}
              <span className="att-mega-accent">to be seen</span>
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h1>

            <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
              >
                <p className="att-body text-[1.05rem]! text-(--att-black)/80">
                  We turn ideas into visual experiences that make organisations
                  easier to recognise, understand, and remember. From the first
                  impression to the final execution, we bring strategy,
                  creativity, and craft together to make every touchpoint count.
                </p>
                <div>
                  <AttButton href="/request-a-quote" arrow>
                    Start a project
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* SERVICES */}
      <AttSection className="pt-0!">
        <AttContainer>
          <AttColumnRules>
            <div
              data-fx="stagger"
              data-fx-items=":scope > ul > li"
              className="border-t border-(--att-black)/15"
            >
              <AttServiceAccordion items={accordionServices} />
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* ONE PARTNER */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <h2 data-fx="title" className="att-mega">
                  One partner.
                  <br />
                  <span className="att-mega-accent">
                    A more connected brand
                  </span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
              </div>

              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-[1.05rem]!">
                  Different channels. One clear direction.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We bring strategy, design, and production together so your
                  communication feels like it comes from the same place, because
                  it does.
                </p>
                <div className="mt-(--att-sp-xs)">
                  <AttButton href="/request-a-quote" arrow>
                    Send a brief
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>
    </>
  );
}
