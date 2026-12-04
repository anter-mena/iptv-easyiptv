import type { APIRoute, GetStaticPaths } from "astro";

import { NEWS_SECTION, getAllNews, getNews } from "@/lib/news";
import { articleOgImage } from "@/lib/og";
import { SITE_NAME } from "@/lib/seo";

// The social share card, generated at build time (formerly app/news/[slug]/opengraph-image.tsx).
export const size = { width: 1200, height: 630 };

export const getStaticPaths = (() =>
  getAllNews().map((item) => ({ params: { slug: item.slug } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const item = getNews(params.slug as string);

  return articleOgImage({
    title: item?.meta.title ?? `${SITE_NAME} ${NEWS_SECTION.label}`,
    eyebrow: item?.meta.category ?? NEWS_SECTION.label,
    path: NEWS_SECTION.path,
    size,
  });
};
