// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

import vercelStaticHeaders from "./integrations/vercel-static-headers.mjs";
import { IMAGE_CONFIG } from "./lib/image-config.mjs";

export default defineConfig({
  site: "https://easyiptv.ca",
  // Static site; only /api/contact opts out with `export const prerender = false`.
  output: "static",
  // Same URLs as the Next.js site: no trailing slash, `/about/` 308-redirects to `/about`.
  trailingSlash: "never",
  build: { format: "directory" },
  redirects: {
    "/privacy": { status: 308, destination: "/privacy-policy" },
    "/terms": { status: 308, destination: "/terms-of-service" },
  },
  adapter: vercel({
    // Vercel Image Optimization at /_vercel/image — the same service and settings
    // Next.js used for next/image (see lib/image-config.mjs and components/ui/image.tsx).
    imagesConfig: /** @type {any} */ ({
      sizes: IMAGE_CONFIG.allSizes,
      domains: [],
      remotePatterns: IMAGE_CONFIG.remotePatterns,
      minimumCacheTTL: IMAGE_CONFIG.minimumCacheTTL,
      formats: IMAGE_CONFIG.formats,
      qualities: IMAGE_CONFIG.qualities,
      dangerouslyAllowSVG: false,
      contentSecurityPolicy: IMAGE_CONFIG.contentSecurityPolicy,
      contentDispositionType: IMAGE_CONFIG.contentDispositionType,
    }),
  }),
  integrations: [react(), vercelStaticHeaders()],
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: { enabled: false },
});
