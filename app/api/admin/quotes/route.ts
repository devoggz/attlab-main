import { staffRoute, ok } from "@/lib/server/http";
import { listQuotes } from "@/lib/server/services/quotes";

export const GET = staffRoute(async () => ok(listQuotes()));
