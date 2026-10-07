"use client";

import { useCallback, useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttStatus } from "@/components/status/AttStatus";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { AttSpec } from "@/components/typography/AttSpec";
import { AttButton } from "@/components/buttons/AttButton";
import { usePortal } from "@/components/portal/PortalContext";
import { getPortalQuotes } from "@/lib/api/portal";
import { approveQuote, rejectQuote } from "@/lib/api/orders";
import type { Quote } from "@/types/quote";

// A quote can be approved/rejected once it's been priced — the backend
// walks it through SENT/VIEWED as part of the same action (§23), so
// any of these three states is a valid starting point.
const ACTIONABLE_STATUSES = new Set(["QUOTED", "SENT", "VIEWED"]);

export default function PortalQuotesPage() {
  const { token } = usePortal();
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [actingOn, setActingOn] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();

  const refresh = useCallback(() => {
    getPortalQuotes(token).then(setQuotes);
  }, [token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleApprove(quoteId: string) {
    setActingOn(quoteId);
    setError(undefined);
    try {
      await approveQuote(quoteId, token);
      refresh();
    } catch {
      setError("Could not approve this quote. Please try again.");
    } finally {
      setActingOn(null);
    }
  }

  async function handleReject(quoteId: string) {
    setActingOn(quoteId);
    setError(undefined);
    try {
      await rejectQuote(quoteId, token);
      refresh();
    } catch {
      setError("Could not decline this quote. Please try again.");
    } finally {
      setActingOn(null);
    }
  }

  return (
    <AttSection>
      <AttContainer>
        <p className="att-eyebrow mb-2">QUOTES</p>
        <h1 className="att-heading mb-8">Your quotes.</h1>

        {error && <p className="att-mono mb-4 text-xs text-red-700">{error}</p>}

        {!quotes ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : quotes.length === 0 ? (
          <AttEmptyState
            title="No quotes yet"
            description="Submit a brief and your quote will appear here once it's priced."
          />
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
                {quote.status !== "DRAFT" && quote.status !== "SUBMITTED" && (
                  <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1 border-t border-[var(--att-line)] pt-4">
                    <AttSpec label="SUBTOTAL" value={`KES ${quote.subtotal.toLocaleString()}`} />
                    <AttSpec label="TAX" value={`KES ${quote.taxAmount.toLocaleString()}`} />
                    <AttSpec label="TOTAL" value={`KES ${quote.total.toLocaleString()}`} />
                  </div>
                )}
                {ACTIONABLE_STATUSES.has(quote.status) && (
                  <div className="mt-4 flex gap-3 border-t border-[var(--att-line)] pt-4">
                    <AttButton
                      onClick={() => handleApprove(quote.id)}
                      disabled={actingOn === quote.id}
                    >
                      {actingOn === quote.id ? "Working…" : "Approve"}
                    </AttButton>
                    <AttButton
                      variant="secondary"
                      onClick={() => handleReject(quote.id)}
                      disabled={actingOn === quote.id}
                    >
                      Decline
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
