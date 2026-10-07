import { ApiError } from "@/lib/api/client";
import { API_BASE_URL } from "@/lib/api/base";
import type { AuthSession } from "@/types/auth";


/** POST /api/auth/login — mock auth, email only. */
export async function login(email: string): Promise<AuthSession> {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      res.status,
      json?.error?.code ?? "UNKNOWN_ERROR",
      json?.error?.message ?? "Could not sign in."
    );
  }
  return json.data as AuthSession;
}

/** POST /api/auth/logout */
export async function logout(token: string): Promise<void> {
  await fetch(`${API_BASE_URL}/api/auth/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });
}
