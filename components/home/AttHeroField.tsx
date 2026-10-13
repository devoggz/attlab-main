import { cn } from "@/lib/utils/cn";

/**
 * Hero surface wrapper (the `.att-field` class in globals.css).
 *
 * The cursor-lit grid this used to drive was removed, but its pointermove
 * listener kept running: it wrote three CSS variables on every mouse move
 * for nothing, which restyled the whole hero subtree each frame. It is now a
 * plain server-rendered wrapper, so it ships no client JavaScript at all.
 */
export function AttHeroField({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("att-field", className)}>{children}</div>;
}
