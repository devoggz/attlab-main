import { cookies } from "next/headers";
import { route, ok, readJson, HttpError } from "@/lib/server/http";
import {
  CV_COOKIE,
  checkCvPassword,
  cvCookieOptions,
  issueCvToken,
} from "@/lib/server/cv-access";

export const dynamic = "force-dynamic";

/** POST { password } → sets the access cookie. */
export const POST = route(async (req) => {
  const body = await readJson<{ password?: string }>(
    req,
    "INVALID_BODY",
    "Password is required.",
  );
  const password = body.password ?? "";
  if (!password) {
    throw new HttpError(400, "INVALID_BODY", "Password is required.");
  }

  if (!checkCvPassword(password)) {
    // Small delay makes guessing slow without blocking real use.
    await new Promise((r) => setTimeout(r, 600));
    throw new HttpError(401, "WRONG_PASSWORD", "That password isn't right.");
  }

  (await cookies()).set(CV_COOKIE, issueCvToken(), cvCookieOptions);
  return ok({ unlocked: true });
});

/** DELETE → clears the access cookie (lock the page again). */
export const DELETE = route(async () => {
  (await cookies()).set(CV_COOKIE, "", { ...cvCookieOptions, maxAge: 0 });
  return ok({ unlocked: false });
});
