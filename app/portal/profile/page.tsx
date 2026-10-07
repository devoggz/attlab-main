"use client";

import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttSpec } from "@/components/typography/AttSpec";
import { usePortal } from "@/components/portal/PortalContext";

// Read-only for now — there's no PATCH /api/clients/:id yet. Profile
// editing is a reasonable Milestone 09 (Admin) or later addition.
export default function PortalProfilePage() {
  const { client } = usePortal();

  return (
    <AttSection>
      <AttContainer className="max-w-md">
        <p className="att-eyebrow mb-2">PROFILE</p>
        <h1 className="att-heading mb-8">Your details.</h1>

        <div className="att-card space-y-4 p-6">
          <AttSpec label="ORGANISATION" value={client.organization} />
          <AttSpec label="CONTACT" value={client.contactName} />
          <AttSpec label="EMAIL" value={client.email} />
          {client.phone && <AttSpec label="PHONE" value={client.phone} />}
        </div>
        <p className="att-body mt-4 text-sm text-[var(--att-black)]/50">
          To update these details, get in touch with your ATTLAB contact.
        </p>
      </AttContainer>
    </AttSection>
  );
}
