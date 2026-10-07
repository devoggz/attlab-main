import { staffRoute, ok } from "@/lib/server/http";
import { deliveryZones } from "@/lib/server/seed";

export const GET = staffRoute(async () => ok(deliveryZones));
