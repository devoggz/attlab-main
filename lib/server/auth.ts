/**
 * Mock auth, ported from the former Go backend. Same behaviour: email-only
 * login, no password. Differences from the Go version:
 *
 *  - Tokens are STATELESS (HMAC-signed, 7-day expiry) instead of an
 *    in-process session map, because serverless instances don't share memory.
 *  - Logout cannot revoke a token (the client simply discards it).
 *
 * This is a placeholder for a real provider (Auth.js / Clerk / Supabase).
 * Do NOT put real data behind it.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import type { Client } from "@/types/auth";
import type { StaffUser } from "@/types/staff";
import { HttpError } from "./errors";
import { db } from "./store";
import { staff as staffUsers } from "./seed";

const TTL_MS = 7 * 24 * 60 * 60 * 1000;
const DEV_SECRET = "attlab-preview-secret-change-me";

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === "production") {
    console.warn("[auth] AUTH_SECRET is not set — using an insecure default. Set it in your host's env vars.");
  }
  return s || DEV_SECRET;
}

type Payload = { role: "CLIENT" | "STAFF" | "ADMIN"; clientId?: string; staffId?: string; exp: number };

const b64 = (s: string) => Buffer.from(s).toString("base64url");
const sign = (body: string) => createHmac("sha256", secret()).update(body).digest("base64url");

function issue(p: Omit<Payload, "exp">): string {
  const body = b64(JSON.stringify({ ...p, exp: Date.now() + TTL_MS } satisfies Payload));
  return `${body}.${sign(body)}`;
}

function verify(token: string): Payload | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = sign(body);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as Payload;
    return payload.exp > Date.now() ? payload : null;
  } catch {
    return null;
  }
}

export type LoginResult =
  | { token: string; role: "CLIENT"; client: Client }
  | { token: string; role: "STAFF" | "ADMIN"; staff: StaffUser };

export function login(email: string): LoginResult {
  const needle = email.trim().toLowerCase();

  const staff = staffUsers.find((s) => s.email.toLowerCase() === needle);
  if (staff) return { token: issue({ role: staff.role, staffId: staff.id }), role: staff.role, staff };

  const client = db.clients.find((c) => c.email.toLowerCase() === needle);
  if (!client) {
    throw new HttpError(404, "CLIENT_NOT_FOUND", "No account found for that email. Submit a quote request first.");
  }
  return { token: issue({ role: "CLIENT", clientId: client.id }), role: "CLIENT", client };
}

export type AuthContext =
  | { role: "CLIENT"; client: Client }
  | { role: "STAFF" | "ADMIN"; staff: StaffUser };

const unauthorized = () => new HttpError(401, "UNAUTHORIZED", "Sign in to continue.");
const forbidden = () => new HttpError(403, "FORBIDDEN", "You don't have access to this.");

/** "CLIENT" requires a client session; "STAFF" accepts STAFF or ADMIN. */
export function requireSession(req: Request, kind: "CLIENT" | "STAFF"): AuthContext {
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const payload = token ? verify(token) : null;
  if (!payload) throw unauthorized();

  if (kind === "CLIENT") {
    if (payload.role !== "CLIENT") throw forbidden();
    const client = db.clients.find((c) => c.id === payload.clientId);
    if (!client) throw unauthorized();
    return { role: "CLIENT", client };
  }

  if (payload.role !== "STAFF" && payload.role !== "ADMIN") throw forbidden();
  const staff = staffUsers.find((s) => s.id === payload.staffId);
  if (!staff) throw unauthorized();
  return { role: staff.role, staff };
}
