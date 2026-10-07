import { staffRoute, ok } from "@/lib/server/http";
import { convertRequest } from "@/lib/server/services/quotes";

export const POST = staffRoute<{ id: string }>(async (_req, { id }) => ok(convertRequest(id), {}, 201));
