import { staffRoute, ok, HttpError } from "@/lib/server/http";
import { getQuoteRequest } from "@/lib/server/services/quote-requests";

// Staff only: a request holds the sender's contact details.
export const GET = staffRoute<{ id: string }>(async (_req, { id }) => {
  const qr = getQuoteRequest(id);
  if (!qr) throw new HttpError(404, "QUOTE_REQUEST_NOT_FOUND", "No quote request matches that ID.");
  return ok(qr);
});
