import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { PlateRatio, PlateSpan, ProjectPanel } from "@/types/project";

/* Class names written out in full so Tailwind can see them. */
const RATIO: Record<PlateRatio, string> = {
  "21/9": "aspect-[21/9]",
  "16/9": "aspect-video",
  "3/2": "aspect-[3/2]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "9/16": "aspect-[9/16]",
};

const frame = "relative block w-full overflow-hidden rounded-sm";

/* The wall of extra pictures sits on a 12-column row, like the gallery.
   Phones stack everything (a "narrow" print is pinned to the right); from
   `sm` up each picture takes its span. */
const WALL_SPAN: Record<PlateSpan, string> = {
  full: "col-span-12",
  wide: "col-span-12 sm:col-span-8",
  half: "col-span-12 sm:col-span-6",
  narrow: "col-span-8 col-start-5 sm:col-span-4 sm:col-start-auto",
};
const WALL_SIZES: Record<PlateSpan, string> = {
  full: "(min-width:1024px) 52vw, 92vw",
  wide: "(min-width:1024px) 35vw, (min-width:640px) 60vw, 92vw",
  half: "(min-width:1024px) 26vw, (min-width:640px) 46vw, 92vw",
  narrow: "(min-width:1024px) 17vw, (min-width:640px) 30vw, 62vw",
};

/**
 * One exhibition panel, set like the wall it came from.
 *
 *  · an outsized outline numeral drifts behind the headline
 *  · two-tone headline: black title, softer subtitle, signal full stop
 *  · the first paragraph is the lead (drop cap), the rest sit softer
 *  · the main picture carries a line of type over it; the second picture
 *    overlaps it like a print pinned beside the first
 *  · the text pins while the pictures scroll past (desktop)
 *
 * Server component — motion is `data-fx` reveals + CSS scroll-driven drift.
 */
export function AttExhibitionPanel({ panel }: { panel: ProjectPanel }) {
  const { image, pairedImage } = panel;
  const extras = panel.extraImages ?? [];
  // The main and second pictures are 01 and 02; the wall carries on from 03.
  const firstExtra = 1 + (image ? 1 : 0) + (pairedImage ? 1 : 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  const pictureRight =
    (panel.align ?? (Number(panel.number) % 2 === 1 ? "right" : "left")) ===
    "right";
  const [first, ...rest] = panel.body;
  // First sentence at full strength, the rest a step softer — as elsewhere on the site.
  const cut = (first ?? "").search(/[.!?](\s|$)/);
  const lead = cut >= 0 ? first.slice(0, cut + 1) : (first ?? "");
  const leadRest = cut >= 0 ? first.slice(cut + 1).trim() : "";

  return (
    <article className="aln relative isolate w-full max-w-full overflow-x-clip py-(--att-sp-md)">
      <div className="grid grid-cols-1 items-start gap-(--att-sp-lg) lg:grid-cols-12 lg:gap-x-[1.75%]">
        {/* Text */}
        <div
          className={cn(
            "flex min-w-0 flex-col gap-(--att-sp-md) lg:sticky lg:top-28",
            image ? "lg:col-span-5" : "lg:col-span-8",
            pictureRight ? "lg:order-1" : "lg:order-2",
          )}
        >
          <h4 data-fx="text" className="aln-title">
            {panel.title}
            {panel.subtitle ? (
              <span className="aln-subtitle">
                {panel.subtitle}
                <span className="att-dot" aria-hidden="true" />
              </span>
            ) : (
              <span className="att-dot" aria-hidden="true" />
            )}
          </h4>

          <div className="flex max-w-136 flex-col gap-(--att-sp-sm)">
            {lead && (
              <p
                data-fx="text"
                className="att-body text-[clamp(1.0625rem,0.98rem+0.4vw,1.2rem)]! leading-[1.618]!"
              >
                <span className="text-(--att-black)/90">{lead}</span>
                {leadRest && (
                  <span className="text-(--att-black)/55"> {leadRest}</span>
                )}
              </p>
            )}
            {rest.map((paragraph, i) => (
              <p
                key={i}
                data-fx="text"
                className="att-body text-[0.95rem]! leading-[1.618]! text-(--att-black)/60!"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Pictures */}
        {image && (
          <div
            className={cn(
              "min-w-0 lg:col-span-7",
              pictureRight ? "lg:order-2" : "lg:order-1",
            )}
          >
            <div className="relative">
              <figure data-fx="text" className="att-plate att-work-card">
                <div
                  className={cn(
                    frame,
                    "att-work-media",
                    RATIO[image.ratio ?? "4/5"],
                  )}
                >
                  <div className="absolute inset-0">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width:1024px) 52vw, 92vw"
                      quality={85}
                      draggable={false}
                      className={
                        image.fit === "contain"
                          ? "object-contain p-[6%]"
                          : "object-cover"
                      }
                      style={
                        image.position
                          ? { objectPosition: image.position }
                          : undefined
                      }
                    />
                  </div>

                  {panel.pull && (
                    <div
                      aria-hidden="true"
                      className="aln-scrim pointer-events-none absolute inset-0"
                    />
                  )}
                </div>
                {image.caption && (
                  <figcaption className="mt-3 text-[0.9rem] leading-snug">
                    {image.caption}
                  </figcaption>
                )}
              </figure>

              {/* {panel.pull && (
                <div
                  data-fx="text"
                  className="aln-pull-over pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 p-[clamp(1rem,2.4vw,2rem)] opacity-65"
                >
                  <p className="aln-pull">{panel.pull}</p>
                </div>
              )} */}
            </div>

            {pairedImage && (
              <figure
                data-fx="text"
                className={cn(
                  "att-plate att-work-card relative z-10 mt-[-12%] w-[58%]",
                  pictureRight ? "ml-auto" : "mr-auto",
                )}
              >
                <div className="rounded-sm bg-(--att-paper) p-[0.45rem] sm:p-[0.7rem]">
                  <div
                    className={cn(
                      frame,
                      "att-work-media",
                      RATIO[pairedImage.ratio ?? "3/2"],
                    )}
                  >
                    <div className="absolute inset-0">
                      <Image
                        src={pairedImage.src}
                        alt={pairedImage.alt}
                        fill
                        sizes="(min-width:1024px) 30vw, 60vw"
                        quality={85}
                        draggable={false}
                        className={
                          pairedImage.fit === "contain"
                            ? "object-contain p-[6%]"
                            : "object-cover"
                        }
                        style={
                          pairedImage.position
                            ? { objectPosition: pairedImage.position }
                            : undefined
                        }
                      />
                    </div>
                  </div>
                </div>
                {pairedImage.caption && (
                  <figcaption className="mt-2 text-[0.85rem] leading-snug">
                    {pairedImage.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* The rest of the wall — only panels with more than two pictures. */}
            {extras.length > 0 && (
              <div
                className="aln-wall mt-[clamp(2.25rem,6vw,4.5rem)]"
                role="group"
                aria-label={`More pictures from ${panel.title}`}
              >
                <div data-fx="text" className="aln-wall-head">
                  <span className="aln-wall-label">On the same wall</span>
                  {/* <span className="aln-wall-count" aria-hidden="true">
                    +{pad(extras.length)}
                  </span> */}
                </div>

                <div className="grid grid-cols-12 items-start gap-x-3 gap-y-[clamp(1rem,2.4vw,1.75rem)] sm:gap-x-4">
                  {extras.map((extra, i) => {
                    const span = extra.span ?? "half";
                    return (
                      <figure
                        key={extra.src}
                        data-fx="text"
                        className={cn(
                          "att-plate att-work-card min-w-0",
                          WALL_SPAN[span],
                        )}
                      >
                        <div
                          className={cn(
                            frame,
                            "att-work-media",
                            RATIO[extra.ratio ?? "4/3"],
                          )}
                        >
                          <div className="absolute inset-0">
                            <Image
                              src={extra.src}
                              alt={extra.alt}
                              fill
                              sizes={WALL_SIZES[span]}
                              quality={85}
                              draggable={false}
                              className={
                                extra.fit === "contain"
                                  ? "object-contain p-[6%]"
                                  : "object-cover"
                              }
                              style={
                                extra.position
                                  ? { objectPosition: extra.position }
                                  : undefined
                              }
                            />
                          </div>
                        </div>
                        <figcaption className="aln-wall-cap">
                          {/* <span className="aln-fig">{pad(firstExtra + i)}</span> */}
                          {extra.caption && <span>{extra.caption}</span>}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
