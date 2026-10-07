"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { AttStatus } from "@/components/status/AttStatus";
import { AttSpec } from "@/components/typography/AttSpec";
import { usePortal } from "@/components/portal/PortalContext";
import { getPortalOrders } from "@/lib/api/orders";
import type { Order } from "@/types/order";
import Link from "next/link";

export default function PortalOrdersPage() {
  const { token } = usePortal();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    getPortalOrders(token).then(setOrders);
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <p className="att-eyebrow mb-2">ORDERS</p>
        <h1 className="att-heading mb-8">Your orders.</h1>

        {!orders ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : orders.length === 0 ? (
          <AttEmptyState
            title="No orders yet"
            description="Once a quote is approved, it becomes an order and you'll be able to track its production here."
          />
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/portal/orders/${order.id}`}
                className="att-card block p-6 transition-colors hover:border-[var(--att-black)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="att-mono text-sm text-[var(--att-black)]/60">
                      {order.orderNumber}
                    </p>
                    <p className="att-heading text-lg">{order.projectName}</p>
                  </div>
                  <AttStatus status={order.status} />
                </div>
                <div className="mt-4 border-t border-[var(--att-line)] pt-4">
                  <AttSpec label="TOTAL" value={`KES ${order.total.toLocaleString()}`} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </AttContainer>
    </AttSection>
  );
}
