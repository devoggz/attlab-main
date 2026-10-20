import { cn } from "@/lib/utils/cn";

// Order tracking timeline (§26). The Order domain itself ships in
// Milestone 08 — this component is ready now so M08 only has to pass
// real data in, not build the UI.
const STEPS = [
  "Order received",
  "Confirmed",
  "In production",
  "Quality check",
  "Ready",
  "Dispatched",
  "Delivered",
];

export function AttOrderTimeline({ currentStepIndex }: { currentStepIndex: number }) {
  return (
    <ol className="flex flex-wrap gap-2">
      {STEPS.map((step, i) => {
        const done = i < currentStepIndex;
        const active = i === currentStepIndex;
        return (
          <li
            key={step}
            className={cn(
              "att-mono border px-3 py-1.5 text-xs uppercase tracking-wide",
              active
                ? "border-(--att-black) bg-(--att-black) text-(--att-paper)"
                : done
                  ? "border-(--att-signal) text-(--att-signal)"
                  : "border-(--att-line) text-(--att-black)/40"
            )}
          >
            {step}
          </li>
        );
      })}
    </ol>
  );
}
