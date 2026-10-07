import { staffRoute, ok } from "@/lib/server/http";
import { listQuoteRequests } from "@/lib/server/services/quote-requests";

export const GET = staffRoute(async () => ok(listQuoteRequests()));
