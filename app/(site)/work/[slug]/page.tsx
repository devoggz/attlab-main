import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttSpec } from "@/components/typography/AttSpec";
import { AttButton } from "@/components/buttons/AttButton";
import { AttProjectGallery } from "@/components/projects/AttProjectGallery";
import { AttRelatedProjects } from "@/components/projects/AttRelatedProjects";
import { getProject } from "@/lib/api/projects";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProject(slug);
  if (!result) return { title: "Project not found" };

  return {
    title: result.data.title,
    description: result.data.brief,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProject(slug);

  if (!result) notFound();

  const { data: project, related } = result;

  return (
    <>
      <div className="att-page-header">
        <AttContainer>
          <p className="att-eyebrow mb-3">
            {project.projectNumber} / {project.category.toUpperCase()} / {project.year}
          </p>
          <h1 className="att-display max-w-3xl">{project.title}</h1>
          <p className="att-label mt-4">{project.client}</p>
        </AttContainer>
      </div>

      <AttSection>
        <AttContainer className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <p className="att-eyebrow mb-2">BRIEF</p>
            <p className="att-body text-lg">{project.brief}</p>

            {project.approach && (
              <>
                <p className="att-eyebrow mb-2 mt-8">APPROACH</p>
                <p className="att-body text-[var(--att-black)]/80">
                  {project.approach}
                </p>
              </>
            )}

            {project.production.length > 0 && (
              <>
                <p className="att-eyebrow mb-2 mt-8">PRODUCTION</p>
                <ul className="att-body space-y-1">
                  {project.production.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="att-mono text-[var(--att-signal)]">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="att-card h-fit p-6">
            <p className="att-eyebrow mb-4">SPEC</p>
            <div className="space-y-3">
              {project.specifications.map((spec) => (
                <AttSpec key={spec.label} label={spec.label} value={spec.value} />
              ))}
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {project.gallery.length > 0 && (
        <AttSection className="border-t border-[var(--att-line)] bg-[var(--att-paper-dim)]">
          <AttContainer>
            <p className="att-eyebrow mb-6">GALLERY</p>
            <AttProjectGallery plates={project.gallery} />
          </AttContainer>
        </AttSection>
      )}

      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <AttRelatedProjects projects={related} />
        </AttContainer>
      </AttSection>

      <AttSection className="border-t border-[var(--att-line)] bg-[var(--att-black)] text-[var(--att-paper)]">
        <AttContainer>
          <h2 className="att-heading max-w-xl">Have something similar in mind?</h2>
          <p className="att-body mt-4 max-w-md text-[var(--att-paper)]/70">
            Send us the brief. We&apos;ll figure out the production.
          </p>
          <div className="mt-6">
            <AttButton href="/request-a-quote" arrow>
              Start a project
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}