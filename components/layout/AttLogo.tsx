import { cn } from "@/lib/utils/cn";

/**
 * Brand logo with automatic light/dark swap.
 * Both files are rendered and CSS (.att-logo-light / .att-logo-dark in
 * globals.css) shows the right one, so there is no flash of the wrong logo
 * on load. Plain <img>: SVGs aren't optimised by next/image anyway.
 *
 *   light mode → /images/att-logo.svg
 *   dark mode  → /images/att-logo-dark.svg
 */
export function AttLogo({ className }: { className?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/att-logo.svg"
        alt="ATTLAB"
        height={28}
        decoding="async"
        className={cn("att-logo-light w-auto", className)}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/att-logo-dark.svg"
        alt=""
        aria-hidden="true"
        height={28}
        decoding="async"
        className={cn("att-logo-dark w-auto", className)}
      />
    </>
  );
}
