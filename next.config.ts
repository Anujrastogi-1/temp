import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages.
// Set PAGES_BASE_PATH=/temp when building for https://<user>.github.io/temp/
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
