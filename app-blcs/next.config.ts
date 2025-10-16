import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // these links are provided to handle image links from moodle
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'secure.gravatar.com',
        pathname: '/avatar/**', // this matches any path after /avatar/
      },      
      new URL('https://bennett-test.moodlecloud.com/**')
    ],
  },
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