import type { Metadata } from "next";

/** The one place the public domain lives. */
export const SITE_URL = "https://attlab.co";
export const SITE_NAME = "Attlab Co.";

/** Absolute URL for a site path ("/work" → "https://attlab.co/work"). */
export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Per-page metadata with a self-referencing canonical, Open Graph and
 * Twitter card. Pass the page's own path.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  images,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  images?: { url: string; alt?: string }[];
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      locale: "en_KE",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images?.map((i) => i.url),
    },
  };
}
