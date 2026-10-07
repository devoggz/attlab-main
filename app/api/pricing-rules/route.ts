import { staffRoute, ok } from "@/lib/server/http";
import { pricingRules } from "@/lib/server/seed";

export const GET = staffRoute(async () => ok(pricingRules));
