import { staffRoute, ok } from "@/lib/server/http";
import { sendQuote } from "@/lib/server/services/quotes";

export const POST = staffRoute<{ id: string }>(async (_req, { id }) => ok(sendQuote(id)));
