import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { AttHomeServices } from "@/components/home/AttHomeServices";
import { practices } from "@/lib/content/practices";
import { AttHeroField } from "@/components/home/AttHeroField";
import { AttHeroGrid } from "@/components/home/AttHeroGrid";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroIntro } from "@/components/motion/AttHeroIntro";
import { AttHomeStack } from "@/components/motion/AttHomeStack";
import { getProjects } from "@/lib/api/projects";

// Rendered per-request since Work archive data is backend-owned (M03).
export const dynamic = "force-dynamic";

// How many projects the homepage shows (2 rows of 3).
const HOME_COUNT = 4;

// Homepage order (slugs from the Work archive).
const HOME_ORDER = [
  "gruth-verification-platform",
  "kova-logistics",
  "africa-re-examined-through-lens-and-pen",
  "the-flipflopi-project",
];

// Services shown on the homepage accordion (ids from lib/content/practices.ts).
const HOME_SERVICE_IDS = ["branding", "advertising", "film", "web", "ux-ui", "systems"];

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0];

const HEADLINE_LINES = [["Make", "ideas", "work"]];
const SUBCOPY =
  "We turn ideas into brands, digital experiences and systems that move businesses forward.";
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const { data: projects } = await getProjects();

  // Selected work: fixed order, by project slug.
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const ordered = HOME_ORDER.map((slug) => bySlug.get(slug)).filter(
    (p): p is (typeof projects)[number] => Boolean(p),
  );

  const clients = Array.from(new Set(projects.map((p) => p.client)));

  // Services accordion: chosen services, linked to their practice on /services.
  const allServices = practices.flatMap((practice) =>
    practice.services.map((service) => ({ practice, service })),
  );
  const homeServices = HOME_SERVICE_IDS.flatMap((id) => {
    const hit = allServices.find((entry) => entry.service.id === id);
    return hit
      ? [
          {
            id: hit.service.id,
            title: hit.service.title,
            copy: firstSentence(hit.service.copy),
            href: `/services#${hit.practice.id}`,
          },
        ]
      : [];
  });

  return (
    <>
      {/* Scroll animations (GSAP) — driven by the data-fx attributes below */}
      <AttScrollFx />
      {/* Hero intro timeline (GSAP) — driven by the data-hero attributes */}
      <AttHeroIntro />
      {/* Stacking scroll: sections replace each other (GSAP, scrubbed) */}
      <AttHomeStack />

      {/* If JavaScript is off, show the hero instead of leaving it hidden */}
      <noscript>
        <style>{`[data-hero]{opacity:1!important}`}</style>
      </noscript>

      <section
        data-hero-root
        className="sticky top-0 z-0 h-100svh min-h-100svh p-3 md:p-4"
        aria-label="Introduction"
      >
        <AttHeroField className="att-hero flex! h-auto! min-h-[calc(100svh-7.5rem)] flex-col! items-center! justify-center! gap-(--att-sp-md) bg-transparent! py-(--att-sp-lg) text-(--hero-fg)! md:gap-(--att-sp-lg) md:py-(--att-sp-xl)">
          <AttHeroGrid />
          <div
            data-fx="hero"
            className="pointer-events-none relative -top-2 flex w-full flex-col items-center px-1 text-center md:-top-4 lg:-top-6"
          >
            <h1
              data-hero="headline"
              className="att-statement mx-auto w-full max-w-6xl! text-[clamp(2.5rem,11.5vw,8.5rem)]! leading-none! tracking-[-0.03em]! text-(--hero-fg)!"
            >
              {HEADLINE_LINES.map((line, li) => (
                <span key={li} className="block">
                  {line.map((word, wi) => (
                    <span key={`${word}-${wi}`}>
                      <span className="att-hw">
                        <span className="att-hw-i" data-hero-word>
                          {word}
                        </span>
                      </span>
                      {wi < line.length - 1 ? " " : null}
                    </span>
                  ))}
                  <span
                    data-hero-dot
                    className="att-dot inline-block"
                    aria-hidden="true"
                  />
                  <span className="sr-only">.</span>
                </span>
              ))}
              <span className="sr-only">
                {" "}
                — Attlab, a branding, print, digital and film studio
              </span>
            </h1>

            <div
              data-hero="sub"
              className="pointer-events-auto mt-(--att-sp-md) flex w-full max-w-136 flex-col items-center md:mt-(--att-sp-lg)"
            >
              <p className="att-body max-w-88 text-[0.95rem]! text-balance text-(--hero-fg-muted)! sm:max-w-none sm:text-[1.05rem]! md:text-[1.1rem]!">
                {SUBCOPY}
              </p>
            </div>

            {/* Buttons: side by side and compact on mobile (equal minimum
                width so the pair looks balanced), wrapping and centered
                only if the screen is very narrow. */}
            <div
              data-hero="cta"
              className="pointer-events-auto mt-(--att-sp-md) flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              <AttButton
                href="/request-a-quote"
                arrow
                className="min-w-34 justify-center sm:min-w-0"
              >
                Start a project
              </AttButton>
              <AttButton
                href="/work"
                variant="secondary"
                className="min-w-34 justify-center border-(--hero-fg)! text-(--hero-fg)! sm:min-w-0"
              >
                View work
              </AttButton>
            </div>
          </div>

          {/* Scroll cue — centered, animated, clickable (jumps to #about).
              Kept in normal flow so it never overlaps the buttons on small
              screens. */}
          <div
            data-hero="cue"
            className="att-hero-meta relative! inset-auto! flex w-full justify-center! justify-items-center! text-center! text-(--hero-fg)!"
          >
            <a
              href="#about"
              aria-label="Scroll down to about us"
              className="att-scroll-cue pointer-events-auto flex flex-col items-center gap-3 text-(--hero-fg)!"
            >
              <span className="att-label">EXPLORE</span>
              <span className="att-scroll-track" aria-hidden="true">
                <span className="att-scroll-square" />
              </span>
            </a>
          </div>
        </AttHeroField>
      </section>

      {/* WHO WE ARE — small eyebrow left, large statement right */}
      <AttSection
        id="about"
        data-stack="about"
        className="relative z-10 bg-(--att-paper)"
      >
        <AttContainer>
          <div className="grid gap-(--att-sp-lg) lg:grid-cols-[1fr_2.618fr] lg:gap-(--att-sp-xl)">
            <div className="flex flex-row items-end justify-between lg:flex-col lg:items-start lg:justify-between">
              <h2 data-rv className="att-eyebrow">
                Who we are
              </h2>
              <span
                data-rv
                aria-hidden="true"
                className="block size-(--att-sp-xl) bg-(--att-signal) lg:mt-(--att-sp-2xl)"
              />
            </div>

            <div data-rv className="min-w-0">
              <p
                data-scrub-text
                className="att-heading max-w-160 text-(length:--att-fs-2)! leading-[1.3]! font-medium! tracking-tight! text-(--att-black)!"
              >
                We are a Nairobi-based visual communication studio working at
                the intersection of strategy, design, and technology. We help
                you turn ideas into clear communication, build brands with a
                distinct point of view, and create experiences that connect with
                the people who matter.
              </p>
              <div className="mt-(--att-sp-lg) border-t border-(--att-line) pt-(--att-sp-md)">
                <AttButton href="/about" arrow>
                  More about us
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* SELECTED WORK — follows About */}
      <AttSection
        id="work"
        data-stack="work"
        className="relative z-10 bg-(--att-paper)"
      >
        <AttContainer>
          <div className="flex items-end justify-between gap-(--att-sp-md)">
            <h2 data-rv className="att-eyebrow">
              Featured works
            </h2>
            <div data-rv>
              <AttButton href="/work" arrow>
                View all projects
              </AttButton>
            </div>
          </div>

          <div className="att-work-grid mt-(--att-sp-lg) flex flex-col gap-y-10 lg:mt-(--att-sp-xl) lg:gap-y-6">
            {[ordered.slice(0, 2), ordered.slice(2, 11)].map((row, r) => (
              <div
                key={r}
                className={`grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:h-[clamp(19rem,30vw,32rem)] lg:gap-6 ${
                  r === 0
                    ? "lg:grid-cols-[1.618fr_1fr]"
                    : "lg:grid-cols-[1fr_1.618fr]"
                }`}
              >
                {row.map((project) => (
                  <div
                    key={project.id}
                    data-rv
                    className="min-w-0 lg:flex lg:h-full lg:flex-col"
                  >
                    <AttProjectCard
                      project={project}
                      variant="tile"
                      shape="fill"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      {/* SERVICES — minimal accordion, same grid as Who we are */}
      <AttSection
        id="services"
        data-stack="services"
        className="relative z-10 bg-(--att-paper)"
      >
        <AttContainer>
          <div className="flex items-end justify-between gap-(--att-sp-md)">
            <h2 data-rv className="att-eyebrow">
              Services
            </h2>
            <div data-rv>
              <AttButton href="/services" arrow>
                See all services
              </AttButton>
            </div>
          </div>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-lg) lg:mt-(--att-sp-xl) lg:grid-cols-[1fr_2.618fr] lg:gap-(--att-sp-xl)">
            <p
              data-rv
              className="att-heading max-w-[12em] text-(length:--att-fs-2)! leading-[1.15]! font-medium! tracking-tight! text-(--att-black)!"
            >
              Two practices. One connected approach.
            </p>
            <AttHomeServices items={homeServices} />
          </div>
        </AttContainer>
      </AttSection>

      {/* CLIENTS */}
      {/* {clients.length > 0 && (
        <section
          aria-label="Selected clients"
          className="overflow-hidden border-y border-[var(--att-line)] bg-[var(--att-paper)] py-6"
        >
          <AttContainer className="mb-4">
            <p className="att-eyebrow">Selected clients</p>
          </AttContainer>
          <div className="att-marquee">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="flex shrink-0 items-center"
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {clients.map((client) => (
                  <li
                    key={client}
                    className="att-heading flex items-center gap-8 whitespace-nowrap pr-8 text-2xl! normal-case md:text-3xl!"
                  >
                    {client}
                    <span
                      className="size-2.5 bg-[var(--att-signal)]"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
      )} */}

      {/* CTA — centred: eyebrow, headline, line and actions. */}
      <AttSection data-stack="cta" className="relative z-10 bg-(--att-paper)">
        <AttContainer className="flex flex-col items-center text-center">
          <p data-rv className="att-eyebrow mb-(--att-sp-md)">
            Start a project
          </p>
          <h2 data-fx="title" className="att-mega text-center">
            The fastest way
            <span className="att-mega-accent"> to start</span>
            <span className="att-dot" aria-hidden="true" />
          </h2>
          <p
            data-rv
            className="att-body mt-(--att-sp-md) max-w-md text-(--att-black)/70!"
          >
            Send it over. We&apos;ll figure out the production.
          </p>
          <div
            data-rv
            className="mt-(--att-sp-lg) flex flex-wrap justify-center gap-3"
          >
            <AttButton href="/request-a-quote" arrow>
              Send a brief
            </AttButton>
            <AttButton href="/contact" variant="secondary">
              Contact
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
