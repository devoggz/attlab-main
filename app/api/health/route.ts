import { route, ok } from "@/lib/server/http";

export const GET = route(async () => ok({ status: "ok" }));
