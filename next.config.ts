import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 = Next's default (gallery tiles, cards)
    // 85 = project cover, 90 = lightbox
    qualities: [75, 85, 90],
  },
};

export default nextConfig;
