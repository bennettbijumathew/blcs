import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  async redirect() {
    return [
      {
        source: "/",
        destination: "", // cognito link to login
        permanent: false
      }
    ]
  }
};

export default nextConfig;
