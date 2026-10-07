"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttStatus } from "@/components/status/AttStatus";
import { AttButton } from "@/components/buttons/AttButton";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { useAdmin } from "@/components/admin/AdminContext";
import { getAdminOrders, advanceOrder } from "@/lib/api/admin";
import type { Order } from "@/types/order";

const NEXT_STATUS: Record<string, string> = {
  ORDER_RECEIVED: "CONFIRMED",
  CONFIRMED: "IN_PRODUCTION",
  IN_PRODUCTION: "QUALITY_CHECK",
  QUALITY_CHECK: "READY",
  READY: "DISPATCHED",
  DISPATCHED: "DELIVERED",
  DELIVERED: "COMPLETED",
};

export default function AdminOrdersPage() {
  const { token } = useAdmin();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const refresh = useCallback(() => {
    getAdminOrders(token).then(setOrders);
  }, [token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleAdvance(orderId: string, status: string) {
    setBusy(orderId);
    try {
      await advanceOrder(orderId, status, token);
      refresh();
    } finally {
      setBusy(null);
    }
  }

  return (
    <AttSection>
      <AttContainer>
        <AttPageHeader eyebrow="ORDERS" title="Order management." />
        <div className="mt-8">
          {!orders ? (
            <p className="att-body text-[var(--att-black)]/60">Loading…</p>
          ) : orders.length === 0 ? (
            <AttEmptyState title="No orders yet" />
          ) : (
            <div className="space-y-3">
              {orders.map((order) => {
                const next = NEXT_STATUS[order.status];
                return (
                  <div key={order.id} className="att-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="att-mono text-sm text-[var(--att-black)]/60 hover:text-[var(--att-signal)]"
                        >
                          {order.orderNumber}
                        </Link>
                        <p className="att-heading text-lg">{order.projectName}</p>
                      </div>
                      <AttStatus status={order.status} />
                    </div>
                    {next && (
                      <div className="mt-4 border-t border-[var(--att-line)] pt-4">
                        <AttButton
                          variant="secondary"
                          onClick={() => handleAdvance(order.id, next)}
                          disabled={busy === order.id}
                        >
                          {busy === order.id ? "Working…" : `Advance to ${next.replace(/_/g, " ")}`}
                        </AttButton>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </AttContainer>
    </AttSection>
  );
}
