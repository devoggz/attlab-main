import type { MetadataRoute } from "next";
import { projects } from "@/lib/server/projects-data";
import { shopProducts } from "@/lib/content/shop-products";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const routes = [
    "",
    "/print-lab",
    "/visual-lab",
    "/impact",
    "/work",
    "/services",
    "/shop",
    "/about",
    "/services/digital-operations",
    "/contact",
    "/request-a-quote",
  ];

  const work = projects.map((p) => ({
    url: `${base}/work/${p.slug}`,
  }));

  const shop = shopProducts.map((p) => ({
    url: `${base}/shop/${p.slug}`,
  }));

  const pages = routes.map((route) => ({
    url: `${base}${route}`,
  }));

  return [...pages, ...work, ...shop];
}
