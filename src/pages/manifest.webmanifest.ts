import type { APIRoute } from "astro";

// Same output as the Next.js app/manifest.ts.
const manifest = {
  name: "EasyIPTV",
  short_name: "EasyIPTV",
  description: "The easiest way to watch IPTV in Canada",
  start_url: "/",
  display: "standalone",
  background_color: "#ffffff",
  theme_color: "#7fa409",
  icons: [
    { src: "/icon.png", sizes: "any", type: "image/png", purpose: "any" },
    { src: "/icon.png", sizes: "any", type: "image/png", purpose: "maskable" },
  ],
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify(manifest), {
    headers: { "Content-Type": "application/manifest+json" },
  });
