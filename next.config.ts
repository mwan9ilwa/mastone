import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old category URLs that Google already discovered. They were merged into one category;
  // permanent redirects pass their ranking to the new URLs instead of returning 404s.
  async redirects() {
    const merged = "/products/mining-and-construction-equipment";
    return ["excavators", "loaders-and-drill-rigs"].flatMap((old) => [
      { source: `/products/${old}`, destination: merged, permanent: true },
      { source: `/products/${old}/:product`, destination: `${merged}/:product`, permanent: true },
    ]);
  },
  async headers() {
    const siteHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ];
    const adminHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
    ];
    return [
      { source: "/(.*)", headers: siteHeaders },
      { source: "/admin", headers: adminHeaders },
      { source: "/admin/:path*", headers: adminHeaders },
    ];
  },
  experimental: {
    // Dashboard image uploads go through a Server Action; uploads are capped at 4 MB, plus multipart overhead.
    serverActions: { bodySizeLimit: "5mb" },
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
