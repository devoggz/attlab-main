import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttArtwork, toneForCategory } from "@/components/visuals/AttArtwork";
import { AttProjectGallery } from "@/components/projects/AttProjectGallery";
import { AttProjectPlates } from "@/components/projects/AttProjectPlates";
import { AttRelatedProjects } from "@/components/projects/AttRelatedProjects";
import { getProject } from "@/lib/api/projects";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProject(slug);
  if (!result) return { title: "Project not found" };

  const { title, brief, cover } = result.data;
  return {
    title,
    description: brief,
    openGraph: {
      title,
      description: brief,
      images: cover ? [{ url: cover.src, alt: cover.alt }] : undefined,
    },
  };
}

const outlineButton =
  "att-button att-button-secondary gap-0! px-5! py-2.5! text-[0.78rem]! leading-none! md:px-6! md:py-3!";

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProject(slug);

  if (!result) notFound();

  const { data: project, related } = result;
  const galleries = project.galleries;
  const hasGalleries = Object.values(galleries ?? {}).some(
    (g) => g && g.length > 0,
  );

  return (
    <>
      {/* Scroll reveals — same motion as the home page */}
      <AttScrollFx />

      {/* HEADER */}
      <AttSection className="pb-0!">
        <AttContainer>
          <div
            data-fx="text"
            className="mb-[var(--att-sp-lg)] flex items-center justify-between gap-4"
          >
            <Link
              href="/work"
              className="att-label group inline-flex items-center gap-2 transition-colors hover:text-[var(--att-signal)]!"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              >
                ←
              </span>
              All work
            </Link>
            <p className="att-index">{project.projectNumber}</p>
          </div>

          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            {project.category} / {project.year}
          </p>

          <div className="att-split">
            <h1 data-fx="title" className="att-mega">
              {project.title}
            </h1>
            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end"
            >
              <p className="att-label mb-3">{project.client}</p>
              <p className="att-body text-[var(--att-black)]/70!">
                {project.brief}
              </p>
            </div>
          </div>

          {/* COVER */}
          <div
            data-fx="text"
            className="relative mt-[var(--att-sp-lg)] aspect-[4/3] w-full overflow-hidden bg-[var(--att-ink)] sm:aspect-[16/9] lg:mt-[var(--att-sp-xl)] lg:aspect-[2/1]"
          >
            {project.cover ? (
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                priority
                quality={85}
                sizes="(min-width:1618px) 1500px, 92vw"
                className="object-cover"
                style={
                  project.cover.position
                    ? { objectPosition: project.cover.position }
                    : undefined
                }
              />
            ) : (
              <AttArtwork tone={toneForCategory[project.category] ?? "ink"} />
            )}
          </div>
        </AttContainer>
      </AttSection>

      {/* APPROACH + SPEC */}
      <AttSection>
        <AttContainer>
          <div className="att-split lg:items-start!">
            <div>
              {project.approach && (
                <div data-fx="text">
                  <p className="att-eyebrow mb-[var(--att-sp-md)]">Approach</p>
                  <p className="att-body max-w-[38rem] text-[var(--att-fs-1)]! text-[var(--att-black)]/80!">
                    {project.approach}
                  </p>
                </div>
              )}

              {project.production.length > 0 && (
                <div data-fx="text" className="mt-[var(--att-sp-lg)]">
                  <p className="att-eyebrow mb-[var(--att-sp-sm)]">
                    Production
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {project.production.map((item) => (
                      <li
                        key={item}
                        className="att-mono border border-[var(--att-line)] px-3 py-1.5 text-xs uppercase tracking-wide"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end lg:w-full"
            >
              <p className="att-eyebrow mb-[var(--att-sp-sm)]">Details</p>
              <dl className="border-t border-[var(--att-line)]">
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-6 border-b border-[var(--att-line)] py-3"
                  >
                    <dt className="att-label">{spec.label}</dt>
                    <dd className="att-mono text-right uppercase">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {project.links && project.links.length > 0 && (
                <div className="mt-[var(--att-sp-md)] flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={outlineButton}
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* GALLERY */}
      {hasGalleries && galleries ? (
        <AttSection className="border-t border-[var(--att-line)]">
          <AttContainer>
            <AttProjectGallery galleries={galleries} />
          </AttContainer>
        </AttSection>
      ) : (
        project.gallery.length > 0 && (
          <AttSection className="border-t border-[var(--att-line)]">
            <AttContainer>
              <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
                Gallery
              </p>
              <AttProjectPlates plates={project.gallery} />
            </AttContainer>
          </AttSection>
        )
      )}

      {/* RELATED */}
      <AttSection className="border-t border-[var(--att-line)]">
        <AttContainer>
          <AttRelatedProjects projects={related} />
        </AttContainer>
      </AttSection>

      {/* CTA */}
      <AttSection className="att-on-dark">
        <AttContainer>
          <div className="att-split">
            <h2 data-fx="title" className="att-mega">
              Have something similar in mind
              <span className="att-dot" aria-hidden="true" />
            </h2>
            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end"
            >
              <p className="att-body text-[var(--att-fs-1)]! text-[var(--att-paper)]/70!">
                Send us the brief. We&apos;ll figure out the production.
              </p>
              <div className="mt-[var(--att-sp-md)]">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
