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
  },
};

export default nextConfig;
