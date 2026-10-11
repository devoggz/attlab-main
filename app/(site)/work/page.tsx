import type { Metadata } from "next";
import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { AttCategoryFilter } from "@/components/projects/AttCategoryFilter";
import { getProjects } from "@/lib/api/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Recently made — print, photography, film and impact production for corporates, NGOs and institutions.",
};

// Backed by the Go API (Milestone 03). Rendered per-request since the
// archive can change without a rebuild.
export const dynamic = "force-dynamic";

type Shape = "square" | "wide" | "large";

/**
 * Same editorial rhythm as the home page's Selected Works grid: rows of
 * three, with the tile shapes and column widths alternating row to row.
 * The pattern repeats for as many projects as the archive holds.
 */
const bento: { shape: Shape; span: string }[] = [
  { shape: "square", span: "" },
  { shape: "large", span: "col-span-2 lg:col-span-1" },
  { shape: "wide", span: "" },
  { shape: "wide", span: "" },
  { shape: "square", span: "" },
  { shape: "large", span: "col-span-2 lg:col-span-1" },
];

const rowCols = [
  "lg:grid-cols-[149fr_256fr_202fr]",
  "lg:grid-cols-[202fr_149fr_256fr]",
];

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  // One call for the whole archive: gives the chip counts, and filtering
  // locally keeps the same category rule as the API.
  const { data: all, categories } = await getProjects();
  const projects = category ? all.filter((p) => p.category === category) : all;
  const counts = Object.fromEntries(
    categories.map((c) => [c, all.filter((p) => p.category === c).length]),
  );

  const rows = chunk(projects, 3);

  return (
    <>
      {/* Remove this line if <AttScrollFx /> already lives in your root layout */}
      <AttScrollFx />

      {/* INTRO */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
              Work
            </p>
            <h1 data-fx="title" className="att-mega">
              Recently
              <br />
              <span className="att-mega-accent">made</span>
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h1>

            <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
              >
                <p className="att-body text-[1.05rem]! text-(--att-black)/80">
                  Print, photography, film and impact production for corporates,
                  NGOs and institutions.
                </p>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* ARCHIVE */}
      <AttSection className="pt-0!">
        <AttContainer>
          <div
            data-fx="text"
            className="flex flex-col gap-4 border-y border-(--att-line) py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <AttCategoryFilter
              categories={categories}
              active={category}
              counts={counts}
              total={all.length}
            />
            <p className="att-label shrink-0" aria-live="polite">
              {String(projects.length).padStart(2, "0")}{" "}
              {projects.length === 1 ? "project" : "projects"}
            </p>
          </div>

          {projects.length === 0 ? (
            <div className="py-(--att-sp-xl)">
              <p className="att-body text-(--att-black)/70">
                No projects in this category yet.
              </p>
              <Link
                href="/work"
                scroll={false}
                className="att-label mt-(--att-sp-sm) inline-block transition-colors hover:text-(--att-signal)"
              >
                View all work →
              </Link>
            </div>
          ) : (
            /* .att-work-grid wraps every row, so hovering a card greys out
               every other card in the grid (desktop only, see globals.css). */
            <div className="att-work-grid mt-(--att-sp-lg) flex flex-col gap-y-12 lg:mt-(--att-sp-xl) lg:gap-y-(--att-sp-lg)">
              {rows.map((row, r) => (
                <div
                  key={row[0].id}
                  data-fx="stagger"
                  className={`grid grid-flow-dense grid-cols-2 items-start gap-x-4 gap-y-10 lg:gap-x-[1.75%] ${
                    row.length === 3
                      ? rowCols[r % rowCols.length]
                      : "lg:grid-cols-3"
                  }`}
                >
                  {row.map((project, j) => {
                    const slot = bento[(r * 3 + j) % bento.length];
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
              ))}
            </div>
          )}
        </AttContainer>
      </AttSection>

      {/* CTA */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <h2 data-fx="title" className="att-mega">
                  Have something
                  <br />
                  <span className="att-mega-accent">in mind</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">?</span>
                </h2>
              </div>

              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-[1.05rem]!">
                  Send us the brief. We&apos;ll figure out the production.
                </p>
                <div className="mt-(--att-sp-xs)">
                  <AttButton href="/request-a-quote" arrow>
                    Start a project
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
