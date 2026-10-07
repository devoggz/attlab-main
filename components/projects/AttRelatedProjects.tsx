import type { Project } from "@/types/project";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { AttSectionHeader } from "@/components/typography/AttSectionHeader";

export function AttRelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <div>
      <AttSectionHeader eyebrow="MORE WORK" title="Related projects." />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <AttProjectCard key={project.id} project={project} index={i + 1} />
        ))}
      </div>
    </div>
  );
}
