import type { APIRoute, GetStaticPaths } from "astro";

import { getSitemapEntries, isSitemapSection, sitemapSections, toUrlsetXml } from "@/lib/sitemap";

export const getStaticPaths = (() =>
  sitemapSections.map((section) => ({ params: { section: `${section}.xml` } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const section = params.section as string;
  const name = section.replace(/\.xml$/, "");

  if (!section.endsWith(".xml") || !isSitemapSection(name)) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(toUrlsetXml(getSitemapEntries(name)), {
    headers: { "Content-Type": "application/xml" },
  });
};
