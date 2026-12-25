/**
 * Private CV access. A shared password is exchanged (server-side) for a
 * signed, httpOnly cookie; the /cv page only renders the CV when that
 * cookie verifies, so the content never ships to a locked visitor.
 *
 * Password: CV_PASSWORD in your host's env vars. There is no default: the CV
 * stays locked until it is set. Cookies are signed with AUTH_SECRET + the
 * password, so changing either signs everyone out.
 */
import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { authSecret, safeEqual, sha256 } from "./secrets";

export const CV_COOKIE = "att_cv_access";
export const CV_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const password = () => process.env.CV_PASSWORD || null;

const sign = (body: string) =>
  createHmac("sha256", authSecret() + sha256(password() ?? ""))
    .update(`cv.${body}`)
    .digest("base64url");

export function checkCvPassword(input: string): boolean {
  const expected = password();
  return expected !== null && safeEqual(input, expected);
}

export function issueCvToken(): string {
  const body = String(Date.now() + CV_TTL_SECONDS * 1000);
  return `${body}.${sign(body)}`;
}

function verifyCvToken(token: string | undefined): boolean {
  if (!token || !password()) return false;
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
