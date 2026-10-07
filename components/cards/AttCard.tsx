import { cn } from "@/lib/utils/cn";

export function AttCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("att-card p-6", className)}>{children}</div>;
}
