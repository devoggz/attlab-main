"use client";

import { use, useCallback, useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttStatus } from "@/components/status/AttStatus";
import { AttSpec } from "@/components/typography/AttSpec";
import { AttButton } from "@/components/buttons/AttButton";
import { AttOrderTimeline } from "@/components/orders/AttOrderTimeline";
import { AttActivityFeed } from "@/components/admin/AttActivityFeed";
import { useAdmin } from "@/components/admin/AdminContext";
import { getAdminOrder, advanceOrder } from "@/lib/api/admin";
import { ORDER_STEP_INDEX, type Order } from "@/types/order";
import type { ActivityEntry } from "@/types/admin";

const NEXT_STATUS: Record<string, string> = {
  ORDER_RECEIVED: "CONFIRMED",
  CONFIRMED: "IN_PRODUCTION",
  IN_PRODUCTION: "QUALITY_CHECK",
  QUALITY_CHECK: "READY",
  READY: "DISPATCHED",
  DISPATCHED: "DELIVERED",
  DELIVERED: "COMPLETED",
};

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { token } = useAdmin();
  const [order, setOrder] = useState<Order | null>(null);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const refresh = useCallback(() => {
    getAdminOrder(id, token).then((res) => {
      setOrder(res.data);
      setActivity(res.activity);
    });
  }, [id, token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleAdvance(status: string) {
    setBusy(true);
    setError(undefined);
    try {
      await advanceOrder(id, status, token);
      refresh();
    } catch {
      setError("Could not update this order.");
    } finally {
      setBusy(false);
    }
  }

  if (!order) {
    return (
      <AttSection>
        <AttContainer>
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        </AttContainer>
      </AttSection>
    );
  }

  const stepIndex = ORDER_STEP_INDEX[order.status] ?? -1;
  const next = NEXT_STATUS[order.status];

  return (
    <AttSection>
      <AttContainer>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="att-eyebrow mb-2">{order.orderNumber}</p>
            <h1 className="att-heading">{order.projectName}</h1>
          </div>
          <AttStatus status={order.status} />
        </div>

        <div className="mt-8">
          {order.status === "CANCELLED" ? (
            <p className="att-body text-[var(--att-black)]/60">This order was cancelled.</p>
          ) : (
            <AttOrderTimeline currentStepIndex={stepIndex} />
          )}
        </div>

        {error && <p className="att-mono mt-4 text-xs text-red-700">{error}</p>}

        {next && (
          <div className="mt-6">
            <AttButton onClick={() => handleAdvance(next)} disabled={busy}>
              {busy ? "Working…" : `Advance to ${next.replace(/_/g, " ")}`}
            </AttButton>
          </div>
        )}

        <div className="att-card mt-8 space-y-3 p-6">
          <AttSpec label="TOTAL" value={`KES ${order.total.toLocaleString()}`} />
          <AttSpec label="ITEMS" value={String(order.items.length)} />
        </div>

        <div className="mt-10">
          <p className="att-eyebrow mb-4">ACTIVITY</p>
          <AttActivityFeed entries={activity} />
        </div>
      </AttContainer>
    </AttSection>
  );
}
