/**
 * Staff sign-in. One admin account, set with ADMIN_EMAIL and ADMIN_PASSWORD.
 *
 *  - Tokens are stateless (HMAC-signed, 12-hour expiry). Changing the
 *    password or AUTH_SECRET signs everyone out.
 *  - The client portal is switched off until it can verify that a visitor
 *    owns the email address they type (for example with emailed sign-in links).
 */
import { createHmac } from "node:crypto";
import type { Client } from "@/types/auth";
import type { StaffUser } from "@/types/staff";
import { HttpError } from "./errors";
import { authSecret, safeEqual } from "./secrets";

const TTL_MS = 12 * 60 * 60 * 1000;
const MIN_PASSWORD_LENGTH = 12;

function admin(): { user: StaffUser; password: string } | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < MIN_PASSWORD_LENGTH) return null;
  return { user: { id: "staff-admin-1", name: "ATTLAB Admin", email, role: "ADMIN" }, password };
}

const sign = (body: string, password: string) =>
  createHmac("sha256", authSecret() + password).update(body).digest("base64url");

export type LoginResult = { token: string; role: "ADMIN"; staff: StaffUser };

export function login(email: string, password: string): LoginResult {
  const account = admin();
  if (!account) {
    console.error("[auth] Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters.");
    throw new HttpError(503, "AUTH_UNAVAILABLE", "Sign-in is not available right now.");
  }
  const emailOk = safeEqual(email.trim().toLowerCase(), account.user.email);
  const passwordOk = safeEqual(password, account.password);
  if (!emailOk || !passwordOk) {
    throw new HttpError(401, "INVALID_CREDENTIALS", "Wrong email or password.");
  }
  const body = Buffer.from(JSON.stringify({ exp: Date.now() + TTL_MS })).toString("base64url");
  return { token: `${body}.${sign(body, account.password)}`, role: "ADMIN", staff: account.user };
}

export type AuthContext =
  | { role: "CLIENT"; client: Client }
  | { role: "STAFF" | "ADMIN"; staff: StaffUser };

const unauthorized = () => new HttpError(401, "UNAUTHORIZED", "Sign in to continue.");

export function requireSession(req: Request, kind: "CLIENT" | "STAFF"): AuthContext {
  if (kind === "CLIENT") {
    throw new HttpError(403, "PORTAL_DISABLED", "The client portal is not available yet.");
  }

  const header = req.headers.get("authorization") ?? "";
  const [body, sig] = header.startsWith("Bearer ") ? header.slice(7).split(".") : [];
  const account = admin();
  if (!account || !body || !sig || !safeEqual(sig, sign(body, account.password))) {
    throw unauthorized();
  }
  const { exp } = JSON.parse(Buffer.from(body, "base64url").toString()) as { exp: number };
  if (!(exp > Date.now())) throw unauthorized();
  return { role: account.user.role, staff: account.user };
}
