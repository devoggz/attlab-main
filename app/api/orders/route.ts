import { staffRoute, ok } from "@/lib/server/http";
import { listOrders } from "@/lib/server/services/orders";

export const GET = staffRoute(async () => ok(listOrders()));
