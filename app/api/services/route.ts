import { route, ok } from "@/lib/server/http";
import { services } from "@/lib/server/seed";

export const GET = route(async () => ok(services));
