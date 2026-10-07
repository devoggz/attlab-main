import { clientRoute, ok } from "@/lib/server/http";
import { quotesForClient } from "@/lib/server/services/portal";

export const GET = clientRoute(async (_req, _p, auth) => ok(quotesForClient(auth.client)));
