import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/organizations.html",
        destination: "/organizations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
