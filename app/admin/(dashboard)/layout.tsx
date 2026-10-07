"use client";

import { AdminProvider } from "@/components/admin/AdminContext";
import { AttAdminNav } from "@/components/admin/AttAdminNav";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProvider>
      <AttAdminNav />
      {children}
    </AdminProvider>
  );
}
