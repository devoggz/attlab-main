import { clientRoute, ok } from "@/lib/server/http";
import { approveQuote } from "@/lib/server/services/orders";

export const POST = clientRoute<{ id: string }>(async (_req, { id }, auth) => ok(approveQuote(id, auth.client.id)));
