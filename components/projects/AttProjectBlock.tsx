import { AttPlateGrid } from "@/components/projects/AttPlateGrid";
import { AttColourBento } from "@/components/projects/AttColourBento";
import { AttTypeSystem } from "@/components/projects/AttTypeSystem";
import { AttChapterOpener } from "@/components/projects/AttChapterOpener";
import { AttBioSpread } from "@/components/projects/AttBioSpread";
import { AttExhibitionPanel } from "@/components/projects/AttExhibitionPanel";
import { AttTypeBand } from "@/components/projects/AttTypeBand";
import { AttDiscoveryBoard } from "@/components/projects/AttDiscoveryBoard";
import { AttStrategyBoard } from "@/components/projects/AttStrategyBoard";
import { AttCharacterBoard } from "@/components/projects/AttCharacterBoard";
import { AttRequestFlow } from "@/components/projects/AttRequestFlow";
import { AttReportBoard } from "@/components/projects/AttReportBoard";
import { AttLiveSiteButton } from "@/components/projects/AttLiveSiteButton";
import type { ProjectBlock, ProjectChapter } from "@/types/project";
import { cn } from "@/lib/utils/cn";

const outlineButton =
  "att-button att-button-secondary gap-0! px-5! py-2.5! text-[0.78rem]! leading-none! md:px-6! md:py-3!";

/** Pinned intro-beside-images layout for chapters (retired: the sidebar carries the intro). */
const PIN_CHAPTER_INTRO: boolean = false;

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
    layout,
    heading,
    body,
    quote,
    metrics,
    swatches,
    colourUsage,
    colourPairings,
    typefaces,
    typeStyles,
    facts,
    insights,
    points,
    tools,
    images,
    videos,
    link,
    opener,
    bios,
    panels,
    marquee,
    discovery,
    strategy,
    character,
    flow,
    report,
  } = block;

  /* Two-column layout: intro on the left, facts stacked on the right. */
  const split = layout === "split" && !!facts && facts.length > 0;

  /* Sticky intro: when a block has a short intro and a run of images, the intro
     pins beside them on wide screens, so the reader keeps the context while the
     images scroll past — and the intro no longer adds its own height. */
  const mediaCount = (images?.length ?? 0) + (videos?.length ?? 0);
  const introLength =
    (heading?.length ?? 0) + (body?.reduce((n, p) => n + p.length, 0) ?? 0);
  const pinned =
    !split &&
    isChapter &&
    PIN_CHAPTER_INTRO &&
    (heading || (body && body.length > 0)) &&
    mediaCount >= 2 &&
    introLength <= 560;

  const intro = (heading || (body && body.length > 0)) && (
    <div className={cn(pinned ? undefined : "max-w-136", "md:hidden")}>
      {heading && (
        <p
          data-fx="text"
          className={cn(
            "att-heading leading-[1.1]!",
            isChapter
              ? "text-[clamp(var(--att-fs-2),1.1rem+1.4vw,var(--att-fs-4))]!"
              : "text-[clamp(var(--att-fs-1),1rem+0.8vw,var(--att-fs-2))]!",
            pinned &&
              (isChapter
                ? "min-[1400px]:text-(length:--att-fs-2)!"
                : "min-[1400px]:text-(length:--att-fs-1)!"),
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
            "att-body text-(--att-black)/75!",
            i === 0 && heading && "mt-(--att-sp-md)",
            i > 0 && "mt-(--att-sp-sm)",
            "text-(length:--att-fs-0)!",
            pinned && "min-[1400px]:text-[0.9rem]!",
          )}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );

  const rest = (
    <>
      {opener && <AttChapterOpener opener={opener} />}

      {bios?.map((bio) => (
        <AttBioSpread key={bio.id} bio={bio} />
      ))}

      {panels?.map((panel) => (
        <AttExhibitionPanel key={panel.number} panel={panel} />
      ))}

      {quote && (
        <blockquote
          data-fx="text"
          className="max-w-136 border-l-2 border-(--att-signal) pl-(--att-sp-md)"
        >
          <p className="att-body text-(length:--att-fs-1)! leading-snug! text-(--att-black)/85!">
            {quote}
          </p>
        </blockquote>
      )}

      {metrics && metrics.length > 0 && (
        <dl
          data-fx="stagger"
          className="grid grid-cols-1 gap-x-6 gap-y-8 border-y border-(--att-line) py-(--att-sp-md) sm:grid-cols-3"
        >
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse gap-2">
              <dt className="att-label">{m.label}</dt>
              <dd className="att-heading text-[clamp(var(--att-fs-1),1rem+1vw,var(--att-fs-3))]!">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {!split && facts && facts.length > 0 && <ChapterFacts facts={facts} />}

      {insights && insights.length > 0 && (
        <div>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-sm)">
            What we learned
          </p>
          <ol data-fx="stagger" className="grid gap-4 sm:grid-cols-2 lg:gap-6">
            {insights.map((text, i) => {
              const { lead, rest } = splitLead(text);
              return (
                <li
                  key={i}
                  className="att-surface-card flex flex-col gap-[clamp(1.5rem,3vw,2.75rem)] rounded-sm p-[clamp(1.5rem,2.4vw,2.25rem)]"
                >
                  <span className="att-index block text-(--att-signal)">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="att-heading text-(length:--att-fs-1)! leading-snug! font-medium! text-(--att-black)">
                      {lead}
                    </p>
                    {rest && (
                      <p
                        className="att-body mt-[0.618em] text-[0.95rem]! text-(--att-black)/60!"
                        style={{ lineHeight: 1.618 }}
                      >
                        {rest}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {points && points.length > 0 && (
        <ol
          data-fx="stagger"
          className="divide-y divide-(--att-line) border-y border-(--att-line)"
        >
          {points.map((text, i) => (
            <li key={i} className="flex gap-(--att-sp-md) py-(--att-sp-sm)">
              <span className="att-index shrink-0 pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="att-body max-w-136 text-[0.9rem]! text-(--att-black)/75!">
                {text}
              </p>
            </li>
          ))}
        </ol>
      )}

      {tools && tools.length > 0 && (
        <div
          data-fx="stagger"
          className="grid gap-(--att-sp-md) sm:grid-cols-2"
        >
          {tools.map((group) => (
            <div key={group.label}>
              <p className="att-eyebrow mb-(--att-sp-sm)">{group.label}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="att-mono border border-(--att-line) px-2.5 py-1 text-[0.68rem] uppercase tracking-wide"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {flow === "request" && <AttRequestFlow />}

      {report && <AttReportBoard report={report} />}

      {discovery && <AttDiscoveryBoard discovery={discovery} />}

      {strategy && <AttStrategyBoard board={strategy} />}

      {character && <AttCharacterBoard board={character} />}

      {swatches && swatches.length > 0 && (
        <AttColourBento
          swatches={swatches}
          usage={colourUsage}
          pairings={colourPairings}
        />
      )}

      {typefaces && typefaces.length > 0 && (
        <AttTypeSystem typefaces={typefaces} styles={typeStyles} />
      )}

      <AttPlateGrid images={images} videos={videos} />

      {marquee && marquee.length > 0 && <AttTypeBand words={marquee} />}

      {link?.href && (
        <div data-fx="text">
          {link.tone === "gruth" ? (
            <AttLiveSiteButton href={link.href} label={link.label} />
          ) : (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={outlineButton}
            >
              {link.label} ↗
            </a>
          )}
        </div>
      )}
    </>
  );

  if (split && facts) {
    return (
      <div className="flex flex-col gap-(--att-sp-lg)">
        <div
          className={cn(
            "grid items-start gap-(--att-sp-lg)",
            intro && "md:grid-cols-2 md:gap-x-(--att-sp-xl)",
          )}
        >
          {intro}
          <ChapterFacts facts={facts} />
        </div>
        {rest}
      </div>
    );
  }

  if (!pinned) {
    return (
      <div className="flex flex-col gap-(--att-sp-lg)">
        {intro}
        {rest}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-(--att-sp-lg) min-[1400px]:grid min-[1400px]:grid-cols-[16.18rem_minmax(0,1fr)] min-[1400px]:items-start min-[1400px]:gap-(--att-sp-lg)">
      <div className="max-w-136 min-[1400px]:sticky min-[1400px]:top-28 min-[1400px]:max-w-none">
        {intro}
      </div>
      <div className="flex min-w-0 flex-col gap-(--att-sp-lg)">{rest}</div>
    </div>
  );
}

/** Splits a sentence-led string into its first sentence and the remainder. */
function splitLead(text: string): { lead: string; rest: string } {
  const t = text.trim();
  const cut = t.search(/[.!?](\s|$)/);
  return cut >= 0
    ? { lead: t.slice(0, cut + 1), rest: t.slice(cut + 1).trim() }
    : { lead: t, rest: "" };
}

/** A chapter that is only its intro (heading + copy) — e.g. Challenge. */
export function isTextOnlyChapter(chapter: ProjectChapter): boolean {
  return (
    Boolean(chapter.heading || chapter.body?.length) &&
    !chapter.groups?.length &&
    !chapter.images?.length &&
    !chapter.videos?.length &&
    !chapter.quote &&
    !chapter.insights?.length &&
    !chapter.points?.length &&
    !chapter.metrics?.length &&
    !chapter.facts?.length &&
    !chapter.tools?.length &&
    !chapter.swatches?.length &&
    !chapter.typefaces?.length &&
    !chapter.opener &&
    !chapter.bios?.length &&
    !chapter.panels?.length &&
    !chapter.marquee?.length &&
    !chapter.discovery &&
    !chapter.strategy &&
    !chapter.character &&
    !chapter.flow &&
    !chapter.report &&
    !chapter.link
  );
}

/** Chapter content other than the intro, the facts and the sub-sections. */
function hasRestContent(chapter: ProjectChapter): boolean {
  return Boolean(
    chapter.images?.length ||
    chapter.videos?.length ||
    chapter.quote ||
    chapter.insights?.length ||
    chapter.points?.length ||
    chapter.metrics?.length ||
    chapter.tools?.length ||
    chapter.swatches?.length ||
    chapter.typefaces?.length ||
    chapter.opener ||
    chapter.bios?.length ||
    chapter.panels?.length ||
    chapter.marquee?.length ||
    chapter.discovery ||
    chapter.strategy ||
    chapter.character ||
    chapter.flow ||
    chapter.report ||
    chapter.link,
  );
}

/**
 * Chapters whose intro is shown in the body as a golden-ratio statement
 * (and therefore not repeated in the sidebar): intro-only chapters, and
 * "intro + facts" chapters (layout: "split").
 */
export function showsInlineStatement(chapter: ProjectChapter): boolean {
  const hasIntro = Boolean(chapter.heading || chapter.body?.length);
  return (
    isTextOnlyChapter(chapter) ||
    (hasIntro && chapter.layout === "split" && Boolean(chapter.facts?.length))
  );
}

/**
 * Facts (location, event, organisers …): small, set on the right margin,
 * right-aligned, no dividers — quiet reference, not a headline.
 */
function ChapterFacts({
  facts,
  row = true,
}: {
  facts: { label: string; value: string }[];
  row?: boolean;
}) {
  /* Row: one line, left to right, between two rules; scrolls sideways if long. */
  if (row) {
    return (
      <dl
        data-fx="text"
        tabIndex={0}
        aria-label="Project facts"
        className="aln-facts-row"
      >
        {facts.map((f) => (
          <div key={f.label} className="aln-facts-item">
            <dt className="att-label text-[0.6rem]! opacity-55">{f.label}</dt>
            <dd className="att-body mt-1 text-[0.8125rem]! leading-snug! text-(--att-black)/80!">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl
      data-fx="stagger"
      className="ml-auto flex w-full max-w-68 flex-col gap-4 text-right"
    >
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="att-label text-[0.6rem]! opacity-55">{f.label}</dt>
          <dd className="att-body mt-1 text-[0.8125rem]! leading-snug! text-(--att-black)/80!">
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* Golden-ratio statement.
     body      --body  (fluid, ~17–22px)
     heading   --body × 2.618 (φ²)
     leading   heading 1.1 · paragraph 1.618 (φ)
     gap       heading × 0.618 (1/φ)
     offset    paragraph starts 38.2% (1/φ²) across the row on desktop
   The first sentence is full strength and the rest is softer, so the eye gets
   the point first and the detail second. */
function ChapterStatement({ chapter }: { chapter: ProjectChapter }) {
  const text = (chapter.body ?? []).join(" ").trim();
  const cut = text.search(/[.!?](\s|$)/);
  const lead = cut >= 0 ? text.slice(0, cut + 1) : text;
  const rest = cut >= 0 ? text.slice(cut + 1).trim() : "";

  return (
    <div
      className="w-full"
      style={
        {
          "--body": "clamp(1.0625rem, 0.95rem + 0.55vw, 1.375rem)",
          "--head": "calc(var(--body) * 2.618)",
        } as React.CSSProperties
      }
    >
      {chapter.heading && (
        <h3
          data-fx="text"
          className="att-heading max-w-[14em] text-(--att-black) tracking-tight"
          style={{ fontSize: "var(--head)", lineHeight: 1.1 }}
        >
          {chapter.heading}
        </h3>
      )}

      {text && (
        <p
          data-fx="text"
          className="att-body max-w-[36em] lg:ml-[38.2%]"
          style={{
            fontSize: "var(--body)",
            lineHeight: 1.618,
            marginTop: "calc(var(--head) * 0.618)",
          }}
        >
          <span className="text-(--att-black)/90">{lead}</span>
          {rest && <span className="text-(--att-black)/55"> {rest}</span>}
        </p>
      )}
    </div>
  );
}

/**
 * One chapter of the case study: its introduction, then each group as a
 * titled, anchored sub-section (the sidebar's sub-items link to these ids).
 */
export function AttProjectChapter({ chapter }: { chapter: ProjectChapter }) {
  const textOnly = isTextOnlyChapter(chapter);
  const inlineIntro = showsInlineStatement(chapter) && !textOnly;

  return (
    <div className={cn(textOnly && "md:flex md:min-h-[62vh] md:items-center")}>
      <h2 className="sr-only">{chapter.label}</h2>
      {textOnly ? (
        <ChapterStatement chapter={chapter} />
      ) : inlineIntro ? (
        <div className="flex flex-col gap-(--att-sp-xl)">
          <ChapterStatement chapter={chapter} />
          <ChapterFacts facts={chapter.facts ?? []} row={chapter.factsRow} />
          {hasRestContent(chapter) && (
            <Block
              block={{
                ...chapter,
                heading: undefined,
                body: undefined,
                facts: undefined,
                layout: undefined,
              }}
              level="chapter"
            />
          )}
        </div>
      ) : (
        <Block block={chapter} level="chapter" />
      )}

      {chapter.groups?.map((group) => (
        <div
          key={group.id}
          id={`${chapter.id}-${group.id}`}
          className={cn(
            ANCHOR_OFFSET,
            "mt-(--att-sp-xl) border-t border-(--att-line) pt-(--att-sp-lg)",
          )}
        >
          <h3 className="sr-only">{group.label}</h3>
          <Block block={group} level="group" />
        </div>
      ))}
    </div>
  );
}
