import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    const atlas = "https://system-design-atlas-olidev.vercel.app";
    return [
      { source: "/system-design-atlas", destination: atlas + "/system-design-atlas" },
      { source: "/system-design-atlas/:path*", destination: atlas + "/system-design-atlas/:path*" },
    ];
  },
};

export default nextConfig;
