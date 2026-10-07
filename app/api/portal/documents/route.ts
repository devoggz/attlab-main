import { clientRoute, ok } from "@/lib/server/http";
import { documents } from "@/lib/server/services/portal";

export const GET = clientRoute(async (_req, _p, auth) => ok(documents(auth.client)));
