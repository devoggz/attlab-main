"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, clearSession } from "@/lib/auth/session";
import { logout as apiLogout } from "@/lib/api/auth";
import type { AuthSession } from "@/types/auth";

type PortalContextValue = {
  client: AuthSession["client"];
  token: string;
  logout: () => void;
};

const PortalContext = createContext<PortalContextValue | null>(null);

/**
 * Wraps /portal/* — reads the mock-auth session from localStorage,
 * redirects to /login if there isn't one, and exposes {client, token,
 * logout} to every portal page via usePortal().
 */
export function PortalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  // Lazy initializer runs once on mount (client-only, since
  // localStorage isn't available during SSR) — this reads the session
  // synchronously rather than via setState-in-effect.
  const [session] = useState<AuthSession | null>(() => getSession());

  useEffect(() => {
    if (!session) {
      router.replace("/login");
    }
  }, [session, router]);

  const value = useMemo<PortalContextValue | null>(() => {
    if (!session) return null;
    return {
      client: session.client,
      token: session.token,
      logout: () => {
        apiLogout(session.token).catch(() => {});
        clearSession();
        router.replace("/login");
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

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within PortalProvider");
  }
  return ctx;
}
