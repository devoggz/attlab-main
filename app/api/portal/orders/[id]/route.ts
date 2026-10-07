import { clientRoute, ok, HttpError } from "@/lib/server/http";
import { getOrder } from "@/lib/server/services/orders";

export const GET = clientRoute<{ id: string }>(async (_req, { id }, auth) => {
  const order = getOrder(id);
  // Same 404 for "missing" and "not yours" so IDs can't be probed.
  if (!order || order.clientId !== auth.client.id) {
    throw new HttpError(404, "ORDER_NOT_FOUND", "No order matches that ID.");
  }
  return ok(order);
});
