import { staffRoute, ok } from "@/lib/server/http";
import { products } from "@/lib/server/seed";

export const GET = staffRoute(async () => ok(products));
