import type { MetadataRoute } from "next";
import { projects } from "@/lib/server/projects-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://attlab.studio";
  const routes = [
    "",
    "/print-lab",
    "/visual-lab",
    "/impact",
    "/work",
    "/about",
    "/contact",
    "/request-a-quote",
  ];

  const work = projects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const pages = routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  return [...pages, ...work];
}
