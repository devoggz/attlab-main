import type { MetadataRoute } from "next";

// Static routes only — /work/[slug] entries would need a live fetch to
// the Go backend at build time, which isn't guaranteed to be running
// in every environment (see docs/DEVELOPMENT.md). Revisit once the
// backend is reliably available during builds/ISR.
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

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
