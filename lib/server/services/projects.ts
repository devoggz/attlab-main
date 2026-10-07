import type { Project } from "@/types/project";
import { projects } from "../projects-data";

export function listProjects(category?: string): { data: Project[]; categories: string[] } {
  const data = category ? projects.filter((p) => p.category === category) : projects;
  return { data, categories: [...new Set(projects.map((p) => p.category))] };
}

export function getProjectBySlug(slug: string): { data: Project; related: Project[] } | null {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;

  // Same-category first, then fill from the rest, capped at 3 (as in the Go service).
  const others = projects.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 3);

  return { data: project, related };
}
