import { cn } from "@/lib/utils/cn";

export function AttContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("att-container", className)}>{children}</div>;
}
