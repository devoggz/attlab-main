import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroGrid } from "@/components/home/AttHeroGrid";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a conversation with Attlab, a visual communication and digital systems studio in Nairobi, Kenya.",
  path: "/contact",
});

const EMAIL = "hello@attlab.studio";

const details = [
  { label: "Studio", value: "Attlab" },
  { label: "Base", value: "Nairobi, Kenya" },
  { label: "Hours", value: "Monday to Friday, 08:00 to 18:00 EAT" },
];

const steps = [
  {
    title: "Share the brief",
    text: "Send us the idea, the audience and the deadline. Rough is fine.",
  },
  {
    title: "We respond",
    text: "We read it properly, then come back with questions and a first view on direction.",
  },
  {
    title: "Scope and quote",
    text: "Strategy, design and technology, scoped clearly so you know what you are getting.",
  },
];

export default function ContactPage() {
  return (
    <>
      <AttScrollFx />

      {/* INTRO */}
      <AttSection data-glow-host className="relative isolate overflow-hidden">
        <AttHeroGrid />
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            Contact
          </p>
          <h1 data-fx="title" className="att-mega text-balance">
            Let&apos;s
            <br />
            <span className="att-mega-accent">talk</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h1>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
            >
              <p className="att-body max-w-[34rem] text-[1.15rem]! leading-snug! md:text-[1.3rem]!">
                Got a brief, a deadline, or an idea still taking shape?
              </p>
              <p className="att-body max-w-[34rem] text-(--att-black)/70">
                Tell us what you are making, building or fixing, and where it
                needs to land. We will help you turn it into clear
                communication, a better digital experience or a system that
                works.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
                <AttButton href={`mailto:${EMAIL}`} variant="secondary">
                  Email us
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* DETAILS */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  Say hello
                </p>
                <a
                  data-fx="text"
                  href={`mailto:${EMAIL}`}
                  className="att-mega att-mega-sm inline-block text-[clamp(1.4rem,0.9rem+2.6vw,var(--att-fs-4))]! leading-tight! wrap-anywhere underline decoration-(--att-line) decoration-1 underline-offset-8 transition-colors duration-300 hover:text-(--att-signal)! hover:decoration-(--att-signal)"
                >
                  {EMAIL}
                </a>
              </div>

              <dl
                data-fx="stagger"
                className="divide-y divide-(--att-line) border-y border-(--att-line) md:col-span-2 md:ml-2"
              >
                {details.map((d) => (
                  <div
                    key={d.label}
                    className="flex items-baseline justify-between gap-6 py-(--att-sp-sm)"
                  >
                    <dt className="att-label">{d.label}</dt>
                    <dd className="att-body text-right">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* WHAT HAPPENS NEXT */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            What happens next
          </p>
          <h2 data-fx="title" className="att-mega text-balance">
            Three steps.
            <br />
            <span className="att-mega-accent">No guesswork</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>

          <ol
            data-fx="stagger"
            className="mt-(--att-sp-lg) grid border-t border-(--att-black)/15 md:grid-cols-3 lg:mt-(--att-sp-xl)"
          >
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="group border-b border-(--att-black)/15 py-(--att-sp-md) md:border-b-0 md:py-(--att-sp-lg) md:pr-(--att-sp-md)"
              >
                <span className="att-index block transition-colors duration-300 group-hover:text-(--att-signal)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="att-heading mt-(--att-sp-sm) text-(length:--att-fs-2)! leading-tight! transition-colors duration-300 group-hover:text-(--att-signal)">
                  {step.title}
                </h3>
                <p className="att-body mt-(--att-sp-xs) max-w-[26rem] text-(--att-black)/70!">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </AttContainer>
      </AttSection>

      {/* CTA */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer className="flex flex-col items-center text-center">
          <p data-fx="text" className="att-label">
            Have a brief?
          </p>
          <h2
            data-fx="title"
            className="att-mega mt-(--att-sp-md) text-balance text-center"
          >
            The fastest way
            <br />
            <span className="att-mega-accent">to start</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>
          <p
            data-fx="text"
            className="att-body mt-(--att-sp-md) max-w-[28rem] text-(--att-black)/70"
          >
            Send a quote request and we will figure out the work together.
          </p>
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
