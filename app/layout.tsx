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
  metadataBase: new URL("https://attlab.co"),
  title: {
    default: "Make it seen. Make it real.",
    template: "%s — Attlab Co.",
  },
  description:
    "Attlab Co. is an independent creative and production studio working across advertising, branding, print, digital and film. Make it seen. Make it real.",
  openGraph: {
    title: "Attlab Co. — Ads. Brands. Print. Digital. Film.",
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
  name: "Attlab Co.",
  description:
    "Independent creative and production studio working across advertising, branding, print, digital and film.",
  url: "https://attlab.co",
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
        <AttHeader />
        <main id="main-content">{children}</main>
        <AttFooter />
      </body>
    </html>
  );
}
