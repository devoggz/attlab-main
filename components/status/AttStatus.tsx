import { cn } from "@/lib/utils/cn";

const STATUS_STYLES: Record<string, string> = {
  draft: "border-[var(--att-line)] text-[var(--att-black)]/60",
  submitted: "border-[var(--att-black)] text-[var(--att-black)]",
  under_review: "border-[var(--att-black)] text-[var(--att-black)]",
  quoted: "border-[var(--att-signal)] text-[var(--att-signal)]",
  sent: "border-[var(--att-signal)] text-[var(--att-signal)]",
  approved: "border-green-700 text-green-700",
  rejected: "border-red-700 text-red-700",
  expired: "border-[var(--att-line)] text-[var(--att-black)]/40",
  cancelled: "border-[var(--att-line)] text-[var(--att-black)]/40",
};

export function AttStatus({ status }: { status: string }) {
  const key = status.toLowerCase();
  return (
    <span
      className={cn(
        "att-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs uppercase tracking-wide",
        STATUS_STYLES[key] ??
          "border-[var(--att-line)] text-[var(--att-black)]/60",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-none bg-current" />
      {status.replace(/_/g, " ")}
    </span>
  );
}
