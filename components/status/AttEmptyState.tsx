export function AttEmptyState({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="att-card border-dashed p-10 text-center">
      {eyebrow && <p className="att-eyebrow mb-2">{eyebrow}</p>}
      <p className="att-heading text-lg">{title}</p>
      {description && (
        <p className="att-body mt-2 text-[var(--att-black)]/60">{description}</p>
      )}
    </div>
  );
}
