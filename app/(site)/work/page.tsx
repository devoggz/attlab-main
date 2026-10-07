import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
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

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const { data: projects, categories } = await getProjects(category);

  return (
    <>
      <AttPageHeader eyebrow="WORK" title="Recently made." />

      <AttSection>
        <AttContainer>
          <div className="mb-8">
            <AttCategoryFilter categories={categories} active={category} />
          </div>

          {projects.length === 0 ? (
            <p className="att-body text-[var(--att-black)]/60">
              No projects in this category yet.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <AttProjectCard key={project.id} project={project} index={i + 1} />
              ))}
            </div>
          )}
        </AttContainer>
      </AttSection>
    </>
  );
}