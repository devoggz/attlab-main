import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";

export const metadata: Metadata = {
  title: "About",
  description:
    "Attlab is an independent visual communication studio working at the intersection of strategy, design, and technology.",
};

const principles = [
  {
    lead: "Clarity over clutter.",
    text: "Make the message impossible to miss.",
  },
  {
    lead: "Purpose over decoration.",
    text: "Every creative decision should earn its place.",
  },
  {
    lead: "Systems over one-offs.",
    text: "Build communication that works today and stays useful tomorrow.",
  },
  {
    lead: "Execution matters.",
    text: "A good idea is only as good as its delivery.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Remove this line if <AttScrollFx /> already lives in your root layout */}
      <AttScrollFx />

      {/* INTRO */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
              About Attlab
            </p>
            <h1 data-fx="title" className="att-mega">
              Built to
              <br />
              <span className="att-mega-accent">move</span>
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h1>

            <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
              >
                <p className="att-body text-[1.15rem]! leading-snug! md:text-[1.3rem]!">
                  Attlab is an independent visual communication studio working
                  at the intersection of strategy, design, and technology.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We help organisations turn complex ideas into clear
                  communication, build brands with a distinct point of view, and
                  create experiences that connect with the people who matter.
                </p>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* BELIEF */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  What we believe
                </p>
                <h2
                  data-fx="title"
                  className="att-heading text-[clamp(1.6rem,3.4vw,2.9rem)]! leading-[1.08]!"
                >
                  How you communicate shapes how you are understood.
                </h2>
              </div>

              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-(--att-black)/70">
                  Our work spans advertising, branding, print, film,
                  photography, and digital experiences. Different disciplines,
                  one underlying belief.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We approach every project with curiosity, commercial
                  awareness, and an obsession with the details. No unnecessary
                  complexity. No design for design’s sake. Just thoughtful work
                  built around what needs to be said, who needs to hear it, and
                  what needs to happen next.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We work as a visual communication partner, bringing the right
                  thinking and creative capabilities together to move projects
                  from idea to execution.
                </p>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* CREED */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <h2 data-fx="title" className="att-mega att-mega-sm">
            Less noise.
            <br />
            More meaning.
            <br />
            <span className="att-mega-accent">Better work.</span>
          </h2>
        </AttContainer>
      </AttSection>

      {/* HOW WE THINK */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <h2 data-fx="title" className="att-mega">
            How we
            <br />
            <span className="att-mega-accent">think</span>
          </h2>

          <ol
            data-fx="stagger"
            className="mt-(--att-sp-lg) grid grid-cols-1 border-t border-(--att-black)/15 sm:grid-cols-2 md:grid-cols-4 lg:mt-(--att-sp-xl)"
          >
            {principles.map((p, i) => (
              <li
                key={p.lead}
                className="group border-b border-(--att-black)/15 py-(--att-sp-md) pr-(--att-sp-sm) md:border-b-0 md:py-(--att-sp-lg)"
              >
                <span className="att-index block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="att-heading mt-(--att-sp-sm) text-[length:var(--att-fs-3)]! uppercase transition-colors duration-300 group-hover:text-(--att-signal)">
                  {p.lead}
                </h3>
                <p className="att-body mt-(--att-sp-xs) max-w-[18rem] text-(--att-black)/70">
                  {p.text}
                </p>
              </li>
            ))}
          </ol>
        </AttContainer>
      </AttSection>

      {/* WHO WE WORK WITH */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <h2 data-fx="title" className="att-mega">
                  Who we
                  <br />
                  <span className="att-mega-accent">work with</span>
                </h2>
              </div>

              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-[1.05rem]!">
                  From ambitious startups to established organisations, we
                  partner with teams that have something worth saying and the
                  ambition to say it well.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We bring strategic thinking, creative craft, and practical
                  execution to businesses across industries, helping them show
                  up with greater clarity, consistency, and confidence.
                </p>
                <div className="mt-(--att-sp-xs)">
                  <AttButton href="/work" variant="secondary" arrow>
                    See our work
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* CTA */}
      <AttSection>
        <AttContainer className="flex flex-col items-center text-center">
          <p data-fx="text" className="att-label">
            Attlab. Built to move.
          </p>
          <h2 data-fx="title" className="att-mega mt-(--att-sp-md) text-center">
            Let&apos;s
            <span className="att-mega-accent"> Talk</span>
            <span className="att-dot" aria-hidden="true" />
          </h2>
          <div data-fx="text" className="mt-(--att-sp-lg)">
            <AttButton href="/request-a-quote" arrow>
              Start a project
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
