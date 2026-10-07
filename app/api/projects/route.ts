import { route, ok } from "@/lib/server/http";
import { listProjects } from "@/lib/server/services/projects";

export const GET = route(async (req) => {
  const category = new URL(req.url).searchParams.get("category") ?? undefined;
  const { data, categories } = listProjects(category);
  return ok(data, { categories });
});
