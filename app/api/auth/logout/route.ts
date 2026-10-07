import { route } from "@/lib/server/http";

// Tokens are stateless, so there is nothing to revoke server-side; the
// client discards its token. Kept so the existing client code keeps working.
export const POST = route(async () => Response.json({ success: true }));
