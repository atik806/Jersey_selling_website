import type { NextConfig } from "next";

// Baseline hardening for every response. No CSP yet: next/font and inline JSON-LD need a nonce setup first.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  // Lets parallel dev servers in one checkout keep separate build output (NEXT_DIST_DIR=.next-a next dev -p 3110).
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Routes from the first version of the site.
  async redirects() {
    return [
      { source: "/help", destination: "/faq", permanent: true },
      { source: "/product/midnight-striker", destination: "/product/midnight-striker-home", permanent: true },
      { source: "/product/heritage-98", destination: "/product/heritage-98-retro", permanent: true },
    ];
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
