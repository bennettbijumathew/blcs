import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  async redirect() {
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
