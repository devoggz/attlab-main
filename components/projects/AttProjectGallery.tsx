"use client";

import { useCallback, useId, useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type {
  GalleryId,
  PlateRatio,
  PlateSpan,
  ProjectGalleries,
  ProjectImage,
  ProjectVideo,
} from "@/types/project";
import { AttLightbox } from "@/components/projects/AttLightbox";

/* ── Layout vocabulary ─────────────────────────────────────────────────
   Class names are written out in full so Tailwind can see them.
   Desktop is a 12-column grid; phones stack (halves pair up from `sm`). */

const SPAN: Record<PlateSpan, string> = {
  full: "col-span-6 lg:col-span-12",
  wide: "col-span-6 lg:col-span-8",
  half: "col-span-6 sm:col-span-3 lg:col-span-6",
  narrow: "col-span-6 sm:col-span-3 lg:col-span-4",
};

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

/** Default frame for each span, so rows line up without any hand-tuning. */
const DEFAULT_RATIO: Record<PlateSpan, PlateRatio> = {
  full: "16/9",
  wide: "3/2",
  half: "4/3",
  narrow: "4/5",
};

const SIZES: Record<PlateSpan, string> = {
  full: "(min-width:1618px) 1500px, 92vw",
  wide: "(min-width:1024px) 62vw, 92vw",
  half: "(min-width:1024px) 46vw, (min-width:640px) 46vw, 92vw",
  narrow: "(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw",
};

/**
 * Automatic rhythm when images don't set a `span`. Every row sums to 12:
 *   [ full ] [ half · half ] [ wide · narrow ] [ narrow · narrow · narrow ]
 */
const RHYTHM: PlateSpan[] = [
  "full",
  "half",
  "half",
  "wide",
  "narrow",
  "narrow",
  "narrow",
  "narrow",
];
const autoSpan = (i: number): PlateSpan => RHYTHM[i % RHYTHM.length];

const TABS: { id: GalleryId; label: string }[] = [
  { id: "brand", label: "Brand design" },
  { id: "report", label: "Report design" },
  { id: "wireframes", label: "Wireframes" },
  { id: "ui", label: "UX / UI" },
  { id: "web", label: "Website" },
  { id: "photography", label: "Photography" },
  { id: "film", label: "Film" },
];
const frame =
  "relative block w-full overflow-hidden bg-[var(--att-paper-dim)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]";

const zoom = cn(
  "absolute inset-0",
  "transition-transform duration-[1200ms]! ease-[var(--att-ease)]!",
  "group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100",
);

/* ── Caption row — same anatomy as the home-page tiles ── */
function Caption({ text, n }: { text?: string; n: number }) {
  return (
    <figcaption className="mt-3 flex items-start justify-between gap-4">
      <p className="min-w-0 text-[0.9rem] leading-snug">{text ?? ""}</p>
      <p className="att-index shrink-0">{String(n).padStart(2, "0")}</p>
    </figcaption>
  );
}

/* ── Image tile ── */
function ImagePlate({
  image,
  span,
  n,
  onOpen,
}: {
  image: ProjectImage;
  span: PlateSpan;
  n: number;
  onOpen: () => void;
}) {
  const ratio = image.ratio ?? DEFAULT_RATIO[span];
  return (
    <figure className={cn("att-plate group", SPAN[span])}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger: ${image.alt}`}
        className={cn(frame, "cursor-zoom-in", RATIO[ratio])}
      >
        <div className={zoom}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={SIZES[span]}
            className={
              image.fit === "contain" ? "object-contain p-[8%]" : "object-cover"
            }
            style={
              image.position ? { objectPosition: image.position } : undefined
            }
          />
        </div>
      </button>
      <Caption text={image.caption} n={n} />
    </figure>
  );
}

/* ── Video tile — poster first, the player only loads on click ── */
function VideoPlate({
  video,
  span,
  n,
}: {
  video: ProjectVideo;
  span: PlateSpan;
  n: number;
}) {
  const [playing, setPlaying] = useState(false);
  const ratio = video.ratio ?? "16/9";
  const canPlay = Boolean(video.src || video.embedUrl);

  const embed = video.embedUrl
    ? `${video.embedUrl}${video.embedUrl.includes("?") ? "&" : "?"}autoplay=1`
    : undefined;

  return (
    <figure className={cn("att-plate group", SPAN[span])}>
      <div className={cn(frame, RATIO[ratio], "bg-[var(--att-ink)]")}>
        {playing && video.src && (
          <video
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 size-full bg-black object-contain"
          />
        )}
        {playing && !video.src && embed && (
          <iframe
            src={embed}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        )}

        {!playing && (
          <button
            type="button"
            disabled={!canPlay}
            onClick={() => setPlaying(true)}
            aria-label={`Play film: ${video.title}`}
            className="absolute inset-0 block size-full cursor-pointer outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)] disabled:cursor-default"
          >
            <div className={zoom}>
              <Image
                src={video.poster}
                alt=""
                fill
                sizes={SIZES[span]}
                className="object-cover"
                style={
                  video.position
                    ? { objectPosition: video.position }
                    : undefined
                }
              />
            </div>
            <span className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/25" />
            {canPlay && (
              <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/25 text-[#fafaf8] backdrop-blur-sm transition-[transform,background-color,border-color] duration-500 ease-[var(--att-ease)] group-hover:scale-105 group-hover:border-[var(--att-signal)] group-hover:bg-[var(--att-signal)] group-hover:text-[#0a0a0a]">
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 18 20"
                  aria-hidden="true"
                >
                  <path d="M2 1.5v17L16 10z" fill="currentColor" />
                </svg>
              </span>
            )}
            {video.duration && (
              <span className="absolute bottom-3 left-3 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-white/85">
                {video.duration}
              </span>
            )}
          </button>
        )}
      </div>
      <Caption text={video.caption ?? video.title} n={n} />
    </figure>
  );
}

/* ── Gallery ── */
export function AttProjectGallery({
  galleries,
}: {
  galleries: ProjectGalleries;
}) {
  const uid = useId();
  const tabs = useMemo(
    () => TABS.filter((t) => (galleries[t.id]?.length ?? 0) > 0),
    [galleries],
  );

  const [active, setActive] = useState<GalleryId | undefined>(tabs[0]?.id);
  const [interacted, setInteracted] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const current: GalleryId | undefined =
    active && tabs.some((t) => t.id === active) ? active : tabs[0]?.id;

  const select = useCallback((id: GalleryId) => {
    setActive(id);
    setLightbox(null);
    setInteracted(true);
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  if (!current) return null;

  const images =
    current === "film" ? [] : (galleries[current] as ProjectImage[]);
  const videos = current === "film" ? (galleries.film ?? []) : [];

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (tabs.length < 2) return;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].id);
    document.getElementById(`${uid}-tab-${tabs[next].id}`)?.focus();
  };

  return (
    <div>
      <div className="att-split mb-[var(--att-sp-lg)]">
        <div>
          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            Gallery
          </p>
          <h2 data-fx="title" className="att-mega">
            Project
            <br />
            <span className="att-mega-accent">gallery</span>
          </h2>
        </div>

        {tabs.length > 1 && (
          <div
            data-fx="text"
            role="tablist"
            aria-label="Gallery"
            className="flex flex-wrap gap-2 lg:justify-self-end"
          >
            {tabs.map((t, i) => {
              const on = t.id === current;
              return (
                <button
                  key={t.id}
                  id={`${uid}-tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(t.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={cn(
                    "att-mono border px-3 py-1.5 text-xs uppercase tracking-wide transition-colors",
                    on
                      ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
                      : "border-[var(--att-line)] text-[var(--att-black)]/70 hover:border-[var(--att-black)]",
                  )}
                >
                  {t.label}
                  <span className="ml-2 opacity-50">
                    {galleries[t.id]?.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        key={current}
        id={`${uid}-panel`}
        role={tabs.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={tabs.length > 1 ? `${uid}-tab-${current}` : undefined}
        data-fx="stagger"
        className={cn(
          "att-gallery grid grid-cols-6 items-start gap-x-4 gap-y-10 lg:grid-cols-12 lg:gap-x-[1.75%] lg:gap-y-[var(--att-sp-lg)]",
          interacted && "att-fade-up",
        )}
        style={
          interacted ? ({ "--d": "0ms" } as React.CSSProperties) : undefined
        }
      >
        {images.map((image, i) => (
          <ImagePlate
            key={image.src}
            image={image}
            span={image.span ?? autoSpan(i)}
            n={i + 1}
            onOpen={() => setLightbox(i)}
          />
        ))}
        {videos.map((video, i) => (
          <VideoPlate
            key={video.poster}
            video={video}
            span={video.span ?? (i === 0 ? "full" : "half")}
            n={i + 1}
          />
        ))}
      </div>

      <AttLightbox
        items={images.map(({ src, alt, caption }) => ({ src, alt, caption }))}
        index={lightbox}
        onClose={closeLightbox}
        onIndexChange={setLightbox}
      />
    </div>
  );
}
