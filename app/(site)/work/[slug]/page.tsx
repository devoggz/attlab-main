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
import {
  AttProjectLayout,
  type AttProjectSection,
} from "@/components/projects/AttProjectLayout";
import { AttProjectChapter } from "@/components/projects/AttProjectBlock";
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

/** A text section: small label, then the copy set large. */
function Statement({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        {label}
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        {text}
      </p>
    </div>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProject(slug);

  if (!result) notFound();

  const { data: project, related } = result;
  const galleries = project.galleries;
  const hasGalleries = Object.values(galleries ?? {}).some(
    (g) => g && g.length > 0,
  );

  const about = project.about ?? project.brief;
  const solution = project.solution ?? project.approach;

  /* Sections for the sidebar layout.
     - Projects with `chapters` get the full case study: every chapter is a
       sidebar entry and chapters with groups expand into sub-items.
     - Everything else keeps the simple Problem → Solution → Gallery flow. */
  const sections: AttProjectSection[] = [];

  if (project.chapters && project.chapters.length > 0) {
    for (const chapter of project.chapters) {
      sections.push({
        id: chapter.id,
        label: chapter.label,
        summary: chapter.heading,
        children: chapter.groups?.map((group) => ({
          id: `${chapter.id}-${group.id}`,
          label: group.label,
        })),
        content: <AttProjectChapter chapter={chapter} />,
      });
    }
  } else {
    if (project.problem) {
      sections.push({
        id: "problem",
        label: "Problem",
        summary: project.problem,
        content: <Statement label="Problem" text={project.problem} />,
      });
    }

    if (solution) {
      sections.push({
        id: "solution",
        label: "Solution",
        summary: solution,
        content: <Statement label="Solution" text={solution} />,
      });
    }

    if (hasGalleries && galleries) {
      sections.push({
        id: "gallery",
        label: "Gallery",
        content: <AttProjectGallery galleries={galleries} />,
      });
    } else if (project.gallery.length > 0) {
      sections.push({
        id: "gallery",
        label: "Gallery",
        content: (
          <>
            <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
              Gallery
            </p>
            <AttProjectPlates plates={project.gallery} />
          </>
        ),
      });
    }
  }

  return (
    <>
      {/* Scroll reveals — same motion as the home page */}
      <AttScrollFx />

      {/* HERO */}
      <AttSection>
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

          {/* Centred title + meta line */}
          <div className="mx-auto flex max-w-[64rem] flex-col items-center text-center">
            <h1 data-fx="title" className="att-mega text-balance">
              {project.title}
            </h1>
            <p
              data-fx="text"
              className="att-label mt-[var(--att-sp-md)] flex flex-wrap items-center justify-center gap-x-2"
            >
              <span>{project.client}</span>
              <span aria-hidden="true" className="opacity-40">
                •
              </span>
              <span>{project.category}</span>
              <span aria-hidden="true" className="opacity-40">
                •
              </span>
              <span>{project.year}</span>
            </p>
          </div>

          {/* About · links. Production lives in the sidebar on desktop and
              shows here on phones, where there is no sidebar. */}
          <div className="mx-auto mt-[var(--att-sp-lg)] flex max-w-xl flex-col gap-[var(--att-sp-md)] text-left">
            <div data-fx="text">
              <p className="att-eyebrow mb-[var(--att-sp-sm)]">About</p>
              <p className="att-body text-[var(--att-black)]/70!">{about}</p>
            </div>

            {project.production.length > 0 && (
              <div data-fx="text" className="md:hidden">
                <p className="att-eyebrow mb-[var(--att-sp-sm)]">Production</p>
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

            {project.links && project.links.length > 0 && (
              <div data-fx="text" className="flex flex-wrap gap-2">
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

      <div className="h-px bg-[var(--att-line)]" />

      {/* BODY — sticky section sidebar + sections */}
      <AttProjectLayout
        sections={sections}
        sidebarFooter={
          project.production.length > 0 ? (
            <div>
              <p className="att-eyebrow mb-3">Production</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.production.map((item) => (
                  <li
                    key={item}
                    className="att-mono border border-[var(--att-line)] px-2 py-1 text-[0.65rem] uppercase tracking-wide"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null
        }
      />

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
