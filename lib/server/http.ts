/**
 * Shared HTTP helpers for route handlers. Response shapes match the
 * former Go API exactly: { success, data, ...extras } / { success:false, error }.
 */
import { requireSession, type AuthContext } from "./auth";
import { HttpError, type FieldError } from "./errors";
import { withStore } from "./store";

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

/**
 * Runs a handler with the stored data loaded. Anything but GET saves changes.
 * The body is read first, so a slow upload never holds the database lock.
 */
async function runWithStore(req: Request, work: (req: Request) => Promise<Response> | Response) {
  const write = req.method !== "GET";
  const buffered = write
    ? new Request(req.url, { method: req.method, headers: req.headers, body: await req.arrayBuffer() })
    : req;
  return withStore(write, () => work(buffered));
}

/** Same as route(), for public handlers that read or write stored data. */
export function dataRoute<P = Record<string, never>>(
  handler: (req: Request, params: P) => Promise<Response> | Response
) {
  return route<P>((req, params) => runWithStore(req, (r) => handler(r, params)));
}

/** Same as dataRoute(), but requires a CLIENT session and passes the client. */
export function clientRoute<P = Record<string, never>>(
  handler: (req: Request, params: P, auth: Extract<AuthContext, { role: "CLIENT" }>) => Promise<Response> | Response
) {
  return route<P>(async (req, params) => {
    const auth = requireSession(req, "CLIENT") as Extract<AuthContext, { role: "CLIENT" }>;
    return runWithStore(req, (r) => handler(r, params, auth));
  });
}

/** Same as dataRoute(), but requires a STAFF or ADMIN session. */
export function staffRoute<P = Record<string, never>>(
  handler: (req: Request, params: P, auth: Extract<AuthContext, { role: "STAFF" | "ADMIN" }>) => Promise<Response> | Response
) {
  return route<P>(async (req, params) => {
    const auth = requireSession(req, "STAFF") as Extract<AuthContext, { role: "STAFF" | "ADMIN" }>;
    return runWithStore(req, (r) => handler(r, params, auth));
  });
}

export async function readJson<T>(req: Request, code = "INVALID_BODY", message = "Could not read the request body."): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    throw new HttpError(400, code, message);
  }
}
