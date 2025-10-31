import type { NextConfig } from "next";

const moodleLink = process.env.NEXT_PUBLIC_MOODLE_LINK ?? ""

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
      new URL(moodleLink)
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;