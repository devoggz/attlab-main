import Image from "next/image";
import type { ProjectBio } from "@/types/project";

/**
 * A bio, set as a spread.
 *
 *  · the giant name inks in as you scroll (outline → filled)
 *  · the portrait pins on desktop with the name running up its edge and a
 *    pull line set over the bottom of the picture
 *  · a large lead, then the story, then a typographic timeline
 *
 * Server component.
 */
export function AttBioSpread({ bio }: { bio: ProjectBio }) {
  const { portrait } = bio;

  return (
    <article className="aln flex flex-col gap-(--att-sp-xl)">
      <header>
        <p data-fx="text" className="att-eyebrow">
          {bio.tag} — {bio.role}
        </p>
        <h3 data-fx="text" className="aln-display aln-giant aln-inkfill">
          {bio.display}
          <span className="att-dot" aria-hidden="true" />
        </h3>
        <p data-fx="text" className="att-label mt-(--att-sp-sm)">
          {bio.name}
        </p>
      </header>

      <div className="grid items-start gap-(--att-sp-lg) lg:grid-cols-12 lg:gap-x-[1.75%]">
        {portrait && (
          <div className="lg:col-span-5">
            <figure
              data-fx="text"
              className="att-plate att-work-card lg:sticky lg:top-28"
            >
              <div className="relative block aspect-[4/5] w-full overflow-hidden rounded-sm att-work-media">
                <div className="absolute inset-0">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    sizes="(min-width:1024px) 36vw, 92vw"
                    quality={85}
                    draggable={false}
                    className="object-cover"
                    style={
                      portrait.position
                        ? { objectPosition: portrait.position }
                        : undefined
                    }
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="aln-scrim pointer-events-none absolute inset-0"
                />

                {/* Name running up the left edge */}
                <span
                  aria-hidden="true"
                  className="aln-vertical absolute left-3 top-4 sm:left-4"
                >
                  {bio.name} · {bio.role}
                </span>

                {bio.pull && (
                  <div className="absolute inset-x-0 bottom-0 p-[clamp(1rem,2.4vw,2rem)] pl-[clamp(2.75rem,4vw,3.5rem)]">
                    <p className="aln-pull">{bio.pull}</p>
                  </div>
                )}
              </div>
            </figure>
          </div>
        )}

        <div
          className={
            portrait
              ? "flex flex-col gap-(--att-sp-lg) lg:col-span-7"
              : "flex max-w-[44rem] flex-col gap-(--att-sp-lg) lg:col-span-12"
          }
        >
          <p data-fx="text" className="aln-leadxl text-(--att-black)">
            {bio.lead}
          </p>

          {bio.body && bio.body.length > 0 && (
            <div className="flex max-w-[36rem] flex-col gap-(--att-sp-sm)">
              {bio.body.map((paragraph, i) => (
                <p
                  key={i}
                  data-fx="text"
                  className="att-body text-[1rem]! leading-[1.7]! text-(--att-black)/70!"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {bio.milestones && bio.milestones.length > 0 && (
            <ol
              data-fx="stagger"
              className="border-b border-(--att-line)"
              aria-label={`${bio.name}: milestones`}
            >
              {bio.milestones.map((m) => (
                <li
                  key={`${m.year}-${m.text.slice(0, 16)}`}
                  className="grid grid-cols-[minmax(5.5rem,8.5rem)_minmax(0,1fr)] items-baseline gap-x-4 border-t border-(--att-line) py-5 sm:grid-cols-[minmax(8rem,12rem)_minmax(0,1fr)]"
                >
                  <span className="att-heading text-balance text-[clamp(var(--att-fs-2),1rem+1.4vw,var(--att-fs-4))]! leading-none! text-(--att-signal)">
                    {m.year}
                  </span>
                  <p className="att-body max-w-[34rem] text-[0.95rem]! leading-[1.6]! text-(--att-black)/80!">
                    {m.text}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </article>
  );
}
