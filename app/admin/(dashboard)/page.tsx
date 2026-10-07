"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttDashboardCard } from "@/components/dashboard/AttDashboardCard";
import { useAdmin } from "@/components/admin/AdminContext";
import { getOverview } from "@/lib/api/admin";
import type { Overview } from "@/types/admin";

export default function AdminOverviewPage() {
  const { staff, token } = useAdmin();
  const [overview, setOverview] = useState<Overview | null>(null);

  useEffect(() => {
    getOverview(token).then(setOverview);
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <p className="att-eyebrow mb-2">OVERVIEW</p>
        <h1 className="att-heading mb-8">Welcome, {staff.name.split(" ")[0]}.</h1>

        {!overview ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <AttDashboardCard label="OPEN QUOTES" value={overview.openQuotes} />
            <AttDashboardCard label="ACTIVE ORDERS" value={overview.activeOrders} />
            <AttDashboardCard label="IN PRODUCTION" value={overview.ordersInProduction} />
            <AttDashboardCard label="DELIVERIES (7D)" value={overview.deliveriesThisWeek} />
            <AttDashboardCard
              label="REVENUE (MTD)"
              value={`KES ${overview.monthlyRevenue.toLocaleString()}`}
            />
          </div>
        )}
      </AttContainer>
    </AttSection>
  );
}
