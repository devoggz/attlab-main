"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getAdminSession, clearAdminSession } from "@/lib/auth/adminSession";
import { logout as apiLogout } from "@/lib/api/auth";
import type { StaffSession } from "@/types/staff";

type AdminContextValue = {
  staff: StaffSession["staff"];
  token: string;
  logout: () => void;
};

const AdminContext = createContext<AdminContextValue | null>(null);

/** Wraps the protected /admin/* routes — same pattern as PortalContext. */
export function AdminProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session] = useState<StaffSession | null>(() => getAdminSession());

  useEffect(() => {
    if (!session) {
      router.replace("/admin/login");
    }
  }, [session, router]);

  const value = useMemo<AdminContextValue | null>(() => {
    if (!session) return null;
    return {
      staff: session.staff,
      token: session.token,
      logout: () => {
        apiLogout(session.token).catch(() => {});
        clearAdminSession();
        router.replace("/admin/login");
      },
    };
  }, [session, router]);

  if (!value) {
    return (
      <div className="att-container flex h-[50vh] items-center">
        <p className="att-eyebrow">LOADING…</p>
      </div>
    );
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return ctx;
}
