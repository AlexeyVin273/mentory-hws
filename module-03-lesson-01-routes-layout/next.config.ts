import type { NextConfig } from "next";

const pagesBasePath = process.env.NEXT_PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  ...(pagesBasePath && { output: "export", basePath: pagesBasePath, trailingSlash: true }),
  cacheComponents: false,
  partialPrefetching: false,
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
