/** Reads secrets from the environment. There are no built-in fallbacks in production. */
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { HttpError } from "./errors";

// Random per process, so local development works without any setup.
const devSecret = randomBytes(32).toString("hex");

export function authSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV !== "production") return secret || devSecret;
  console.error("[auth] AUTH_SECRET is missing or shorter than 32 characters.");
  throw new HttpError(503, "AUTH_UNAVAILABLE", "Sign-in is not available right now.");
}

export const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

/** Constant-time comparison. */
export function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(Buffer.from(sha256(a)), Buffer.from(sha256(b)));
}
