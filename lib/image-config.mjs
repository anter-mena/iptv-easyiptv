// Image optimization settings — the Next.js 16 next/image defaults this site used,
// plus the one remote host it allowed. Shared by astro.config.mjs (Vercel's
// /_vercel/image service) and components/ui/image.tsx (srcset generation).

export const IMAGE_CONFIG = {
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [32, 48, 64, 96, 128, 256, 384],
  allSizes: [32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  // 60 is used by the home hero only (a dark overlay sits on top of it).
  qualities: [60, 75],
  formats: ["image/webp"],
  // One week: optimized images are kept in Vercel's cache (and served with a
  // matching max-age) instead of being revalidated every 4 hours.
  minimumCacheTTL: 604800,
  contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
  contentDispositionType: "attachment",
  remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
};
