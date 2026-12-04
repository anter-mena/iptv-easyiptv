import type { APIRoute } from "astro";

import { toSitemapIndexXml } from "@/lib/sitemap";

// Lists the section sitemaps served by src/pages/sitemap/[section].ts
export const GET: APIRoute = () =>
  new Response(toSitemapIndexXml(), {
    headers: { "Content-Type": "application/xml" },
  });
