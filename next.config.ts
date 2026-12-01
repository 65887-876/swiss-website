import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.advisoryboard.ch",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;