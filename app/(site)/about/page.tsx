import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroGrid } from "@/components/home/AttHeroGrid";
import { AttThinkGraphic } from "@/components/motion/AttThinkGraphic";
import { visualCommunication, digitalProducts } from "@/lib/content/practices";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "We bring strategy, design and technology together to help businesses communicate with clarity, build meaningful experiences and work better.",
  path: "/about",
});

const rule = "border-t border-(--att-line)";

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
      {n} {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Remove this line if <AttScrollFx /> already lives in your root layout */}
      <AttScrollFx />

      {/* 01 INTRODUCTION */}
      <AttSection data-glow-host className="relative isolate overflow-hidden">
        <AttHeroGrid />
        <AttContainer>
          <Eyebrow n="01">Introduction</Eyebrow>
          <h1 data-fx="title" className="att-mega text-balance">
            We turn ideas
            <br />
            into <span className="att-mega-accent">things that work</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h1>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
            >
              <p className="att-body max-w-[34rem] text-[1.15rem]! leading-snug! md:text-[1.3rem]!">
                We bring strategy, design and technology together to help
                businesses communicate with clarity, build meaningful
                experiences and work better. From shaping a brand and producing
                its campaigns to designing digital products and connecting the
                systems behind its operations, we turn complex ideas into
                purposeful, well-crafted solutions.
              </p>
              <p className="att-body max-w-[34rem] text-(--att-black)/70">
                We believe good work should do more than look right. It should
                make sense, solve a problem and move something forward. That
                means understanding the bigger picture before getting into the
                details, making deliberate decisions and creating work that
                delivers value beyond the initial brief.
              </p>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* 02 TWO CONNECTED PRACTICES */}
      <AttSection className={rule}>
        <AttContainer>
          <Eyebrow n="02">Two connected practices</Eyebrow>
          <h2 data-fx="title" className="att-mega text-balance">
            One studio.
            <br />
            <span className="att-mega-accent">Two connected practices</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>

          <div className="mt-(--att-sp-lg) lg:mt-(--att-sp-xl)">
            <AttColumnRules>
              <div className="grid md:grid-cols-4">
                {[visualCommunication, digitalProducts].map((p, i) => (
                  <div
                    key={p.id}
                    data-fx="text"
                    className={`group flex flex-col gap-(--att-sp-md) border-t border-(--att-black)/15 py-(--att-sp-lg) md:col-span-2 ${
                      i === 1 ? "md:pl-2" : "md:pr-(--att-sp-md)"
                    }`}
                  >
                    <span className="att-index block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="att-mega att-mega-sm transition-colors duration-300 group-hover:text-(--att-signal)">
                      {p.label}
                    </h3>
                    <p className="att-heading text-[clamp(1.2rem,1.8vw,1.6rem)]! leading-[1.1]! text-(--att-signal)">
                      {p.headline}
                    </p>
                    {p.intro.map((t, j) => (
                      <p
                        key={j}
                        className={`att-body max-w-[30rem] ${
                          j === 0 ? "" : "text-(--att-black)/70"
                        }`}
                      >
                        {t}
                      </p>
                    ))}
                    <div className="mt-(--att-sp-xs)">
                      <AttButton
                        href={`/services#${p.id}`}
                        variant="secondary"
                        arrow
                      >
                        See the services
                      </AttButton>
                    </div>
                  </div>
                ))}
              </div>
            </AttColumnRules>
          </div>
        </AttContainer>
      </AttSection>

      {/* 03 OUR APPROACH (interactive graphic) */}
      <AttSection className={rule}>
        <AttContainer>
          <Eyebrow n="03">Our approach</Eyebrow>
          <h2 data-fx="title" className="att-mega text-balance">
            Design with intent.
            <br />
            <span className="att-mega-accent">Build with purpose</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>

          <div
            data-fx="text"
            className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)"
          >
            <p className="att-body max-w-[34rem] text-[1.05rem]! md:col-span-2">
              Our approach starts with understanding, not assumptions. We take
              the time to identify the problem, clarify the objective and
              establish what a successful outcome should look like before
              deciding on the solution.
            </p>
            <div className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2">
              <p className="att-body max-w-[34rem] text-(--att-black)/70">
                From there, we move between strategy, exploration, design and
                implementation with a focus on clarity at every stage. We pay
                attention to the details without losing sight of the bigger
                picture, balancing creative ambition with technical feasibility
                and commercial reality.
              </p>
              <p className="att-body max-w-[34rem] text-(--att-black)/70">
                The result is work that is considered in its thinking, precise
                in its execution and built to serve a purpose.
              </p>
            </div>
          </div>

          <div
            data-fx="text"
            className="mt-(--att-sp-xl) border-t border-(--att-black)/15 pt-(--att-sp-lg)"
          >
            <p className="att-label mb-(--att-sp-md) opacity-60">
              How we think
            </p>
            <AttThinkGraphic />
          </div>
        </AttContainer>
      </AttSection>

      {/* 04 COLLABORATION */}
      <AttSection className={rule}>
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <Eyebrow n="04">Collaboration</Eyebrow>
                <h2 data-fx="title" className="att-mega text-balance">
                  A partner
                  <br />
                  <span className="att-mega-accent">in the process</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
              </div>
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body max-w-[34rem] text-[1.05rem]!">
                  We work collaboratively, bringing the right mix of creative
                  and technical thinking to each engagement. Some projects call
                  for a focused specialist. Others need a connected approach
                  across brand, digital experience and operations.
                </p>
                <p className="att-body max-w-[34rem] text-(--att-black)/70">
                  We shape our involvement around the challenge rather than
                  forcing every client into the same process. We value direct
                  communication, thoughtful collaboration and a shared
                  understanding of what we are working towards.
                </p>
                <p className="att-body max-w-[34rem] text-(--att-black)/70">
                  Our role is to bring clarity to the challenge, direction to
                  the process and care to the work.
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

      {/* 05 LOOKING AHEAD */}
      <AttSection className={rule}>
        <AttContainer>
          <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
            <div className="md:col-span-2">
              <Eyebrow n="05">Looking ahead</Eyebrow>
              <h2 data-fx="title" className="att-mega text-balance">
                Built for
                <br />
                <span className="att-mega-accent">what comes next</span>
                <span className="att-dot" aria-hidden="true" />
                <span className="sr-only">.</span>
              </h2>
            </div>
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
            >
              <p className="att-body max-w-[34rem] text-[1.05rem]!">
                Businesses are constantly evolving. The way they communicate,
                serve customers and operate internally must evolve with them.
              </p>
              <p className="att-body max-w-[34rem] text-(--att-black)/70">
                We see design and technology as connected tools for navigating
                that change. By combining creative thinking with practical
                systems, we help businesses build stronger identities, better
                experiences and more effective ways of working.
              </p>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* CLOSING + CTA */}
      <AttSection className={rule}>
        <AttContainer className="flex flex-col items-center text-center">
          <p data-fx="text" className="att-label">
            Attlab is where communication meets capability.
          </p>
          <h2
            data-fx="title"
            className="att-mega mt-(--att-sp-md) text-balance text-center"
          >
            Have a challenge in mind?
            <br />
            <span className="att-mega-accent">Let&apos;s work through it</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>
          <div data-fx="text" className="mt-(--att-sp-lg)">
            <AttButton href="/contact" arrow>
              Start a conversation
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
