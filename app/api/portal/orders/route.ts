import { clientRoute, ok } from "@/lib/server/http";
import { listOrdersByClient } from "@/lib/server/services/orders";

export const GET = clientRoute(async (_req, _p, auth) => ok(listOrdersByClient(auth.client.id)));
