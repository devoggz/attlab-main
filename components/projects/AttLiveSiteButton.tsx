import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

/* GRUTH live-site button. Forest pill, gold datum dot, gold arrow disc — the
   same greens as the GRUTH panels. Opens the live site in a new tab. Pure
   CSS motion (no client JS): the disc nudges up-right on hover/focus. */

const BRAND = {
  forest: "#1B2812",
  moss: "#3F5A24",
  gold: "#C49A36",
  cream: "#F4F2EA",
} as const;

function hostOf(href: string) {
  try {
    return new URL(href).host.replace(/^www\./, "");
  } catch {
    return href;
  }
}

export function AttLiveSiteButton({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${hostOf(href)}, opens in a new tab)`}
      className={cn(
        "group relative inline-flex max-w-full items-center gap-5 rounded-full border py-2 pr-2 pl-6 transition-[background-color,border-color,box-shadow] duration-500 ease-(--att-ease-out-quint)",
        "border-[rgb(244_242_234/0.14)] bg-(--gruth-forest) text-(--gruth-cream)",
        "hover:bg-(--gruth-moss) hover:shadow-[0_18px_40px_-18px_rgb(27_40_18/0.7)]",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--gruth-gold)",
        className,
      )}
      style={
        {
          "--gruth-forest": BRAND.forest,
          "--gruth-moss": BRAND.moss,
          "--gruth-gold": BRAND.gold,
          "--gruth-cream": BRAND.cream,
        } as React.CSSProperties
      }
    >
      {/* live datum */}
      <span className="relative grid size-2 shrink-0 place-items-center">
        <span
          className="absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden"
          style={{ backgroundColor: BRAND.gold }}
        />
        <span
          className="relative size-2 rounded-full"
          style={{ backgroundColor: BRAND.gold }}
        />
      </span>

      <span className="flex min-w-0 flex-col items-start gap-1.5 text-left">
        <span className="text-[0.95rem] leading-none font-medium tracking-[-0.01em]">
          {label}
        </span>
        <span
          className="att-mono truncate text-[0.62rem] leading-none tracking-[0.14em] uppercase"
          style={{ color: "rgb(244 242 234 / 0.55)" }}
        >
          {hostOf(href)}
        </span>
      </span>

      <span
        className="grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-(--att-ease-out-quint) group-hover:scale-105"
        style={{ backgroundColor: BRAND.gold, color: BRAND.forest }}
      >
        <ArrowUpRight
          className="size-[1.1rem] transition-transform duration-500 ease-(--att-ease-out-quint) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      </span>
    </a>
  );
}
