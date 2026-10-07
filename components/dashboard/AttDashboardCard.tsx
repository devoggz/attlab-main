export function AttDashboardCard({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <div className="att-card p-6">
      <p className="att-label mb-2">{label}</p>
      <p className="att-display text-4xl">{value}</p>
    </div>
  );
}
