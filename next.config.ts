import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["tenasta.foundry.tenastalabs.com", "tenasta.foundry"],
  async redirects() {
    return [
      {
        source: "/:page(about|projects|contact|ways-to-work-together|profile)",
        destination: "/",
        permanent: false,
      },
      { source: "/playbooks/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
