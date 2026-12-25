/** @type {import('next').NextConfig} */
const withPWA = require("next-pwa")({
  dest: "public", // folder to output service worker
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development", // disable PWA in dev mode
});

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  reactStrictMode: true, // optional but recommended
};

module.exports = withPWA(nextConfig);
