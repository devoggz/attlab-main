"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { useAdmin } from "@/components/admin/AdminContext";
import { getAdminOrders } from "@/lib/api/admin";
import type { Order } from "@/types/order";

// Production Kanban (§29): NEW / CONFIRMED / IN PRODUCTION / QUALITY
// CHECK / READY / DISPATCHED. "NEW" maps to ORDER_RECEIVED.
const COLUMNS: { status: string; label: string }[] = [
  { status: "ORDER_RECEIVED", label: "New" },
  { status: "CONFIRMED", label: "Confirmed" },
  { status: "IN_PRODUCTION", label: "In production" },
  { status: "QUALITY_CHECK", label: "Quality check" },
  { status: "READY", label: "Ready" },
  { status: "DISPATCHED", label: "Dispatched" },
];

export default function AdminProductionPage() {
  const { token } = useAdmin();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    getAdminOrders(token).then(setOrders);
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <AttPageHeader eyebrow="PRODUCTION" title="Board." />
        <div className="mt-8 grid gap-px overflow-x-auto border border-[var(--att-line)] bg-[var(--att-line)] sm:grid-cols-3 lg:grid-cols-6">
          {COLUMNS.map((col) => {
            const inColumn = orders.filter((o) => o.status === col.status);
            return (
              <div key={col.status} className="min-w-[180px] bg-[var(--att-paper)] p-4">
                <p className="att-eyebrow mb-3">
                  {col.label} ({inColumn.length})
                </p>
                <div className="space-y-2">
                  {inColumn.map((order) => (
                    <div key={order.id} className="att-card p-3">
                      <p className="att-mono text-xs text-[var(--att-black)]/60">
                        {order.orderNumber}
                      </p>
                      <p className="att-body text-sm">{order.projectName}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </AttContainer>
    </AttSection>
  );
}
