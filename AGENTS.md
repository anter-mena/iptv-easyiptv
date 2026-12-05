# EasyIPTV (easyiptv.ca) — agent notes

Astro 7 site (migrated from Next.js 16; the output — URLs, status codes, head
tags, JSON-LD, feeds, sitemaps, OG images — was kept identical). Deployed on
Vercel behind Cloudflare; pushing `main` deploys production.

## Stack and layout

- `astro.config.mjs` — static output, `@astrojs/vercel` adapter, `trailingSlash: "never"`,
  `/privacy` and `/terms` 308 redirects, Vercel Image Optimization settings.
- `src/pages/` — routes. Everything is prerendered except `src/pages/api/contact.ts`
  (`export const prerender = false`, nodemailer over SMTP).
- `src/layouts/base-layout.astro` — `<head>`, Inter font, site JSON-LD, header/footer,
  chat button, and the GA4 (`G-931ZQHP0C9`) and Microsoft Clarity (`y1r3q32qdo`)
  snippets. Keep each snippet exactly once per page; no GTM.
- `components/` — React components rendered by Astro. Interactive ones are islands
  (`client:load` / `client:visible` / `client:idle`); everything else is static HTML.
  Links are plain `<a>`; images use `components/ui/image.tsx` (next/image-compatible
  markup, served via `/_vercel/image`).
- `components/seo/head.astro` + `lib/site-metadata.ts` + `lib/metadata.ts` — page
  metadata. Pages pass a `metadata` object shaped like the old Next.js Metadata.
- `lib/seo.ts`, `lib/sitemap.ts`, `lib/rss.ts`, `lib/content.ts`, `lib/blog.ts`,
  `lib/news.ts`, `lib/toc.ts`, `lib/og.tsx` — content, SEO, feeds, sitemaps, OG images.
- `content/blog`, `content/news` — MDX articles (see `content/AUTHORING.md`).
- `integrations/vercel-static-headers.mjs` — sets OG image / RSS content types and the
  feed cache headers, and 308-redirects `*/index.html` to the clean URL, in
  `.vercel/output/config.json` after the build.

## Rules

- Keep `public/google1265340411c8b2c1.html` (Search Console verification) and
  `public/indexnow-key.txt` byte-identical and at the same paths.
- `scripts/indexnow.mjs` (run by `.github/workflows/indexnow.yml`) reads
  `export const BASE_URL = "…"` from `lib/seo.ts` with a regex — keep that line's shape.
- Sitemap `lastmod` comes from content dates, never the build time.

## Commands

- `npm run dev` — dev server (images are served unoptimized in dev)
- `npm run build` — builds to `.vercel/output`
- `npm run check` — `astro check` (types)
- `npm run lint` — ESLint

Node >= 22.23.4 (Vercel: 24.x).
