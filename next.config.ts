import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.resolve(projectRoot, "..");

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer"],
  outputFileTracingIncludes: {
    "/**": ["./lib/invoices/fonts/**", "./lib/invoices/assets/**"],
  },
  transpilePackages: ["@skeptic-ds/ui", "@skeptic-ds/tokens"],
  // `next dev` resolves modules through Turbopack, which refuses to follow
  // a symlink outside its configured root — Skeptic DS lives in a sibling
  // directory, so the root has to widen to cover both. `next build` instead
  // uses webpack (see the "build" script) because Turbopack's production
  // build panics while tracing output files across that same wide root.
  turbopack: {
    root: monorepoRoot,
  },
};

export default nextConfig;
