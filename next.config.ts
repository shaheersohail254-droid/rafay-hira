import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.1.4",
    "192.168.18.192",
    "192.168.*.*",
    "**.devtunnels.ms",
    "**.lhr.life",
    "**.trycloudflare.com",
    "**.ngrok-free.app",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
