import { cn } from "@/lib/utils/cn";

/**
 * Wraps a section's content with the faint four-column rules used on the
 * home page's services section. Content sits above the rules (z-10).
 */
export function AttColumnRules({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 border-r border-(--att-black)/8 md:grid-cols-4"
      >
        <span className="border-l border-(--att-black)/8" />
        <span className="border-l border-(--att-black)/8" />
        <span className="hidden border-l border-(--att-black)/8 md:block" />
        <span className="hidden border-l border-(--att-black)/8 md:block" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
