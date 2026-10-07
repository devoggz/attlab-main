import { route, ok, readJson, HttpError } from "@/lib/server/http";
import { login } from "@/lib/server/auth";

export const POST = route(async (req) => {
  const body = await readJson<{ email?: string }>(req, "INVALID_BODY", "Email is required.");
  if (!body.email?.trim()) throw new HttpError(400, "INVALID_BODY", "Email is required.");

  const result = login(body.email);
  return ok(result);
});
