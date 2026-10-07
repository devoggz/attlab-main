import { clientRoute, ok } from "@/lib/server/http";
import { dashboard } from "@/lib/server/services/portal";

export const GET = clientRoute(async (_req, _p, auth) => ok(dashboard(auth.client)));
