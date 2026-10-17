import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { PlateRatio, ProjectPanel } from "@/types/project";

/* Class names written out in full so Tailwind can see them. */
const RATIO: Record<PlateRatio, string> = {
  "21/9": "aspect-[21/9]",
  "16/9": "aspect-[16/9]",
  "3/2": "aspect-[3/2]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "9/16": "aspect-[9/16]",
};

const frame = "relative block w-full overflow-hidden rounded-sm";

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
  const pictureRight =
    (panel.align ?? (Number(panel.number) % 2 === 1 ? "right" : "left")) ===
    "right";
  const [first, ...rest] = panel.body;
  // First sentence at full strength, the rest a step softer — as elsewhere on the site.
  const cut = (first ?? "").search(/[.!?](\s|$)/);
  const lead = cut >= 0 ? first.slice(0, cut + 1) : (first ?? "");
  const leadRest = cut >= 0 ? first.slice(cut + 1).trim() : "";

  return (
    <article className="aln relative isolate overflow-x-clip py-(--att-sp-md)">
      <span
        aria-hidden="true"
        className={cn(
          "aln-numeral aln-drift",
          pictureRight ? "left-0" : "right-0",
        )}
      >
        {panel.number}
      </span>

      <div className="grid items-start gap-(--att-sp-lg) lg:grid-cols-12 lg:gap-x-[1.75%]">
        {/* Text */}
        <div
          className={cn(
            "flex flex-col gap-(--att-sp-md) lg:sticky lg:top-28",
            image ? "lg:col-span-5" : "lg:col-span-8",
            pictureRight ? "lg:order-1" : "lg:order-2",
          )}
        >
          <p data-fx="text" className="att-eyebrow">
            {panel.number}
            {panel.kicker ? ` — ${panel.kicker}` : ""}
          </p>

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

          <div className="flex max-w-[34rem] flex-col gap-(--att-sp-sm)">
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
              "lg:col-span-7",
              pictureRight ? "lg:order-2" : "lg:order-1",
            )}
          >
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
                  <>
                    <div
                      aria-hidden="true"
                      className="aln-scrim pointer-events-none absolute inset-0"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-[clamp(1rem,2.4vw,2rem)]">
                      <span className="aln-chip">
                        {panel.number}
                        {panel.kicker ? ` · ${panel.kicker}` : ""}
                      </span>
                      <p className="aln-pull">{panel.pull}</p>
                    </div>
                  </>
                )}
              </div>
              {image.caption && (
                <figcaption className="mt-3 text-[0.9rem] leading-snug">
                  {image.caption}
                </figcaption>
              )}
            </figure>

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
          </div>
        )}
      </div>
    </article>
  );
}
