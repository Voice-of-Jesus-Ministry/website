import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { useTypeScriptCli: false },
  turbopack: {
    // Explicit root to avoid warning about package-lock.json outside repo
    root: __dirname,
  },
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/", destination: "/ministry-home.html" }];
  },
  async redirects() {
    return [{
      source: "/connections",
      destination: "https://voiceofjesusnet.blogspot.com/",
      permanent: false,
    }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default nextConfig;
