"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttDashboardCard } from "@/components/dashboard/AttDashboardCard";
import { AttStatus } from "@/components/status/AttStatus";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { usePortal } from "@/components/portal/PortalContext";
import { getDashboard } from "@/lib/api/portal";
import type { Dashboard } from "@/types/portal";

export default function PortalDashboardPage() {
  const { client, token } = usePortal();
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard(token)
      .then(setDashboard)
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <p className="att-eyebrow mb-2">DASHBOARD</p>
        <h1 className="att-heading mb-8">
          Welcome back, {client.contactName.split(" ")[0]}.
        </h1>

        {loading || !dashboard ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <AttDashboardCard label="PENDING QUOTES" value={dashboard.pendingQuotes} />
              <AttDashboardCard label="APPROVED QUOTES" value={dashboard.approvedQuotes} />
              <AttDashboardCard label="ORDERS IN PRODUCTION" value={dashboard.ordersInProduction} />
              <AttDashboardCard label="DOCUMENTS" value={dashboard.documents} />
            </div>

            <div className="mt-10">
              <p className="att-eyebrow mb-4">RECENT QUOTES</p>
              {dashboard.recentQuotes.length === 0 ? (
                <AttEmptyState
                  title="No quotes yet"
                  description="Once you submit a brief, your quotes will show up here."
                />
              ) : (
                <div className="space-y-2">
                  {dashboard.recentQuotes.map((quote) => (
                    <div
                      key={quote.id}
                      className="att-card flex items-center justify-between p-4"
                    >
                      <div>
                        <p className="att-mono text-sm">{quote.quoteNumber || "Not yet numbered"}</p>
                        <p className="att-body text-[var(--att-black)]/70">{quote.projectName}</p>
                      </div>
                      <AttStatus status={quote.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </AttContainer>
    </AttSection>
  );
}
