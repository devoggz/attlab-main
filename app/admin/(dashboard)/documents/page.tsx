"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { useAdmin } from "@/components/admin/AdminContext";
import { getAdminQuoteRequests } from "@/lib/api/admin";
import type { QuoteRequest } from "@/types/quote-request";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Aggregated from quote-request uploads across every client — order
// documents (proofs, delivery notes) are viewed per-order instead,
// since that's where staff attach them (§27).
export default function AdminDocumentsPage() {
  const { token } = useAdmin();
  const [requests, setRequests] = useState<QuoteRequest[] | null>(null);

  useEffect(() => {
    getAdminQuoteRequests(token).then(setRequests);
  }, [token]);

  const documents =
    requests?.flatMap((req) =>
      req.documents.map((doc) => ({ ...doc, request: req }))
    ) ?? [];

  return (
    <AttSection>
      <AttContainer>
        <AttPageHeader eyebrow="DOCUMENTS" title="Uploaded briefs." />
        <div className="mt-8">
          {!requests ? (
            <p className="att-body text-[var(--att-black)]/60">Loading…</p>
          ) : documents.length === 0 ? (
            <AttEmptyState title="No documents yet" />
          ) : (
            <div className="space-y-2">
              {documents.map((doc, i) => (
                <div
                  key={`${doc.request.id}-${i}`}
                  className="att-card flex items-center justify-between p-4"
                >
                  <div>
                    <p className="att-mono text-sm">{doc.fileName}</p>
                    <p className="att-label mt-1">
                      {doc.request.requestNumber} · {doc.request.organization}
                    </p>
                  </div>
                  <span className="att-mono text-xs text-[var(--att-black)]/50">
                    {formatSize(doc.sizeBytes)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </AttContainer>
    </AttSection>
  );
}
