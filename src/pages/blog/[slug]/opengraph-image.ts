import type { APIRoute, GetStaticPaths } from "astro";

import { BLOG_SECTION, getAllPosts, getPost } from "@/lib/blog";
import { articleOgImage } from "@/lib/og";
import { SITE_NAME } from "@/lib/seo";

// The social share card, generated at build time (formerly app/blog/[slug]/opengraph-image.tsx).
export const size = { width: 1200, height: 630 };

export const getStaticPaths = (() =>
  getAllPosts().map((item) => ({ params: { slug: item.slug } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const item = getPost(params.slug as string);

  return articleOgImage({
    title: item?.meta.title ?? `${SITE_NAME} ${BLOG_SECTION.label}`,
    eyebrow: item?.meta.category ?? BLOG_SECTION.label,
    path: BLOG_SECTION.path,
    size,
  });
};
