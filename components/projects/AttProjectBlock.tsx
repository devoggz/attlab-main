import { AttPlateGrid } from "@/components/projects/AttPlateGrid";
import type { ProjectBlock, ProjectChapter } from "@/types/project";
import { cn } from "@/lib/utils/cn";

const outlineButton =
  "att-button att-button-secondary gap-0! px-5! py-2.5! text-[0.78rem]! leading-none! md:px-6! md:py-3!";

/** Anchor offset: clears the sticky header + (on phones) the section bar. */
export const ANCHOR_OFFSET = "scroll-mt-[9.5rem] md:scroll-mt-24";

type Level = "chapter" | "group";

/**
 * Renders one block of a case study. Server component — the only client
 * piece is the image grid (lightbox). Nothing renders for fields that are
 * not set, so a block can be as short as a single image.
 */
function Block({ block, level }: { block: ProjectBlock; level: Level }) {
  const isChapter = level === "chapter";
  const {
    heading,
    body,
    quote,
    metrics,
    facts,
    insights,
    points,
    tools,
    images,
    videos,
    link,
  } = block;

  /* Sticky intro: when a block has a short intro and a run of images, the intro
     pins beside them on wide screens, so the reader keeps the context while the
     images scroll past — and the intro no longer adds its own height. */
  const mediaCount = (images?.length ?? 0) + (videos?.length ?? 0);
  const introLength =
    (heading?.length ?? 0) + (body?.reduce((n, p) => n + p.length, 0) ?? 0);
  const pinned =
    (heading || (body && body.length > 0)) &&
    mediaCount >= 2 &&
    introLength <= 560;

  const intro = (heading || (body && body.length > 0)) && (
    <div className={pinned ? undefined : "max-w-[40rem]"}>
      {heading && (
        <p
          data-fx="text"
          className={cn(
            "att-heading leading-[1.1]!",
            isChapter
              ? "text-[clamp(1.6rem,3.2vw,2.7rem)]!"
              : "text-[clamp(1.25rem,2.2vw,1.8rem)]!",
            pinned &&
              (isChapter
                ? "min-[1400px]:text-[1.75rem]!"
                : "min-[1400px]:text-[1.35rem]!"),
          )}
        >
          {heading}
        </p>
      )}
      {body?.map((paragraph, i) => (
        <p
          key={i}
          data-fx="text"
          className={cn(
            "att-body text-[var(--att-black)]/75!",
            i === 0 && heading && "mt-[var(--att-sp-md)]",
            i > 0 && "mt-[var(--att-sp-sm)]",
            isChapter ? "text-[1.05rem]!" : "text-[1rem]!",
            pinned && "min-[1400px]:text-[0.95rem]!",
          )}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );

  const rest = (
    <>
      {quote && (
        <blockquote
          data-fx="text"
          className="max-w-[40rem] border-l-2 border-[var(--att-signal)] pl-6"
        >
          <p className="att-body text-[clamp(1.05rem,1.6vw,1.3rem)]! leading-snug! text-[var(--att-black)]/85!">
            {quote}
          </p>
        </blockquote>
      )}

      {metrics && metrics.length > 0 && (
        <dl
          data-fx="stagger"
          className="grid grid-cols-1 gap-x-6 gap-y-8 border-y border-[var(--att-line)] py-[var(--att-sp-md)] sm:grid-cols-3"
        >
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse gap-2">
              <dt className="att-label">{m.label}</dt>
              <dd className="att-heading text-[clamp(1.5rem,2.6vw,2.2rem)]!">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {facts && facts.length > 0 && (
        <dl
          data-fx="stagger"
          className="max-w-[40rem] divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]"
        >
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-6 py-3"
            >
              <dt className="att-label">{f.label}</dt>
              <dd className="att-mono text-right text-xs uppercase tracking-wide">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {insights && insights.length > 0 && (
        <div>
          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-sm)]">
            What we learned
          </p>
          <ol data-fx="stagger" className="grid gap-4 sm:grid-cols-2">
            {insights.map((text, i) => (
              <li key={i} className="border border-[var(--att-line)] p-5">
                <span className="att-index block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="att-body mt-3 text-[0.95rem]! leading-relaxed! text-[var(--att-black)]/80!">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {points && points.length > 0 && (
        <ol
          data-fx="stagger"
          className="divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]"
        >
          {points.map((text, i) => (
            <li key={i} className="flex gap-5 py-4">
              <span className="att-index shrink-0 pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="att-body max-w-[40rem] text-[0.95rem]! leading-relaxed! text-[var(--att-black)]/80!">
                {text}
              </p>
            </li>
          ))}
        </ol>
      )}

      {tools && tools.length > 0 && (
        <div data-fx="stagger" className="grid gap-6 sm:grid-cols-2">
          {tools.map((group) => (
            <div key={group.label}>
              <p className="att-eyebrow mb-[var(--att-sp-sm)]">{group.label}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="att-mono border border-[var(--att-line)] px-3 py-1.5 text-xs uppercase tracking-wide"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <AttPlateGrid images={images} videos={videos} />

      {link?.href && (
        <div data-fx="text">
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={outlineButton}
          >
            {link.label} ↗
          </a>
        </div>
      )}
    </>
  );

  if (!pinned) {
    return (
      <div className="flex flex-col gap-[var(--att-sp-lg)]">
        {intro}
        {rest}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[var(--att-sp-lg)] min-[1400px]:grid min-[1400px]:grid-cols-[16rem_minmax(0,1fr)] min-[1400px]:items-start min-[1400px]:gap-12">
      <div className="max-w-[40rem] min-[1400px]:sticky min-[1400px]:top-28 min-[1400px]:max-w-none">
        {intro}
      </div>
      <div className="flex min-w-0 flex-col gap-[var(--att-sp-lg)]">{rest}</div>
    </div>
  );
}

/**
 * One chapter of the case study: its introduction, then each group as a
 * titled, anchored sub-section (the sidebar's sub-items link to these ids).
 */
export function AttProjectChapter({ chapter }: { chapter: ProjectChapter }) {
  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        {chapter.label}
      </h2>
      <Block block={chapter} level="chapter" />

      {chapter.groups?.map((group) => (
        <div
          key={group.id}
          id={`${chapter.id}-${group.id}`}
          className={cn(
            ANCHOR_OFFSET,
            "mt-[var(--att-sp-lg)] border-t border-[var(--att-line)] pt-[var(--att-sp-lg)]",
          )}
        >
          <h3 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            {group.label}
          </h3>
          <Block block={group} level="group" />
        </div>
      ))}
    </div>
  );
}
