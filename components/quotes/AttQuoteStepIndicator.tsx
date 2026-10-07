const STEPS = ["What", "Details", "Brief", "Review"];

export function AttQuoteStepIndicator({ current }: { current: number }) {
  return (
    <div className="mb-10 flex flex-wrap items-center gap-2">
      {STEPS.map((label, i) => {
        const step = i + 1;
        const active = step === current;
        const done = step < current;
        return (
          <div key={label} className="flex items-center gap-2">
            <span
              className={`att-mono border px-3 py-1.5 text-xs uppercase tracking-wide ${
                active
                  ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
                  : done
                    ? "border-[var(--att-signal)] text-[var(--att-signal)]"
                    : "border-[var(--att-line)] text-[var(--att-black)]/40"
              }`}
            >
              {String(step).padStart(2, "0")} / {label}
            </span>
            {step < STEPS.length && (
              <span className="att-mono text-[var(--att-black)]/20">—</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
