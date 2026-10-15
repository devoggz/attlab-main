import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroGrid } from "@/components/home/AttHeroGrid";
import { AttArtwork, toneForCategory } from "@/components/visuals/AttArtwork";
import { AttProjectGallery } from "@/components/projects/AttProjectGallery";
import { AttProjectPlates } from "@/components/projects/AttProjectPlates";
import { AttRelatedProjects } from "@/components/projects/AttRelatedProjects";
import {
  AttProjectLayout,
  type AttProjectSection,
} from "@/components/projects/AttProjectLayout";
import { AttProjectChapter } from "@/components/projects/AttProjectBlock";
import { AttProjectPager } from "@/components/projects/AttProjectPager";
import { getProject, getProjects } from "@/lib/api/projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProject(slug);
  if (!result) return { title: "Project not found", robots: { index: false } };

  const { title, brief, cover } = result.data;
  return pageMetadata({
    title,
    description: brief,
    path: `/work/${slug}`,
    type: "article",
    images: cover ? [{ url: cover.src, alt: cover.alt }] : undefined,
  });
}

const outlineButton =
  "att-button att-button-secondary gap-0! px-5! py-2.5! text-[0.78rem]! leading-none! md:px-6! md:py-3!";

/** A text section: small label, then the copy set large. */
function Statement({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
        {label}
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-152 text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-(--att-black)/85!"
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

  // Previous / next in archive order, wrapping at both ends.
  const { data: all } = await getProjects();
  const at = all.findIndex((p) => p.slug === project.slug);
  const prevProject =
    at !== -1 && all.length > 1 ? all[(at - 1 + all.length) % all.length] : null;
  const nextProject =
    at !== -1 && all.length > 1 ? all[(at + 1) % all.length] : null;
  const galleries = project.galleries;
  const hasGalleries = Object.values(galleries ?? {}).some(
    (g) => g && g.length > 0,
  );

  const about = project.about ?? project.brief;
  const solution = project.solution ?? project.approach;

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
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: project.title,
              description: project.brief,
              url: absoluteUrl(`/work/${slug}`),
              dateCreated: String(project.year),
              image: project.cover
                ? absoluteUrl(project.cover.src)
                : undefined,
              creator: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
                { "@type": "ListItem", position: 3, name: project.title, item: absoluteUrl(`/work/${slug}`) },
              ],
            },
          ],
        }}
      />
      {/* Scroll reveals — same motion as the home page */}
      <AttScrollFx />

      {/* HERO */}
      <AttSection data-glow-host className="relative isolate overflow-hidden">
        <AttHeroGrid />
        <AttContainer>
          <div
            data-fx="text"
            className="mb-(--att-sp-lg) flex items-center justify-between gap-4"
          >
            <Link
              href="/work"
              className="att-label group inline-flex items-center gap-2 transition-colors hover:text-(--att-signal)!"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              >
                ←
              </span>
              All work
            </Link>
            <div className="flex items-center gap-4">
              {prevProject && (
                <Link
                  href={`/work/${prevProject.slug}`}
                  aria-label={`Previous project: ${prevProject.title}`}
                  className="att-label transition-colors hover:text-(--att-signal)!"
                >
                  ←
                </Link>
              )}
              <p className="att-index">{project.projectNumber}</p>
              {nextProject && (
                <Link
                  href={`/work/${nextProject.slug}`}
                  aria-label={`Next project: ${nextProject.title}`}
                  className="att-label transition-colors hover:text-(--att-signal)!"
                >
                  →
                </Link>
              )}
            </div>
          </div>

          {/* Centred title + meta line */}
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <h1 data-fx="title" className="att-mega text-balance">
              {project.title}
            </h1>
            <p
              data-fx="text"
              className="att-label mt-(--att-sp-md) flex flex-wrap items-center justify-center gap-x-2"
            >
              {(project.meta ?? [
                project.client,
                project.category,
                String(project.year),
              ]).map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex gap-x-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="opacity-40">
                      •
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </p>
          </div>

          {/* About · links. Production lives in the sidebar on desktop and
              shows here on phones, where there is no sidebar. */}
          <div className="mx-auto mt-(--att-sp-lg) flex max-w-xl flex-col gap-(--att-sp-md) text-center">
            <div data-fx="text">
              <p className="att-eyebrow mb-(--att-sp-sm)">Overview</p>
              <p className="att-body text-(--att-black)/70!">{about}</p>
            </div>

            {project.production.length > 0 && (
              <div data-fx="text" className="md:hidden">
                <p className="att-label mb-2 text-[0.7rem]! normal-case! tracking-normal! text-(--att-black)/50!">
                  Production
                </p>
                <ul className="flex flex-wrap justify-center gap-1">
                  {project.production.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-(--att-line) px-2.5 py-0.5 text-[0.7rem] leading-snug normal-case tracking-normal text-(--att-black)/70"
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
            className="relative mt-(--att-sp-lg) aspect-4/3 w-full overflow-hidden rounded-xs bg-(--att-ink) sm:aspect-video lg:mt-(--att-sp-xl) lg:aspect-2/1"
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

      <div className="h-px bg-(--att-line)" />

      {/* BODY — sticky section sidebar + sections */}
      <AttProjectLayout
        sections={sections}
        sidebarFooter={
          project.production.length > 0 ? (
            <div>
              <p className="att-label mb-2 text-[0.7rem]! normal-case! tracking-normal! text-(--att-black)/50!">
                Production
              </p>
              <ul className="flex flex-wrap gap-1">
                {project.production.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-(--att-line) px-2.5 py-0.5 text-[0.7rem] leading-snug normal-case tracking-normal text-(--att-black)/70"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null
        }
      />

      {/* PREVIOUS / NEXT */}
      <div className="border-t border-(--att-line)">
        <AttContainer>
          <AttProjectPager prev={prevProject} next={nextProject} />
        </AttContainer>
      </div>

      {/* RELATED */}
      <AttSection className="border-t border-(--att-line)">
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
              <p className="att-body text-(--att-fs-1)!">
                Send us the brief. We&apos;ll figure out the production.
              </p>
              <div className="mt-(--att-sp-md)">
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
