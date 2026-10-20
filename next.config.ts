import type { NextConfig } from "next";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/admin/:path*", headers: noindex },
      { source: "/portal/:path*", headers: noindex },
      { source: "/login", headers: noindex },
      { source: "/api/:path*", headers: noindex },
    ];
  },
  images: {
    // 75 = Next's default (gallery tiles, cards)
    // 85 = project cover, 90 = lightbox
    qualities: [75, 85, 90],
    // Largest width /_next/image will ever serve (default goes to 3840).
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;
