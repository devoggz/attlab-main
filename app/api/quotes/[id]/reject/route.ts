import { clientRoute, ok } from "@/lib/server/http";
import { rejectQuote } from "@/lib/server/services/orders";

export const POST = clientRoute<{ id: string }>(async (_req, { id }, auth) => ok(rejectQuote(id, auth.client.id)));
