export function AttSectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="att-section-header">
      <div>
        {eyebrow && <p className="att-eyebrow mb-2">{eyebrow}</p>}
        <h2 className="att-heading">{title}</h2>
      </div>
      {action}
    </div>
  );
}
