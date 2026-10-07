"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttProjectCard } from "@/components/projects/AttProjectCard";
import { getProjects } from "@/lib/api/projects";
import type { Project } from "@/types/project";

// Reuses the public Work archive API (§20) — no separate admin
// endpoint needed since project data isn't client-scoped. Editing is a
// reasonable follow-up once there's a CMS; view-only for now.
export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    getProjects().then((res) => setProjects(res.data));
  }, []);

  return (
    <AttSection>
      <AttContainer>
        <AttPageHeader
          eyebrow="PROJECTS"
          title="Work archive."
          description="View-only for now — editing arrives once there's a CMS."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <AttProjectCard key={project.id} project={project} />
          ))}
        </div>
      </AttContainer>
    </AttSection>
  );
}
