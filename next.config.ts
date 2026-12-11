import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // InfinityFree serves static files and cannot run a Next.js server.
  output: "export",
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        // CSS Modules must use Next.js' native module pipeline.
        condition: { not: { path: "*.module.css" } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Keep the export deployable on a static host without Next image optimization.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
