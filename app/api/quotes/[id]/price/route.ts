import { staffRoute, ok, readJson } from "@/lib/server/http";
import { priceQuote, type PriceInput } from "@/lib/server/services/quotes";

export const POST = staffRoute<{ id: string }>(async (req, { id }) => {
  const body = await readJson<PriceInput>(req, "INVALID_BODY", "Could not read the pricing request.");
  return ok(priceQuote(id, body));
});
