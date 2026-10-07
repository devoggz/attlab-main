import { staffRoute, ok, readJson, HttpError } from "@/lib/server/http";
import { advanceOrder } from "@/lib/server/services/orders";
import type { OrderStatus } from "@/types/order";

export const POST = staffRoute<{ id: string }>(async (req, { id }) => {
  const body = await readJson<{ status?: OrderStatus }>(req, "INVALID_BODY", "A target status is required.");
  if (!body.status) throw new HttpError(400, "INVALID_BODY", "A target status is required.");
  return ok(advanceOrder(id, body.status));
});
