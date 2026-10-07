"use client";

import { PortalProvider } from "@/components/portal/PortalContext";
import { AttPortalNav } from "@/components/portal/AttPortalNav";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalProvider>
      <AttPortalNav />
      {children}
    </PortalProvider>
  );
}
