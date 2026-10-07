import { staffRoute, ok, HttpError } from "@/lib/server/http";
import { getOrder, orderActivity } from "@/lib/server/services/orders";

export const GET = staffRoute<{ id: string }>(async (_req, { id }) => {
  const order = getOrder(id);
  if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "No order matches that ID.");
  return ok(order, { activity: orderActivity(id) });
});
