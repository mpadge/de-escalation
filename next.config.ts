import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to `out/`.
  // Server Components still work (they run at build time). Only request-time
  // features (cookies, middleware/proxy, server actions, ISR) are unavailable.
  // Required by the target host (statichost.eu serves static files only).
  // Removing this line is the only change needed to move to a dynamic host.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // `cacheComponents` and `partialPrefetching` were enabled by create-next-app
  // but are not supported with `output: "export"` (see
  // node_modules/next/dist/docs/app/guides/static-exports.md).
  // Needed for a styled 404 with several root layouts (experimental).
  experimental: { globalNotFound: true },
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
