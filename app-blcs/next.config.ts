import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  /* config options here */
  async redirects() {
    return [
      {
        source: "/",
        destination: "/login", // cognito link to login
        permanent: false
      }
    ]
  }
};

export default nextConfig;
