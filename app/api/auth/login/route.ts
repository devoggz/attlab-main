import { route, ok, readJson, HttpError } from "@/lib/server/http";
import { login } from "@/lib/server/auth";

export const POST = route(async (req) => {
  const body = await readJson<{ email?: string; password?: string }>(req, "INVALID_BODY", "Email and password are required.");
  if (typeof body.email !== "string" || typeof body.password !== "string" || !body.email.trim() || !body.password) {
    throw new HttpError(400, "INVALID_BODY", "Email and password are required.");
  }

  try {
    return ok(login(body.email, body.password));
  } catch (err) {
    // Slows down password guessing.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    throw err;
  }
});
