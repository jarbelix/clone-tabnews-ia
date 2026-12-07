import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite acessar o dev server pela rede local. Sem isso, o Next bloqueia
  // recursos de dev cross-origin e os componentes cliente não hidratam.
  allowedDevOrigins: ["192.168.15.10"],

  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/nomes.html", destination: "/nomes", permanent: true },
      { source: "/hackeado.html", destination: "/hackeado", permanent: true },
    ];
  },
};

export default nextConfig;
