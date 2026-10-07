/**
 * Shared HTTP helpers for route handlers. Response shapes match the
 * former Go API exactly: { success, data, ...extras } / { success:false, error }.
 */
import { requireSession, type AuthContext } from "./auth";
import { HttpError, type FieldError } from "./errors";

export { HttpError };
export type { FieldError };

export const ok = (data: unknown, extra: Record<string, unknown> = {}, status = 200) =>
  Response.json({ success: true, data, ...extra }, { status });

export const fail = (status: number, code: string, message: string, fields?: FieldError[]) =>
  Response.json(
    { success: false, error: { code, message, ...(fields ? { fields } : {}) } },
    { status }
  );

type Ctx<P> = { params: Promise<P> };

/** Wraps a handler so thrown HttpErrors become the standard error envelope. */
export function route<P = Record<string, never>>(
  handler: (req: Request, params: P) => Promise<Response> | Response
) {
  return async (req: Request, ctx: Ctx<P>): Promise<Response> => {
    try {
      return await handler(req, await ctx.params);
    } catch (err) {
      if (err instanceof HttpError) return fail(err.status, err.code, err.message, err.fields);
      console.error("[api] unhandled error", err);
      return fail(500, "INTERNAL_ERROR", "Something went wrong.");
    }
  };
}

/** Same as route(), but requires a CLIENT session and passes the client. */
export function clientRoute<P = Record<string, never>>(
  handler: (req: Request, params: P, auth: Extract<AuthContext, { role: "CLIENT" }>) => Promise<Response> | Response
) {
  return route<P>(async (req, params) => {
    const auth = requireSession(req, "CLIENT");
    return handler(req, params, auth as Extract<AuthContext, { role: "CLIENT" }>);
  });
}

/** Same as route(), but requires a STAFF or ADMIN session. */
export function staffRoute<P = Record<string, never>>(
  handler: (req: Request, params: P, auth: Extract<AuthContext, { role: "STAFF" | "ADMIN" }>) => Promise<Response> | Response
) {
  return route<P>(async (req, params) => {
    const auth = requireSession(req, "STAFF");
    return handler(req, params, auth as Extract<AuthContext, { role: "STAFF" | "ADMIN" }>);
  });
}

export async function readJson<T>(req: Request, code = "INVALID_BODY", message = "Could not read the request body."): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    throw new HttpError(400, code, message);
  }
}
