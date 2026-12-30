import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF is slightly smaller but makes the first visitor to each image wait.
    formats: ["image/webp"],
    qualities: [70, 80],
    deviceSizes: [360, 430, 640, 768, 1024, 1280, 1536, 1920],
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
