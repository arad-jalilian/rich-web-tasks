import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "task-2.b-cdn.net",
      },
    ],
  },
};

module.exports = nextConfig;