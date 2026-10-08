import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { AttHeroField } from "@/components/home/AttHeroField";
import { AttServiceAccordion } from "@/components/services/AttServiceAccordion";
import { expertise, type Expertise } from "@/lib/content/expertise";
import { getProjects } from "@/lib/api/projects";

// Rendered per-request since Work archive data is backend-owned (M03).
export const dynamic = "force-dynamic";

/**
 * Bento rhythm for the selected-work grid. Each row is its own grid at lg,
 * and the LARGE tile is always φ × the width of a small one:
 *   row 1 → 1fr · 1.618fr · 1fr
 *   row 2 → 1fr · 1fr · 1.618fr
 * Class names are spelled out in full so Tailwind can see them.
 */
const bento: { size: "sm" | "lg"; span: string }[] = [
  { size: "sm", span: "" },
  { size: "lg", span: "col-span-2 lg:col-span-1" },
  { size: "sm", span: "" },
  { size: "sm", span: "" },
  { size: "sm", span: "" },
  { size: "lg", span: "col-span-2 lg:col-span-1" },
];

const rows = [
  { from: 0, to: 3, cols: "lg:grid-cols-[1fr_1.618fr_1fr]" },
  { from: 3, to: 6, cols: "lg:grid-cols-[1fr_1fr_1.618fr]" },
];

const process = ["Think", "Make", "Produce", "Deliver"];

/**
 * Services shown on the home page.
 * - "Print" is hidden here (still lives in `expertise` for other pages).
 * - "Branding" is inserted directly after "Advertising".
 * Branding borrows `tone` (artwork) and the href pattern from Advertising
 * so it stays valid against your Expertise type.
 */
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

  // Featured first, then the rest — fill all six bento slots.
  const ordered = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured),
  ].slice(0, bento.length);

  const clients = Array.from(new Set(projects.map((p) => p.client)));

  return (
    <>
      {/* HERO — centered headline with the secondary text stacked below */}
      <section className="p-3 md:p-4" aria-label="Introduction">
        <AttHeroField className="att-hero bg-transparent! text-[var(--att-black)] dark:text-[var(--att-paper)]">
          <div className="pointer-events-none relative flex flex-col items-center text-center">
            <h1 className="att-statement mx-auto max-w-5xl! text-balance text-[var(--att-black)]! dark:text-[var(--att-paper)]!">
              We make advertising, print, digital and film for organisations
              with something worth saying
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h1>

            <div className="pointer-events-auto mt-[var(--att-sp-lg)] flex max-w-[26.18rem] flex-col items-center">
              <p className="att-body text-[0.95rem]! text-[var(--att-black)]/70! dark:text-[var(--att-paper)]/70!">
                An independent creative and production studio. Make it seen.
                Make it real.
              </p>
              <div className="mt-[var(--att-sp-md)] flex flex-wrap justify-center gap-3">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
                <AttButton href="/work" variant="secondary">
                  View work
                </AttButton>
              </div>
            </div>
          </div>

          <p className="att-hero-meta att-label pointer-events-none relative text-[var(--att-black)]! dark:text-[var(--att-paper)]!">
            <span>Kenya &amp; beyond</span>
            <span>Scroll ↓</span>
          </p>
        </AttHeroField>
      </section>

      {/* SELECTED WORK */}
      <AttSection id="work">
        <AttContainer>
          <div className="att-split">
            <div>
              <p className="att-eyebrow mb-[var(--att-sp-md)]">Selected work</p>
              <h2 className="att-mega">
                Selected
                <br />
                <span className="att-mega-accent">Works</span>
              </h2>
            </div>
            <div className="max-w-[26.18rem] lg:justify-self-end">
              <p className="att-body text-[var(--att-black)]/70">
                Print, photography and film for organisations that have
                something worth saying.
              </p>
              <div className="mt-[var(--att-sp-md)]">
                <AttButton href="/work" arrow>
                  View all projects
                </AttButton>
              </div>
            </div>
          </div>

          <div className="mt-[var(--att-sp-lg)] flex flex-col gap-y-10 lg:mt-[var(--att-sp-xl)] lg:gap-y-[var(--att-sp-lg)]">
            {rows.map((row) => {
              const slice = ordered.slice(row.from, row.to);
              if (slice.length === 0) return null;
              return (
                <div
                  key={row.from}
                  className={`grid grid-cols-2 gap-x-4 gap-y-10 lg:gap-x-[var(--att-sp-md)] ${row.cols}`}
                >
                  {slice.map((project, j) => {
                    const slot = bento[row.from + j];
                    return (
                      <div key={project.id} className={slot.span}>
                        <AttProjectCard
                          project={project}
                          variant="tile"
                          size={slot.size}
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

      {/* WHAT WE MAKE */}
      <AttSection id="services">
        <AttContainer>
          <div className="att-split">
            <div>
              <p className="att-eyebrow mb-[var(--att-sp-md)]">What we make</p>
              <h2 className="att-mega">
                What we
                <br />
                <span className="att-mega-accent">make</span>
              </h2>
            </div>
            <div className="max-w-[26.18rem] lg:justify-self-end">
              <p className="att-body text-[var(--att-black)]/70">
                Ideas, print, content and film — conceived and produced under
                one roof, so the work holds together on every surface.
              </p>
              <div className="mt-[var(--att-sp-md)]">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
              </div>
            </div>
          </div>

          <div className="mt-[var(--att-sp-lg)] lg:mt-[var(--att-sp-xl)]">
            <AttServiceAccordion items={services} />
          </div>
        </AttContainer>
      </AttSection>

      {/* HOW WE WORK */}
      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <p className="att-eyebrow mb-[var(--att-sp-md)]">How we work</p>
          <ol className="grid grid-cols-2 border-t border-[var(--att-black)]/15 md:grid-cols-4">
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
      </AttSection>

      {/* CTA */}
      <AttSection className="att-on-dark">
        <AttContainer>
          <div className="att-split">
            <h2 className="att-mega">
              Have a brief
              <span className="att-dot" aria-hidden="true" />
            </h2>
            <div className="max-w-[26.18rem] lg:justify-self-end">
              <p className="att-body text-[var(--att-fs-1)]! text-[var(--att-paper)]/70!">
                Let&apos;s make it properly.
              </p>
              <div className="mt-[var(--att-sp-md)]">
                <AttButton href="/request-a-quote" arrow>
                  Send a brief
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
