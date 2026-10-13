import { cn } from "@/lib/utils/cn";

export function AttSection({
  className,
  children,
  id,
  ...rest
}: React.ComponentPropsWithoutRef<"section">) {
  return (
    <section id={id} className={cn("att-section", className)} {...rest}>
      {children}
    </section>
  );
}
