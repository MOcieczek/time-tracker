import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer"],
  outputFileTracingIncludes: {
    "/**": [
      "./lib/invoices/fonts/**",
      "./lib/invoices/assets/**",
      "./node_modules/pdfkit/js/data/**",
      "./node_modules/pdfkit/js/standard-fonts/**",
    ],
  },
  transpilePackages: ["@skeptic-ds/ui", "@skeptic-ds/tokens"],
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
