/* Page metadata types — the subset of Next.js's `Metadata` / `MetadataRoute`
   types this site uses. components/seo/head.astro renders them into <head>
   with the same tags, in the same order, as Next.js did. */

export type OgImage = { url: string; width?: number; height?: number; alt?: string; type?: string };

export type Metadata = {
  title?: string | { absolute: string };
  description?: string;
  keywords?: string[];
  robots?: string;
  alternates?: {
    canonical?: string;
    types?: Record<string, string>;
  };
  openGraph?: {
    images?: OgImage[];
    title?: string;
    description?: string;
    url?: string;
    siteName?: string;
    locale?: string;
    type?: "website" | "article";
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string[];
  };
  twitter?: {
    images?: (string | OgImage)[];
    card?: "summary_large_image";
    title?: string;
    description?: string;
  };
};

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace MetadataRoute {
  export type Sitemap = Array<{
    url: string;
    lastModified?: string | Date;
    changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
    priority?: number;
  }>;
}
