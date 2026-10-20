import type { Metadata } from "next";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { AttHeader } from "@/components/layout/AttHeader";
import { AttFooter } from "@/components/layout/AttFooter";
import { AttImageGuard } from "@/components/projects/AttImageGuard";

// NOTE: Sofia Pro is loaded via @font-face in globals.css (files under
// /public/fonts), not next/font, so the app builds offline.

// Runs before first paint so a saved light/dark choice never flashes.
// Dark is the default (<html data-theme="dark"> above); a saved "light"
// choice from the toggle replaces it here, before first paint.
const themeScript = `try{var t=localStorage.getItem("att-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Attlab Co. — Branding, Print, Digital & Film Studio in Nairobi",
    template: "%s — Attlab Co.",
  },
  description:
    "Attlab Co. is an independent creative and production studio in Nairobi working across advertising, branding, print, digital and film. Make it seen. Make it real.",
  applicationName: SITE_NAME,
  openGraph: {
    title: "Attlab Co. — Ads. Brands. Print. Digital. Film.",
    description:
      "An independent creative and production studio working across advertising, print, digital and film.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_KE",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  // No site-wide canonical here: each page sets its own (see lib/site.ts).
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "Independent creative and production studio working across advertising, branding, print, digital and film.",
      areaServed: "KE",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-KE",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-KE"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          href="/fonts/SFPro-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SFPro-SemiBold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <a href="#main-content" className="att-skip-link">
          Skip to content
        </a>
        <AttImageGuard />
        <AttHeader />
        <main id="main-content">{children}</main>
        <AttFooter />
      </body>
    </html>
  );
}
