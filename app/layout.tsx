import type { Metadata } from "next";
import "./globals.css";
import { AttHeader } from "@/components/layout/AttHeader";
import { AttFooter } from "@/components/layout/AttFooter";

// NOTE: Sofia Pro is loaded via @font-face in globals.css (files under
// /public/fonts), not next/font, so the app builds offline.

// Runs before first paint so a saved light/dark choice never flashes.
// With no saved choice the OS preference applies (see globals.css).
const themeScript = `try{var t=localStorage.getItem("att-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://attlab.studio"),
  title: {
    default: "attlab. — Advertising. Print. Digital. Film.",
    template: "%s — attlab.",
  },
  description:
    "ATTLAB is an independent creative and production studio working across advertising, print, digital and film. Make it seen. Make it real.",
  openGraph: {
    title: "attlab. — Advertising. Print. Digital. Film.",
    description:
      "An independent creative and production studio working across advertising, print, digital and film.",
    type: "website",
    locale: "en_KE",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ATTLAB",
  description:
    "Independent creative and production studio working across advertising, print, digital and film.",
  url: "https://attlab.studio",
  areaServed: "KE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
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
        <AttHeader />
        <main id="main-content">{children}</main>
        <AttFooter />
      </body>
    </html>
  );
}
