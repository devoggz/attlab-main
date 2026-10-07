import { staffRoute, ok } from "@/lib/server/http";
import { db } from "@/lib/server/store";

export const GET = staffRoute(async () => ok(db.clients));
