import type { ActivityEntry } from "@/types/admin";

const ACTION_LABELS: Record<string, string> = {
  quote_approved: "Quote approved",
  quote_rejected: "Quote rejected",
  order_created: "Order created",
  order_status_changed: "Status changed",
  order_document_added: "Document added",
};

export function AttActivityFeed({ entries }: { entries: ActivityEntry[] }) {
  if (entries.length === 0) {
    return <p className="att-body text-[var(--att-black)]/50">No activity yet.</p>;
  }

  return (
    <ol className="space-y-3">
      {entries.map((entry) => (
        <li key={entry.id} className="flex items-baseline gap-3 border-l-2 border-[var(--att-line)] pl-4">
          <div>
            <p className="att-mono text-xs uppercase tracking-wide text-[var(--att-signal)]">
              {ACTION_LABELS[entry.action] ?? entry.action}
            </p>
            <p className="att-body text-sm text-[var(--att-black)]/70">{entry.detail}</p>
            <p className="att-mono mt-0.5 text-xs text-[var(--att-black)]/40">
              {new Date(entry.createdAt).toLocaleString()}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
