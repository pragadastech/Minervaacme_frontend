const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prevent Next from treating C:\\Users\\Dell as the workspace root
  // (there is another package-lock.json there), which breaks module resolution.
  outputFileTracingRoot: path.join(__dirname),
  turbopack: {
    root: path.join(__dirname),
  },
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "https", hostname: "backend.minervaacme.com" },
      { protocol: "https", hostname: "www.minervaacme.com" },
      { protocol: "https", hostname: "**" },
    ],
  },
  async rewrites() {
    const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
    const origin = api.replace(/\/api\/v1\/?$/, "");
    return [
      {
        source: "/media/:path*",
        destination: `${origin}/media/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
