// Response headers the Next.js site sent for a few static files, which Vercel
// cannot infer from the file name. Patches .vercel/output/config.json (Vercel
// Build Output API) after @astrojs/vercel has written it:
//   - /blog|news/<slug>/opengraph-image (no extension) → Content-Type: image/png
//   - /blog|news/feed.xml → RSS Content-Type and the 1-hour Cache-Control the
//     feed route set (lib/rss.ts)
//   - <path>/index.html → 308 to <path> (the clean URL), so the built files are
//     not reachable as duplicate pages; Vercel keeps the query string
//   - /blog|news/page/1 → 308 to /blog|news: page 1 of a hub is the hub itself
//   - images and videos from public/ → a one-week Cache-Control (STATIC_MEDIA_CACHE)
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const SECTIONS = ["blog", "news"];
const RSS_TYPE = "application/rss+xml; charset=utf-8";
const RSS_CACHE = "public, max-age=3600, s-maxage=3600";
// Images and videos from public/ (/assets/*, /blog/*.webp, the hero photo, logos,
// posters, videos) are served by Vercel with max-age=0, so the browser re-checks
// every one on every page view. They rarely change: cache them for a week and
// revalidate in the background for a day after that. HTML, feeds, sitemaps,
// robots.txt and the verification/key files keep the default.
const STATIC_MEDIA_CACHE = "public, max-age=604800, stale-while-revalidate=86400";
// (/_astro/ files already get an immutable year from the adapter; /_vercel/image
// takes its TTL from minimumCacheTTL in the image config.)
const STATIC_MEDIA_ROUTE = "^/(?!_vercel/|_astro/)(?:.*/)?[^/]+[.](?:avif|gif|ico|jpe?g|mp4|png|svg|webm|webp)$";


export default function vercelStaticHeaders() {
  return {
    name: "vercel-static-headers",
    hooks: {
      // Registered from config:setup so it runs after the adapter's own
      // build:done hook, which is what writes config.json.
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({ integrations: [patchConfigJson()] });
      },
    },
  };
}

function patchConfigJson() {
  /** @type {URL} */
  let root;
  return {
    name: "vercel-static-headers:patch",
    hooks: {
      "astro:config:done": ({ config }) => {
        root = config.root;
      },
      "astro:build:done": ({ logger }) => {
        const output = fileURLToPath(new URL(".vercel/output/", root));
        const configPath = join(output, "config.json");
        if (!existsSync(configPath)) {
          logger.warn("No .vercel/output/config.json found — headers not added.");
          return;
        }
        const config = JSON.parse(readFileSync(configPath, "utf8"));
        const overrides = { ...(config.overrides ?? {}) };

        for (const section of SECTIONS) {
          const sectionDir = join(output, "static", section);
          if (!existsSync(sectionDir)) continue;
          for (const entry of readdirSync(sectionDir, { withFileTypes: true })) {
            if (entry.isDirectory() && existsSync(join(sectionDir, entry.name, "opengraph-image"))) {
              overrides[`${section}/${entry.name}/opengraph-image`] = { contentType: "image/png" };
            }
          }
          if (existsSync(join(sectionDir, "feed.xml"))) {
            overrides[`${section}/feed.xml`] = { contentType: RSS_TYPE };
          }
        }

        const feedHeaders = {
          src: `^/(?:${SECTIONS.join("|")})/feed\\.xml$`,
          headers: { "cache-control": RSS_CACHE },
          continue: true,
        };
        const indexHtmlRedirect = {
          src: "^/(?:(.*)/)?index\\.html$",
          headers: { Location: "/$1" },
          status: 308,
        };
        const mediaHeaders = {
          src: STATIC_MEDIA_ROUTE,
          headers: { "cache-control": STATIC_MEDIA_CACHE },
          continue: true,
        };
        const firstPageRedirect = {
          src: `^/(${SECTIONS.join("|")})/page/1$`,
          headers: { Location: "/$1" },
          status: 308,
        };
        const filesystem = config.routes.findIndex((route) => route.handle === "filesystem");
        config.routes.splice(filesystem, 0, indexHtmlRedirect, firstPageRedirect, feedHeaders, mediaHeaders);
        config.overrides = overrides;

        writeFileSync(configPath, JSON.stringify(config, null, "\t"));
        logger.info(`Added ${Object.keys(overrides).length} content-type overrides, feed and media cache headers, the index.html redirect and the page-1 redirect.`);
      },
    },
  };
}
