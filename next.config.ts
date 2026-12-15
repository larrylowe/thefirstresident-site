import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { heathrowEnabled } from "./src/lib/heathrow";

const runtimePresent = existsSync("public/heathrow-runtime/index.html");
if (heathrowEnabled && !runtimePresent) throw new Error("Heathrow runtime has not been staged.");
if (process.env.VERCEL && runtimePresent && !heathrowEnabled) throw new Error("Private Heathrow runtime in cloud build.");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"]
  },
  async rewrites() {
    return heathrowEnabled ? [{ source: "/heathrow", destination: "/heathrow-runtime/index.html" }] : [];
  },
  async headers() {
    const documentHeaders = [
      { key: "Cache-Control", value: "no-cache" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Content-Security-Policy", value: "default-src 'self'; img-src 'self' data: blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'" },
      ...(process.env.VERCEL_ENV !== "production" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
    ];
    return [
      { source: "/heathrow", headers: documentHeaders },
      { source: "/heathrow-runtime/index.html", headers: documentHeaders },
      { source: "/heathrow-runtime/:version([a-f0-9]{20})/:asset*", headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        { key: "X-Content-Type-Options", value: "nosniff" },
      ] },
      { source: "/heathrow-runtime/:asset*.glb", headers: [{ key: "Content-Type", value: "model/gltf-binary" }] },
    ];
  },
  async redirects() {
    return [
      // Earlier Prelude PDF names now lead to the current edition.
      { source: "/samples/first-resident-sample.pdf", destination: "/samples/PRELUDE%20-%20The%20First%20Resident%20of%20Briar%20Glen%20Ebook.pdf", permanent: true },
      { source: "/samples/the-first-resident-prelude.pdf", destination: "/samples/PRELUDE%20-%20The%20First%20Resident%20of%20Briar%20Glen%20Ebook.pdf", permanent: true }
    ];
  }
};

export default nextConfig;
