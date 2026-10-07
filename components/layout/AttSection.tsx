import { cn } from "@/lib/utils/cn";

export function AttSection({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("att-section", className)}>
      {children}
    </section>
  );
}
