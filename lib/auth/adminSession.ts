"use client";

import type { StaffSession } from "@/types/staff";

// Separate storage key from the client portal session (lib/auth/session.ts)
// so someone can be signed into both without one overwriting the other.
const STORAGE_KEY = "attlab_admin_session";

export function getAdminSession(): StaffSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StaffSession;
  } catch {
    return null;
  }
}

export function setAdminSession(session: StaffSession) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearAdminSession() {
  window.localStorage.removeItem(STORAGE_KEY);
}
