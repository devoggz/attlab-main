import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a conversation with Attlab, an independent visual communication studio in Nairobi, Kenya.",
  path: "/contact",
});

const EMAIL = "hello@attlab.studio";

const details = [
  { label: "Studio", value: "Attlab" },
  { label: "Base", value: "Nairobi, Kenya" },
  { label: "Hours", value: "Mon–Fri, 08:00–18:00 EAT" },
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
    text: "Strategy, design and production, scoped clearly so you know what you are getting.",
  },
];

export default function ContactPage() {
  return (
    <>
      <AttScrollFx />

      {/* INTRO */}
      <AttSection>
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            Contact
          </p>
          <h1 data-fx="title" className="att-mega">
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
              <p className="att-body text-[1.15rem]! leading-snug! md:text-[1.3rem]!">
                Got a brief, a deadline, or an idea still taking shape?
              </p>
              <p className="att-body text-(--att-black)/70">
                Tell us what you are making and where it needs to land. We
                will help you turn it into clear communication that connects
                with the people who matter.
              </p>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* DETAILS + BRIEF */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <div className="grid gap-(--att-sp-xl) lg:grid-cols-[1.618fr_1fr] lg:items-start">
            {/* Direct line */}
            <div>
              <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                Say hello
              </p>
              <a
                data-fx="text"
                href={`mailto:${EMAIL}`}
                className="att-heading inline-block text-[clamp(1.5rem,1rem+3vw,var(--att-fs-4))]! leading-tight! tracking-tight! wrap-anywhere underline decoration-(--att-line) decoration-1 underline-offset-8 transition-colors duration-300 hover:text-(--att-signal)! hover:decoration-(--att-signal)"
              >
                {EMAIL}
              </a>

              <dl
                data-fx="stagger"
                className="mt-(--att-sp-xl) divide-y divide-(--att-line) border-y border-(--att-line)"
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

            {/* Brief panel */}
            <div
              data-fx="text"
              className="att-on-dark flex flex-col gap-(--att-sp-md) p-(--att-sp-lg)"
            >
              <p className="att-eyebrow">Have a brief?</p>
              <h2 className="att-heading text-(length:--att-fs-3)! leading-tight!">
                The fastest way to start.
              </h2>
              <p className="att-body text-(--att-paper)/70!">
                Send a quote request and we will figure out the production
                together.
              </p>
              <div className="mt-(--att-sp-xs)">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* WHAT HAPPENS NEXT */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-lg)">
            What happens next
          </p>
          <ol
            data-fx="stagger"
            className="grid gap-(--att-sp-lg) md:grid-cols-3 md:gap-(--att-sp-md)"
          >
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="border-t border-(--att-line) pt-(--att-sp-md)"
              >
                <span className="att-index block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="att-heading mt-(--att-sp-sm) text-(length:--att-fs-2)! leading-tight!">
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
    </>
  );
}
