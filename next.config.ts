import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.tusktravel.com" },
      { protocol: "https", hostname: "www.kaitlynsportfolio.com" },
      { protocol: "https", hostname: "cupofjo.com" },
      { protocol: "https", hostname: "www.winetraveler.com" },
    ],
  },
};

export default nextConfig;
