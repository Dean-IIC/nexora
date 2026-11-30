import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos and logos are pre-sized (512px WebP / small PNG/SVG), so serve the files
    // directly instead of through the on-demand image optimizer. This avoids broken
    // images when the optimizer is unavailable on a domain or over its usage limit.
    unoptimized: true,
  },
  async redirects() {
    // The Team page was merged into About; keep old links working.
    return [{ source: "/team", destination: "/about#team", permanent: true }];
  },
};

export default nextConfig;
