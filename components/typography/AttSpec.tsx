export function AttSpec({ label, value }: { label: string; value: string }) {
  return (
    <p className="att-spec">
      <span>{label}</span>
      <span className="text-[var(--att-black)]">{value}</span>
    </p>
  );
}
