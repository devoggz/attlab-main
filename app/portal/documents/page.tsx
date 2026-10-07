"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { usePortal } from "@/components/portal/PortalContext";
import { getPortalDocuments } from "@/lib/api/portal";
import type { PortalDocument } from "@/types/portal";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PortalDocumentsPage() {
  const { token } = usePortal();
  const [documents, setDocuments] = useState<PortalDocument[] | null>(null);

  useEffect(() => {
    getPortalDocuments(token).then(setDocuments);
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <p className="att-eyebrow mb-2">DOCUMENTS</p>
        <h1 className="att-heading mb-8">Your documents.</h1>

        {!documents ? (
          <p className="att-body text-[var(--att-black)]/60">Loading…</p>
        ) : documents.length === 0 ? (
          <AttEmptyState
            title="No documents yet"
            description="Briefs you upload with a quote request will appear here."
          />
        ) : (
          <div className="space-y-2">
            {documents.map((doc, i) => (
              <div
                key={`${doc.quoteRequestId}-${i}`}
                className="att-card flex items-center justify-between p-4"
              >
                <div>
                  <p className="att-mono text-sm">{doc.fileName}</p>
                  <p className="att-label mt-1">
                    {doc.quoteRequestNumber} · {doc.projectName}
                  </p>
                </div>
                <span className="att-mono text-xs text-[var(--att-black)]/50">
                  {formatSize(doc.sizeBytes)}
                </span>
              </div>
            ))}
          </div>
        )}
      </AttContainer>
    </AttSection>
  );
}
