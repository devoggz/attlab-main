// Homepage "What we make" accordion content.
// Extends the existing `capabilities` list (lib/content/services.ts) with
// the sub-services shown as tags. Edit tags here — no component changes needed.

import { capabilities, type Capability } from "@/lib/content/services";
import type { ArtTone } from "@/components/visuals/AttArtwork";

export type Expertise = Capability & {
  tags: string[];
  tone: ArtTone;
};

const extras: Record<string, { tags: string[]; tone: ArtTone }> = {
  advertising: {
    tone: "signal",
    tags: [
      "Campaign concepts",
      "Creative direction",
      "Campaign collateral",
      "Social campaigns",
      "Event materials",
      "Visual storytelling",
    ],
  },
  print: {
    tone: "ink",
    tags: [
      "Annual & impact reports",
      "Company profiles",
      "Corporate stationery",
      "Packaging & labels",
      "Signage & wayfinding",
      "Publications",
    ],
  },
  digital: {
    tone: "blue",
    tags: [
      "Campaign content",
      "Social content",
      "Product photography",
      "Executive portraits",
      "Team photography",
      "Short-form video",
    ],
  },
  "digital-operations": {
    tone: "ink",
    tags: [
      "AI & Workflow Automation",
      "CRM & Client Operations",
      "Systems Integration",
      "Internal Tools & Dashboards",
      "Ongoing Systems Support",
    ],
  },
  film: {
    tone: "purple",
    tags: [
      "Corporate films",
      "Documentary",
      "Beneficiary stories",
      "Interviews",
      "Field documentation",
      "Event coverage",
    ],
  },
};

export const expertise: Expertise[] = capabilities.map((c) => ({
  ...c,
  tags: extras[c.id]?.tags ?? [],
  tone: extras[c.id]?.tone ?? "ink",
}));
