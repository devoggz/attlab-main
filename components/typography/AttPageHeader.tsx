import { AttContainer } from "@/components/layout/AttContainer";

export function AttPageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="att-page-header">
      <AttContainer>
        {eyebrow && <p className="att-eyebrow mb-3">{eyebrow}</p>}
        <h1 className="att-display">{title}</h1>
        {description && (
          <p className="att-body mt-5 max-w-xl text-lg">{description}</p>
        )}
      </AttContainer>
    </div>
  );
}
