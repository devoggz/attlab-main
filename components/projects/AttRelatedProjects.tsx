import type { Project } from "@/types/project";
import { AttProjectCard } from "@/components/projects/AttProjectCard";

export function AttRelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <div>
      <div className="att-split mb-[var(--att-sp-lg)]">
        <div>
          <p data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
            More work
          </p>
          <h2 data-fx="title" className="att-mega">
            Related
            <br />
            <span className="att-mega-accent">projects</span>
          </h2>
        </div>
      </div>

      <div
        data-fx="stagger"
        className="grid grid-cols-2 items-start gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-[1.75%]"
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            className={i === 2 ? "col-span-2 lg:col-span-1" : ""}
          >
            <AttProjectCard project={project} variant="tile" shape="wide" />
          </div>
        ))}
      </div>
    </div>
  );
}
