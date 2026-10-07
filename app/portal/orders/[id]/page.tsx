"use client";

import { use, useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttStatus } from "@/components/status/AttStatus";
import { AttSpec } from "@/components/typography/AttSpec";
import { AttOrderTimeline } from "@/components/orders/AttOrderTimeline";
import { usePortal } from "@/components/portal/PortalContext";
import { getPortalOrder } from "@/lib/api/orders";
import { ORDER_STEP_INDEX, type Order } from "@/types/order";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PortalOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { token } = usePortal();
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getPortalOrder(id, token)
      .then(setOrder)
      .catch(() => setNotFound(true));
  }, [id, token]);

  if (notFound) {
    return (
      <AttSection>
        <AttContainer>
          <p className="att-body">We couldn&apos;t find that order.</p>
        </AttContainer>
      </AttSection>
    );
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
            <p className="att-body text-[var(--att-black)]/60">
              This order was cancelled.
            </p>
          ) : (
            <AttOrderTimeline currentStepIndex={stepIndex} />
          )}
        </div>

        <div className="att-card mt-8 space-y-3 p-6">
          <AttSpec label="TOTAL" value={`KES ${order.total.toLocaleString()}`} />
          <AttSpec label="ITEMS" value={String(order.items.length)} />
        </div>

        {order.documents.length > 0 && (
          <div className="mt-8">
            <p className="att-eyebrow mb-4">DOCUMENTS</p>
            <div className="space-y-2">
              {order.documents.map((doc, i) => (
                <div
                  key={`${doc.fileName}-${i}`}
                  className="att-card flex items-center justify-between p-4"
                >
                  <p className="att-mono text-sm">{doc.fileName}</p>
                  <span className="att-mono text-xs text-[var(--att-black)]/50">
                    {formatSize(doc.sizeBytes)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </AttContainer>
    </AttSection>
  );
}
