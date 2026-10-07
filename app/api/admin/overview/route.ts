import { staffRoute, ok } from "@/lib/server/http";
import { overview } from "@/lib/server/services/admin";

export const GET = staffRoute(async () => ok(overview()));
