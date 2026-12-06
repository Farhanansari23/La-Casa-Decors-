import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Dev only: lets a phone on the same Wi-Fi load the dev server at this Mac's address.
  // Update it if the Mac's local IP changes. Has no effect on production builds.
  allowedDevOrigins: ["192.168.1.69"],
  cacheComponents: true,
  partialPrefetching: true,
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
