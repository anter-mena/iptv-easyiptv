import type { Metadata, OgImage } from "@/lib/metadata";
import { BASE_URL, SITE_NAME } from "@/lib/seo";

/* Site-wide metadata — what app/layout.tsx declared on the Next.js site — and
   the merge rules Next.js applied between it and each page's own metadata. */

export const SITE_METADATA = {
  defaultTitle: "Easy IPTV - Premium Streaming Experience",
  description:
    "The ultimate platform for easy and high-quality IPTV streaming. Access your favorite channels anywhere, anytime.",
  author: "Easy IPTV Team",
  creator: "Easy IPTV Team",
  manifest: "/manifest.webmanifest",
  themeColor: "#7fa409",
  robots: "index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1",
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    type: "website",
    locale: "en_CA",
    title: "Easy IPTV - Premium Streaming Experience",
    description: "The ultimate platform for easy and high-quality IPTV streaming.",
    siteName: "Easy IPTV",
  } satisfies NonNullable<Metadata["openGraph"]>,
  twitter: {
    card: "summary_large_image",
    title: "Easy IPTV - Premium Streaming Experience",
    description: "The ultimate platform for easy and high-quality IPTV streaming.",
  } satisfies NonNullable<Metadata["twitter"]>,
} as const;

/* File-based social images (Next.js `opengraph-image` files). The query string
   is the cache-busting hash Next.js appended; kept identical so the shared URLs
   do not change. */
export const ROOT_OG_IMAGE = {
  url: "/opengraph-image.png?opengraph-image.0292r7cl.d6b8.png",
  type: "image/png",
  width: 1200,
  height: 630,
  // Next.js read the alt from app/opengraph-image.alt.txt, trailing newline included.
  alt: "EasyIPTV — Live TV, sports and on-demand streaming in Canada.\n",
};

const ARTICLE_OG_HASH = { blog: "158256b540a4da44", news: "ef8e0018a0dabda6" } as const;

/** The per-article social card served at /<section>/<slug>/opengraph-image. */
export function articleOgImage(section: "blog" | "news", slug: string): OgImage & { type: string } {
  return {
    url: `/${section}/${slug}/opengraph-image?${ARTICLE_OG_HASH[section]}`,
    type: "image/png",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} ${section === "blog" ? "blog" : "news"} article`,
  };
}

/** Relative URLs resolve against the site URL; the bare origin loses its slash (as Next.js did). */
export function absoluteUrl(url: string): string {
  const resolved = new URL(url, BASE_URL).href;
  return resolved === `${BASE_URL}/` ? BASE_URL : resolved;
}
