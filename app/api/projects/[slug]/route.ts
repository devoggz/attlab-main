import { route, ok, HttpError } from "@/lib/server/http";
import { getProjectBySlug } from "@/lib/server/services/projects";

export const GET = route<{ slug: string }>(async (_req, { slug }) => {
  const result = getProjectBySlug(slug);
  if (!result) throw new HttpError(404, "PROJECT_NOT_FOUND", "No project matches that slug.");
  return ok(result.data, { related: result.related });
});
