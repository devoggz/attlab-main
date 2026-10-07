"use client";

import type { AuthSession } from "@/types/auth";

// Mock-auth session storage (§28 — MockAuthProvider). Deliberately
// simple browser storage since the whole provider is a placeholder for
// a real one (Auth.js/Clerk/Supabase/custom sessions). Swap this file
// out alongside the backend provider when that happens.
const STORAGE_KEY = "attlab_portal_session";

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  window.localStorage.removeItem(STORAGE_KEY);
}
