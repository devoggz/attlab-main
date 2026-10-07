import { cn } from "@/lib/utils/cn";

export function AttBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "att-mono inline-flex items-center border border-[var(--att-black)] px-2 py-0.5 text-xs uppercase tracking-wide",
        className
      )}
    >
      {children}
    </span>
  );
}
