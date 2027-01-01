import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Keep one address for search engines. /api is left alone so payment
      // notifications sent to the www address still arrive.
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "www.beremarkablebook.com" }],
        destination: "https://beremarkablebook.com/:path",
        permanent: true,
      },
      {
        source: "/organizations.html",
        destination: "/organizations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
