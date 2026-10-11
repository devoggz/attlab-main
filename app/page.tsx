import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { AttHeroField } from "@/components/home/AttHeroField";
import { AttServiceAccordion } from "@/components/services/AttServiceAccordion";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroIntro } from "@/components/motion/AttHeroIntro";
import { expertise, type Expertise } from "@/lib/content/expertise";
import { getProjects } from "@/lib/api/projects";
import { AttHeroBuild } from "@/components/motion/AttHeroBuild"; // ← new

// Rendered per-request since Work archive data is backend-owned (M03).
export const dynamic = "force-dynamic";

type Shape = "square" | "wide" | "large";

const bento: { shape: Shape; span: string }[] = [
  { shape: "square", span: "" },
  { shape: "large", span: "col-span-2 lg:col-span-1" },
  { shape: "wide", span: "" },
  { shape: "wide", span: "" },
  { shape: "square", span: "" },
  { shape: "large", span: "col-span-2 lg:col-span-1" },
];

const rows = [
  { from: 0, to: 3, cols: "lg:grid-cols-[149fr_256fr_202fr]" },
  { from: 3, to: 6, cols: "lg:grid-cols-[202fr_149fr_256fr]" },
];

const process = ["Think", "Make", "Produce", "Deliver"];

const HEADLINE_LINES = [["Built", "to", "Move"]];
const SUBCOPY =
  "Branding, advertising, digital and film for ambitious organisations ready to move forward.";

const isService = (s: Expertise, name: string) =>
  s.title.trim().toLowerCase() === name;

const advertising = expertise.find((s) => isService(s, "advertising"));
const template = advertising ?? expertise[0];

const branding: Expertise = {
  id: "branding",
  title: "Branding",
  copy: "Identities built to be recognised and remembered — from the thinking behind the brand to every surface it appears on.",
  tags: [
    "Brand strategy",
    "Naming",
    "Logo design",
    "Visual identity",
    "Guidelines",
    "Rollout",
  ],
  tone: template.tone,
  href: template.href.replace(/advertising/i, "branding"),
};

const services: Expertise[] = (() => {
  const visible = expertise.filter((s) => !isService(s, "print"));
  const adIndex = visible.findIndex((s) => isService(s, "advertising"));
  if (adIndex === -1) return [branding, ...visible];
  return [
    ...visible.slice(0, adIndex + 1),
    branding,
    ...visible.slice(adIndex + 1),
  ];
})();

export default async function Home() {
  const { data: projects } = await getProjects();

  // Selected work: Print projects are replaced by Branding projects.
  // Order → featured first, then Branding, then everything else.
  const isCategory = (category: string, name: string) =>
    category.trim().toLowerCase() === name;

  const pool = projects.filter((p) => !isCategory(p.category, "print"));
  const rank = (p: (typeof pool)[number]) =>
    p.featured ? 0 : isCategory(p.category, "branding") ? 1 : 2;
  const ordered = pool
    .map((p, i) => ({ p, i }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i) // stable
    .map(({ p }) => p)
    .slice(0, bento.length);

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
          <AttHeroBuild />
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

          {/* Scroll cue — centered, animated, clickable (jumps to #work).
              Kept in normal flow so it never overlaps the buttons on small
              screens. */}
          <div
            data-hero="cue"
            className="att-hero-meta relative! inset-auto! flex w-full justify-center! justify-items-center! text-center! text-(--hero-fg)!"
          >
            <a
              href="#work"
              aria-label="Scroll down to selected work"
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

      {/* SELECTED WORK */}
      <AttSection id="work">
        {/* The red square handle — positioned and animated by AttScrollFx so
            the hero's scroll cue appears to pull this section up. */}
        <span data-work-handle className="att-work-handle" aria-hidden="true" />
        <AttContainer>
          <div className="att-split">
            <div>
              <h2 data-fx="title" className="att-mega">
                Selected
                <br />
                <span className="att-mega-accent">Works</span>
              </h2>
            </div>
            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end"
            >
              <p className="att-body text-(--att-black)/70">
                Print, photography and film for organisations that have
                something worth saying.
              </p>
              <div className="mt-(--att-sp-md)">
                <AttButton href="/work" arrow>
                  View all projects
                </AttButton>
              </div>
            </div>
          </div>

          {/* .att-work-grid wraps BOTH rows, so hovering a card in either row
              greys out every other card in the whole grid (see globals.css). */}
          <div className="att-work-grid mt-(--att-sp-lg) flex flex-col gap-y-12 lg:mt-(--att-sp-xl) lg:gap-y-(--att-sp-lg)">
            {rows.map((row) => {
              const slice = ordered.slice(row.from, row.to);
              if (slice.length === 0) return null;
              return (
                <div
                  key={row.from}
                  data-fx="stagger"
                  className={`grid grid-flow-dense grid-cols-2 items-start gap-x-4 gap-y-10 lg:gap-x-[1.75%] ${row.cols}`}
                >
                  {slice.map((project, j) => {
                    const slot = bento[row.from + j];
                    return (
                      <div key={project.id} className={slot.span}>
                        <AttProjectCard
                          project={project}
                          variant="tile"
                          shape={slot.shape}
                        />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </AttContainer>
      </AttSection>

      <AttSection id="services">
        <AttContainer>
          <div className="relative">
            {/* Column rules: container edges + quarter lines. Delete this
                block to drop them. Content sits above (z-10). */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 border-r border-(--att-black)/8 md:grid-cols-4"
            >
              <span className="border-l border-(--att-black)/8" />
              <span className="border-l border-(--att-black)/8" />
              <span className="hidden border-l border-(--att-black)/8 md:block" />
              <span className="hidden border-l border-(--att-black)/8 md:block" />
            </div>

            <div className="relative z-10">
              <div className="grid gap-(--att-sp-md) md:grid-cols-4 md:items-end">
                <div className="md:col-span-3">
                  <h2 data-fx="title" className="att-mega">
                    What we
                    <br />
                    <span className="att-mega-accent">make</span>
                  </h2>
                </div>
                <div data-fx="text" className="md:col-span-1 md:pl-2">
                  <p className="att-body text-[0.9rem]! text-(--att-black)/70">
                    Ideas, print, content and film — conceived and produced
                    under one roof, so the work holds together on every surface.
                  </p>
                  <div className="mt-(--att-sp-md)">
                    <AttButton href="/request-a-quote" arrow>
                      Start a project
                    </AttButton>
                  </div>
                </div>
              </div>

              <div
                data-fx="stagger"
                data-fx-items=":scope > ul > li"
                className="mt-(--att-sp-lg) lg:mt-(--att-sp-xl)"
              >
                <AttServiceAccordion items={services} />
              </div>
            </div>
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

      {/* CTA — golden split (same 61.8 : 38.2 as the hero): headline, line and
          actions on the left, studio details on the right, and the four-step
          process underneath. Same data-fx animations as the sections above. */}
      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <div className="att-split lg:items-start!">
            <div>
              <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
                Start a project
              </p>
              <h2 data-fx="title" className="att-mega">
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
                className="mt-[var(--att-sp-lg)] flex flex-wrap gap-3"
              >
                <AttButton href="/request-a-quote" arrow>
                  Send a brief
                </AttButton>
                <AttButton href="/contact" variant="secondary">
                  Contact
                </AttButton>
              </div>
            </div>

            <dl
              data-fx="stagger"
              className="w-full max-w-[26.18rem] divide-y divide-[var(--att-line)] border-y border-[var(--att-line)] lg:justify-self-end"
            >
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="att-label">Base</dt>
                <dd className="att-mono text-xs uppercase tracking-wide">
                  Nairobi, Kenya
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="att-label">Email</dt>
                <dd className="att-mono text-xs uppercase tracking-wide">
                  <a
                    href="mailto:hello@attlab.studio"
                    className="transition-colors hover:text-[var(--att-signal)]"
                  >
                    hello@attlab.studio
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="att-label">Hours</dt>
                <dd className="att-mono text-xs uppercase tracking-wide">
                  Mon–Fri, 08:00–18:00 EAT
                </dd>
              </div>
            </dl>
          </div>

          <ol
            data-fx="stagger"
            aria-label="How we work"
            className="mt-[var(--att-sp-xl)] grid grid-cols-2 border-t border-[var(--att-black)]/15 md:grid-cols-4"
          >
            {process.map((step, i) => (
              <li
                key={step}
                className="group border-b border-[var(--att-black)]/15 py-[var(--att-sp-md)] pr-[var(--att-sp-sm)] md:border-b-0"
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
      </AttSection>
    </>
  );
}
