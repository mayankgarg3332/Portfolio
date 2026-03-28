import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/portfolio/type-2",
        destination: "/portfolio/minimal-architect",
        permanent: false,
      },
      {
        source: "/portfolio/organic-storyteller",
        destination: "/portfolio/minimal-architect",
        permanent: false,
      },
      {
        source: "/portfolio/type-3",
        destination: "/portfolio/lumen",
        permanent: false,
      },
      {
        source: "/portfolio/type-4",
        destination: "/portfolio/fold",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
