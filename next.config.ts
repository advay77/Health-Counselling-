import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Public pages are still prerendered as static HTML; the server is only used by /admin and /api.
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/privacy-policy.html", destination: "/privacy-policy/", permanent: true },
      { source: "/terms-of-service.html", destination: "/terms-of-service/", permanent: true },
      { source: "/payment-terms.html", destination: "/payment-terms/", permanent: true },
      { source: "/payment.html", destination: "/payment-terms/", permanent: false },
    ];
  },
};

export default nextConfig;
