import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.githubusercontent.com",
      },
      {
        protocol: "http",
        hostname: "**.githubusercontent.com",
      },
    ],
  },
};

export default nextConfig;
