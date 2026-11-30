import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/nomes.html", destination: "/nomes", permanent: true },
      { source: "/hackeado.html", destination: "/hackeado", permanent: true },
    ];
  },
};

export default nextConfig;
