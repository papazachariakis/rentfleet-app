import type { NextConfig } from "next";
import path from "path";

const PDF_TRACING_FILES = [
  "./assets/fonts/**/*",
  "./node_modules/pdfkit/js/data/**/*",
  "./node_modules/pdfkit/js/standard-fonts/**/*",
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  outputFileTracingIncludes: {
    "/api/bookings": PDF_TRACING_FILES,
    "/api/bookings/[id]/agreement/pdf": PDF_TRACING_FILES,
    "/api/bookings/[id]/gdpr/pdf": PDF_TRACING_FILES,
    "/api/bookings/[id]/license-scan": PDF_TRACING_FILES,
    "/api/bookings/[id]/print-pack": PDF_TRACING_FILES,
    "/api/public/booking/[id]/agreement-pdf": PDF_TRACING_FILES,
    "/api/public/booking/[id]/license-scan": PDF_TRACING_FILES,
  },
  outputFileTracingExcludes: {
    "*": [
      "./firmware/**/*",
      "./docs/**/*",
      "./scripts/**/*",
      "./.cache-assets/**/*",
      "./dejavu-fonts-ttf-2.37.3.tgz",
      "./tmp-agree.pdf",
    ],
  },
  serverExternalPackages: ["pdfkit"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.r2.dev",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
