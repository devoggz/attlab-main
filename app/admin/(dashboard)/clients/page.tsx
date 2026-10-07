"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttEmptyState } from "@/components/status/AttEmptyState";
import { useAdmin } from "@/components/admin/AdminContext";
import { getAdminClients } from "@/lib/api/admin";
import type { Client } from "@/types/auth";

export default function AdminClientsPage() {
  const { token } = useAdmin();
  const [clients, setClients] = useState<Client[] | null>(null);

  useEffect(() => {
    getAdminClients(token).then(setClients);
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <AttPageHeader eyebrow="CLIENTS" title="Organisations." />
        <div className="mt-8">
          {!clients ? (
            <p className="att-body text-[var(--att-black)]/60">Loading…</p>
          ) : clients.length === 0 ? (
            <AttEmptyState title="No clients yet" />
          ) : (
            <div className="space-y-2">
              {clients.map((client) => (
                <div key={client.id} className="att-card flex items-center justify-between p-4">
                  <div>
                    <p className="att-heading text-lg">{client.organization}</p>
                    <p className="att-label mt-1">{client.contactName}</p>
                  </div>
                  <p className="att-mono text-sm text-[var(--att-black)]/60">{client.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </AttContainer>
    </AttSection>
  );
}
