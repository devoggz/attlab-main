import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { bentoSlot } from "@/lib/utils/bento";
import { AttHeroField } from "@/components/home/AttHeroField";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroIntro } from "@/components/motion/AttHeroIntro";
import { getProjects } from "@/lib/api/projects";
import { interleaveProjects } from "@/lib/utils/interleave-projects";

// Rendered per-request since Work archive data is backend-owned (M03).
export const dynamic = "force-dynamic";

// How many projects the homepage shows (2 rows of 3).
const HOME_COUNT = 6;

const HEADLINE_LINES = [["Built", "to", "Move"]];
const SUBCOPY =
  "Branding, advertising, digital and film for ambitious organisations ready to move forward.";

export default async function Home() {
  const { data: projects } = await getProjects();

  // Selected work: Print projects are replaced by Branding projects.
  // Order → featured first, then Branding, then everything else.
  const isCategory = (category: string, name: string) =>
    category.trim().toLowerCase() === name;

  const pool = projects.filter((p) => !isCategory(p.category, "print"));
  const rank = (p: (typeof pool)[number]) =>
    p.featured ? 0 : isCategory(p.category, "branding") ? 1 : 2;
  // Pick the top projects by rank, then intermix design with photography / film.
  const ordered = interleaveProjects(
    pool
      .map((p, i) => ({ p, i }))
      .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i) // stable
      .map(({ p }) => p)
      .slice(0, HOME_COUNT),
  );

  const clients = Array.from(new Set(projects.map((p) => p.client)));

  return (
    <>
      {/* Scroll animations (GSAP) — driven by the data-fx attributes below */}
      <AttScrollFx />
      {/* Hero intro timeline (GSAP) — driven by the data-hero attributes */}
      <AttHeroIntro />

      {/* If JavaScript is off, show the hero instead of leaving it hidden */}
      <noscript>
        <style>{`[data-hero]{opacity:1!important}`}</style>
      </noscript>

      <section data-hero-root className="p-3 md:p-4" aria-label="Introduction">
        <AttHeroField className="att-hero flex! h-auto! min-h-[calc(100svh-7.5rem)] flex-col! items-center! justify-center! gap-(--att-sp-md) bg-transparent! py-(--att-sp-lg) text-(--hero-fg)! md:gap-(--att-sp-lg) md:py-(--att-sp-xl)">
          <div
            data-fx="hero"
            className="pointer-events-none relative -top-2 flex w-full flex-col items-center px-1 text-center md:-top-10 lg:-top-14"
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

      {/* ABOUT US — short intro, links through to /about */}
      {/* <AttSection id="about">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-md) md:grid-cols-4 md:items-end">
              <div className="md:col-span-2">
                <h2 data-fx="title" className="att-mega">
                  About
                  <br />
                  <span className="att-mega-accent">us</span>
                </h2>
              </div>
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-[1.05rem]! leading-snug!">
                  Attlab is an independent visual communication studio working
                  at the intersection of strategy, design, and technology.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We help organisations turn complex ideas into clear
                  communication, build brands with a distinct point of view, and
                  create experiences that connect with the people who matter.
                </p>
                <div>
                  <AttButton href="/about" arrow>
                    More about us
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection> */}

      {/* SELECTED WORK — follows About */}
      <AttSection id="work">
        <AttContainer>
          <div className="att-split">
            <div>
              <h2 data-fx="title" className="att-mega">
                Featured
                <br />
                <span className="att-mega-accent">Works</span>
              </h2>
            </div>
            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end"
            >
              {/* <p className="att-body text-(--att-black)/70">
                Print, photography and film for organisations that have
                something worth saying.
              </p> */}
              <div className="mt-(--att-sp-md)">
                <AttButton href="/work" arrow>
                  View all projects
                </AttButton>
              </div>
            </div>
          </div>

          {/* Bento grid: tiles of different sizes that interlock with no gaps. Hovering a
              card softly fades the others (.att-work-grid, see globals.css). */}
          <div className="att-work-grid mt-(--att-sp-lg) grid grid-flow-dense grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-(--att-sp-xl) lg:auto-rows-[clamp(13rem,19vw,20rem)] lg:grid-cols-12 lg:gap-6">
            {ordered.map((project, i) => (
              <div
                key={project.id}
                data-fx="text"
                className={`min-w-0 sm:max-lg:[&:nth-child(odd):last-child]:col-span-2 ${bentoSlot(i, ordered.length)}`}
              >
                <AttProjectCard project={project} variant="tile" shape="fill" />
              </div>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      {/* HOW WE WORK */}
      {/* <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            How we work
          </p>
          <ol
            data-fx="stagger"
            className="grid grid-cols-2 border-t border-[var(--att-black)]/15 md:grid-cols-4"
          >
            {process.map((step, i) => (
              <li
                key={step}
                className="group border-b border-[var(--att-black)]/15 py-[var(--att-sp-md)] pr-[var(--att-sp-sm)] md:border-b-0 md:py-[var(--att-sp-lg)]"
              >
                <span className="att-index block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="att-heading mt-[var(--att-sp-sm)] block text-[var(--att-fs-3)]! uppercase transition-colors duration-200 group-hover:text-[var(--att-signal)]">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </AttContainer>
      </AttSection> */}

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
      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer className="flex flex-col items-center text-center">
          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            Start a project
          </p>
          <h2 data-fx="title" className="att-mega text-center">
            Let&apos;s
            <span className="att-mega-accent"> Talk</span>
            <span className="att-dot" aria-hidden="true" />
          </h2>
          <p
            data-fx="text"
            className="att-body mt-[var(--att-sp-md)] max-w-md text-[var(--att-fs-1)]! text-[var(--att-black)]/70!"
          >
            Send it over. We&apos;ll figure out the production.
          </p>
          <div
            data-fx="text"
            className="mt-[var(--att-sp-lg)] flex flex-wrap justify-center gap-3"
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
