import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Old URLs from the previous version of the site.
  async redirects() {
    return [
      { source: "/courses", destination: "/#mini-programs", permanent: true },
      { source: "/courses/:slug*", destination: "/", permanent: true },
      { source: "/learning-paths", destination: "/#quiz", permanent: true },
      { source: "/refund-policy", destination: "/refund", permanent: true },
      { source: "/resources", destination: "/", permanent: true },
      { source: "/sign-in", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
};

export default nextConfig;
