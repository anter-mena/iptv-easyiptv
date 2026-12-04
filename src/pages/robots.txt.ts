import type { APIRoute } from "astro";

import { BASE_URL } from "@/lib/seo";

// Same output as the Next.js app/robots.ts.
export const GET: APIRoute = () =>
  new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain" },
  });
