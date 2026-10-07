import { apiRequest, ApiError } from "@/lib/api/client";
import type { Project } from "@/types/project";

type ListProjectsResponse = {
  success: true;
  data: Project[];
  categories: string[];
};

type GetProjectResponse = {
  success: true;
  data: Project;
  related: Project[];
};

/*
 * This module is used by both server components (home, /work) and client
 * components (admin). On the server there is no browser origin to fetch a
 * relative "/api/..." URL against, so server-side calls read the data layer
 * directly; the browser goes through the route handlers. Both return the
 * same shapes.
 */
const isServer = typeof window === "undefined";

/** GET /api/projects — optionally filtered by category. */
export async function getProjects(category?: string): Promise<ListProjectsResponse> {
  if (isServer) {
    const { listProjects } = await import("@/lib/server/services/projects");
    return { success: true, ...listProjects(category) };
  }
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  return apiRequest<ListProjectsResponse>(`/api/projects${query}`);
}

/** GET /api/projects/:slug — returns null if not found (404). */
export async function getProject(slug: string): Promise<GetProjectResponse | null> {
  if (isServer) {
    const { getProjectBySlug } = await import("@/lib/server/services/projects");
    const result = getProjectBySlug(slug);
    return result ? { success: true, ...result } : null;
  }
  try {
    return await apiRequest<GetProjectResponse>(`/api/projects/${slug}`);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}
