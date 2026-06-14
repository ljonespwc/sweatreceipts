import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  // Free-tool URLs made parallel: /receipt-request and /receipt-printer.
  // Old URLs 301 to the new ones. (/print is exact-match, so the internal
  // /print/render screenshot route and /api/print/* are unaffected.)
  async redirects() {
    return [
      { source: "/first-100", destination: "/receipt-request", permanent: true },
      { source: "/print", destination: "/receipt-printer", permanent: true },
    ];
  },
  // Receipt Printer PNG export — keep the headless-Chromium binary and
  // its driver out of the server bundle.
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  // File tracing misses the compressed browser in bin/ (it's loaded via fs,
  // not require), so the deployed function 500s without this.
  outputFileTracingIncludes: {
    "/api/print/export": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wdfgcnrnmrlthmbnkmga.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
