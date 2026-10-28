/**
 * Private CV access. A shared password is exchanged (server-side) for a
 * signed, httpOnly cookie; the /cv page only renders the CV when that
 * cookie verifies, so the content never ships to a locked visitor.
 *
 * Password: set CV_PASSWORD in your host's env vars to change it. When it
 * is not set, the built-in default (stored only as a SHA-256 hash, never in
 * plain text) applies. Cookies are signed with AUTH_SECRET + the password
 * hash, so changing the password signs everyone out.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const CV_COOKIE = "att_cv_access";
export const CV_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DEFAULT_HASH =
  "0b6f64f947c35c38d573b59674783eb541976dae05bde8c7443fa75b864d96bf";
const DEV_SECRET = "attlab-preview-secret-change-me";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

const expectedHash = () =>
  process.env.CV_PASSWORD ? sha(process.env.CV_PASSWORD) : DEFAULT_HASH;

const sign = (body: string) =>
  createHmac("sha256", (process.env.AUTH_SECRET || DEV_SECRET) + expectedHash())
    .update(`cv.${body}`)
    .digest("base64url");

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkCvPassword(input: string): boolean {
  return safeEqual(sha(input), expectedHash());
}

export function issueCvToken(): string {
  const body = String(Date.now() + CV_TTL_SECONDS * 1000);
  return `${body}.${sign(body)}`;
}

function verifyCvToken(token: string | undefined): boolean {
  if (!token) return false;
  const [body, sig] = token.split(".");
  if (!body || !sig || !safeEqual(sig, sign(body))) return false;
  return Number(body) > Date.now();
}

export async function hasCvAccess(): Promise<boolean> {
  const jar = await cookies();
  return verifyCvToken(jar.get(CV_COOKIE)?.value);
}

export const cvCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: CV_TTL_SECONDS,
};
