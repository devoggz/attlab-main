export type Spec = { label: string; value: string };
export type Plate = { caption: string; spec: string };

export type ProjectCategory = "Print" | "Photography" | "Film" | "Impact" | "Campaign";

export type Project = {
  id: string;
  slug: string;
  projectNumber: string;
  client: string;
  year: number;
  category: ProjectCategory;
  title: string;
  brief: string;
  approach: string;
  production: string[];
  specifications: Spec[];
  gallery: Plate[];
  featured: boolean;
};
