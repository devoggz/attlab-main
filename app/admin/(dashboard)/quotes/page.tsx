"use client";

import { useCallback, useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttSectionHeader } from "@/components/typography/AttSectionHeader";
import { AttStatus } from "@/components/status/AttStatus";
import { AttButton } from "@/components/buttons/AttButton";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { useAdmin } from "@/components/admin/AdminContext";
import {
  getAdminQuoteRequests,
  getAdminQuotes,
  getProducts,
  getDeliveryZones,
  convertRequest,
  priceQuote,
  sendQuote,
} from "@/lib/api/admin";
import type { QuoteRequest } from "@/types/quote-request";
import type { Quote } from "@/types/quote";
import type { Product, DeliveryZone } from "@/types/admin";

export default function AdminQuotesPage() {
  const { token } = useAdmin();
  const [requests, setRequests] = useState<QuoteRequest[] | null>(null);
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();

  const refresh = useCallback(() => {
    getAdminQuoteRequests(token).then(setRequests);
    getAdminQuotes(token).then(setQuotes);
  }, [token]);

  useEffect(() => {
    refresh();
    getProducts(token).then(setProducts);
    getDeliveryZones(token).then(setZones);
  }, [token, refresh]);

  async function handleConvert(requestId: string) {
    setBusy(requestId);
    setError(undefined);
    try {
      await convertRequest(requestId, token);
      refresh();
    } catch {
      setError("Could not convert this request.");
    } finally {
      setBusy(null);
    }
  }

  async function handleSend(quoteId: string) {
    setBusy(quoteId);
    setError(undefined);
    try {
      await sendQuote(quoteId, token);
      refresh();
    } catch {
      setError("Could not send this quote.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <AttSection>
      <AttContainer>
        {error && <p className="att-mono mb-4 text-xs text-red-700">{error}</p>}

        <AttSectionHeader eyebrow="QUOTE REQUESTS" title="Incoming briefs." />
        {!requests ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : requests.length === 0 ? (
          <AttEmptyState title="No requests yet" />
        ) : (
          <div className="mb-12 space-y-2">
            {requests.map((req) => (
              <div key={req.id} className="att-card flex items-center justify-between p-4">
                <div>
                  <p className="att-mono text-sm text-[var(--att-black)]/60">
                    {req.requestNumber}
                  </p>
                  <p className="att-body">
                    {req.organization} — {req.projectName}
                  </p>
                </div>
                <AttButton onClick={() => handleConvert(req.id)} disabled={busy === req.id}>
                  {busy === req.id ? "Working…" : "Convert to quote"}
                </AttButton>
              </div>
            ))}
          </div>
        )}

        <AttSectionHeader eyebrow="QUOTES" title="Build, price and send." />
        {!quotes ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : quotes.length === 0 ? (
          <AttEmptyState title="No quotes yet" description="Convert a request above to get started." />
        ) : (
          <div className="space-y-3">
            {quotes.map((quote) => (
              <div key={quote.id} className="att-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="att-mono text-sm text-[var(--att-black)]/60">
                      {quote.quoteNumber || "Not yet numbered"}
                    </p>
                    <p className="att-heading text-lg">{quote.projectName}</p>
                  </div>
                  <AttStatus status={quote.status} />
                </div>

                {quote.status === "DRAFT" && (
                  <QuoteBuilder
                    quoteId={quote.id}
                    products={products}
                    zones={zones}
                    token={token}
                    onPriced={refresh}
                  />
                )}

                {quote.status === "QUOTED" && (
                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--att-line)] pt-4">
                    <p className="att-mono text-sm">
                      TOTAL: KES {quote.total.toLocaleString()}
                    </p>
                    <AttButton onClick={() => handleSend(quote.id)} disabled={busy === quote.id}>
                      {busy === quote.id ? "Working…" : "Send to client"}
                    </AttButton>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </AttContainer>
    </AttSection>
  );
}

function QuoteBuilder({
  quoteId,
  products,
  zones,
  token,
  onPriced,
}: {
  quoteId: string;
  products: Product[];
  zones: DeliveryZone[];
  token: string;
  onPriced: () => void;
}) {
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [zoneId, setZoneId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  async function handlePrice() {
    if (!productId) return;
    setSubmitting(true);
    setError(undefined);
    try {
      await priceQuote(
        quoteId,
        { lines: [{ productId, quantity }], deliveryZoneId: zoneId || undefined },
        token
      );
      onPriced();
    } catch {
      setError("Could not price this quote.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-[var(--att-line)] pt-4">
      <div>
        <label className="att-label mb-1 block">Product</label>
        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="att-mono border border-[var(--att-line)] px-2 py-1.5 text-sm"
        >
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="att-label mb-1 block">Quantity</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="att-mono w-20 border border-[var(--att-line)] px-2 py-1.5 text-sm"
        />
      </div>
      <div>
        <label className="att-label mb-1 block">Delivery</label>
        <select
          value={zoneId}
          onChange={(e) => setZoneId(e.target.value)}
          className="att-mono border border-[var(--att-line)] px-2 py-1.5 text-sm"
        >
          <option value="">None</option>
          {zones.map((z) => (
            <option key={z.id} value={z.id}>
              {z.name}
            </option>
          ))}
        </select>
      </div>
      <AttButton onClick={handlePrice} disabled={submitting || !productId}>
        {submitting ? "Pricing…" : "Price quote"}
      </AttButton>
      {error && <p className="att-mono text-xs text-red-700">{error}</p>}
    </div>
  );
}
