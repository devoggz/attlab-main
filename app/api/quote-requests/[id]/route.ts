import { route, ok, HttpError } from "@/lib/server/http";
import { getQuoteRequest } from "@/lib/server/services/quote-requests";

// Public by design (matches the Go API): used by the submission confirmation.
export const GET = route<{ id: string }>(async (_req, { id }) => {
  const qr = getQuoteRequest(id);
  if (!qr) throw new HttpError(404, "QUOTE_REQUEST_NOT_FOUND", "No quote request matches that ID.");
  return ok(qr);
});
