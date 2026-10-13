"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils/cn";
import { AttArtwork, toneForCategory } from "@/components/visuals/AttArtwork";

/** Diameter of the cursor halo, in px. Keep in sync with the size classes below. */
const HALO = 84;

/** One accent per discipline — the same palette as the services accordion. */
const CATEGORY_COLOR: Record<string, string> = {
  Branding: "#A126BF",
  Digital: "#00A892",
  Film: "#C96928",
  Photography: "#2B8AD8",
  Print: "#39A020",
  Impact: "#FF3B30",
  Campaign: "#C96928",
};
const FALLBACK_COLOR = "#FF3B30";

/**
 * Selected-work tile: image-led, sharp-cornered, with the details laid over the
 * artwork.
 *
 *   [ category  ·········  year ]
 *   [                           ]
 *   [  Title                    ]
 *   [  CLIENT                   ]
 *   [  one-line brief (hover)   ]
 *
 * Hover (mouse only):
 *   - the image eases back a few percent inside its frame
 *   - the scrim deepens so the text stays legible
 *   - the brief slides open under the title
 *   - an OPEN halo follows the pointer
 * Touch devices keep the static card, with no sticky hover states.
 *
 * The halo is positioned with a transform (never left/top), and a small rAF
 * loop only runs while the pointer is moving, so there is no layout work and
 * nothing running at rest.
 */
export function AttWorkTile({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const tile = useRef<HTMLAnchorElement>(null);
  const halo = useRef<HTMLSpanElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, last: 0, raf: 0 });

  const accent = CATEGORY_COLOR[project.category] ?? FALLBACK_COLOR;

  const paint = () => {
    const el = halo.current;
    if (el) {
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    }
  };

  const tick = (now: number) => {
    const p = pos.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dt = Math.min(48, now - (p.last || now));
    p.last = now;

    // Frame-rate independent ease toward the pointer (~90ms time constant).
    const k = reduce ? 1 : 1 - Math.exp(-dt / 90);
    p.x += (p.tx - p.x) * k;
    p.y += (p.ty - p.y) * k;
    paint();

    if (Math.abs(p.tx - p.x) > 0.1 || Math.abs(p.ty - p.y) > 0.1) {
      p.raf = requestAnimationFrame(tick);
    } else {
      p.raf = 0;
      p.last = 0;
    }
  };

  const target = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = tile.current?.getBoundingClientRect();
    if (!rect) return;
    pos.current.tx = e.clientX - rect.left;
    pos.current.ty = e.clientY - rect.top;
  };

  const onEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "touch") return;
    target(e);
    // Snap to the pointer instead of gliding in from wherever it last was.
    pos.current.x = pos.current.tx;
    pos.current.y = pos.current.ty;
    paint();
    if (halo.current) halo.current.style.willChange = "transform";
  };

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "touch") return;
    target(e);
    if (!pos.current.raf) pos.current.raf = requestAnimationFrame(tick);
  };

  const onLeave = () => {
    if (halo.current) halo.current.style.willChange = "auto";
  };

  useEffect(() => {
    const p = pos.current;
    return () => {
      if (p.raf) cancelAnimationFrame(p.raf);
    };
  }, []);

  return (
    <Link
      ref={tile}
      href={`/work/${project.slug}`}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ "--tile-accent": accent } as CSSProperties}
      className={cn(
        "group relative block w-full overflow-hidden bg-[#0a0a0a] outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--att-signal)",
        className,
      )}
    >
      {/* Artwork — eases back inside the frame on hover (sharp edges kept) */}
      <div className="absolute inset-0 overflow-hidden transition-transform duration-700 ease-(--att-ease-out-quint) group-hover:scale-[0.95] group-focus-visible:scale-[0.95] motion-reduce:transition-none">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw"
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

      {/* Scrim — a resting gradient, plus a deeper one that fades in on hover.
          Fading opacity (not the gradient) keeps it on the compositor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0a0a0a]/85 via-[#0a0a0a]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-[#0a0a0a]/5 opacity-0 transition-opacity duration-500 ease-(--att-ease-out-quint) group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      {/* Top row — category with its colour square, and the year */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3 md:inset-x-5 md:top-5">
        <span className="inline-flex items-center gap-2 bg-black/40 px-2.5 py-1.5 text-[0.62rem] font-medium uppercase leading-none tracking-[0.14em] text-white">
          <span
            aria-hidden="true"
            className="size-1.5 bg-(--tile-accent)"
          />
          {project.category}
        </span>
        <span className="bg-black/40 px-2 py-1.5 text-[0.7rem] leading-none tabular-nums text-white/80">
          {project.year}
        </span>
      </div>

      {/* Bottom — title, client, and the brief that slides open on hover */}
      <div className="absolute inset-x-4 bottom-4 md:inset-x-5 md:bottom-5">
        <h3 className="text-[1.05rem] font-semibold leading-tight tracking-[-0.01em] text-white transition-transform duration-500 ease-(--att-ease-out-quint) group-hover:-translate-y-0.5 motion-reduce:transition-none lg:text-[clamp(1.1rem,1.5vw,1.55rem)]">
          {project.title}
        </h3>
        <p className="mt-1 truncate text-[0.68rem] uppercase tracking-[0.12em] text-white/60">
          {project.client}
        </p>

        <div className="hidden grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-(--att-ease-out-quint) group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none lg:grid">
          <div className="overflow-hidden">
            <p className="line-clamp-2 max-w-md pt-2 text-sm leading-relaxed text-white/85">
              {project.brief}
            </p>
          </div>
        </div>
      </div>

      {/* Cursor-following OPEN halo — mouse and pen only */}
      <span
        ref={halo}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-[42px] -mt-[42px] hidden size-[84px] items-center justify-center rounded-full bg-white/10 text-[0.62rem] font-medium tracking-[0.15em] text-white opacity-0 transition-opacity duration-300 ease-(--att-ease-out-quint) group-hover:opacity-100 group-hover:backdrop-blur-xl [@media(hover:hover)_and_(pointer:fine)]:flex"
        style={{ width: HALO, height: HALO }}
      >
        OPEN
      </span>
    </Link>
  );
}
