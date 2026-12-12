import type { CSSProperties, ImgHTMLAttributes } from "react"

import { IMAGE_CONFIG } from "@/lib/image-config.mjs"
import { cn } from "@/lib/utils"

/**
 * Drop-in replacement for the next/image component this site used: the same
 * props, and the same <img> markup (srcset widths, sizes, lazy loading,
 * data-nimg, inline styles) that next/image rendered. Optimized URLs go to
 * Vercel Image Optimization (/_vercel/image) — the service and settings
 * next/image used on Vercel — configured in astro.config.mjs.
 *
 * SVGs are served as-is (next/image never optimized SVG). `priority` images are
 * preloaded from the page <head> (see layouts/base-layout.astro), not here.
 *
 * Raster images get a loading skeleton (.img-skeleton in styles/globals.css)
 * painted behind them. Pass `skeleton={false}` for images that don't cover
 * their whole box (object-contain, transparency), where it would show around them.
 */
type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "loading"> & {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  priority?: boolean
  loading?: "lazy" | "eager"
  quality?: number
  /** Loading placeholder behind the image; defaults to on for everything but SVGs. */
  skeleton?: boolean
  /**
   * The page already preloads this image in <head> (imagePreload()). Wraps the
   * <img> in a layout-neutral <picture>, which stops React's server renderer from
   * emitting a second, duplicate <link rel="preload"> for it in the body.
   */
  preloaded?: boolean
}

const QUALITY = 75

function imageUrl(src: string, width: number, quality: number) {
  // `astro dev` has no /_vercel/image endpoint: serve the original file there.
  if (import.meta.env.DEV) return src
  return `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`
}

// Same algorithm as next/image's getWidths().
function getWidths(width: number | undefined, sizes: string | undefined) {
  const { deviceSizes, allSizes } = IMAGE_CONFIG
  if (sizes) {
    const viewportWidthRe = /(^|\s)(1?\d?\d)vw/g
    const percentSizes: number[] = []
    for (let match; (match = viewportWidthRe.exec(sizes)); ) {
      percentSizes.push(parseInt(match[2]))
    }
    if (percentSizes.length) {
      const smallestRatio = Math.min(...percentSizes) * 0.01
      return { widths: allSizes.filter((s) => s >= deviceSizes[0] * smallestRatio), kind: "w" }
    }
    return { widths: allSizes, kind: "w" }
  }
  if (typeof width !== "number") {
    return { widths: deviceSizes, kind: "w" }
  }
  const widths = [
    ...new Set(
      [width, width * 2].map((w) => allSizes.find((p) => p >= w) || allSizes[allSizes.length - 1]),
    ),
  ]
  return { widths, kind: "x" }
}

/** The <img> attributes next/image would render for these props. */
export function getImageAttributes({
  src,
  width,
  sizes,
  quality,
}: {
  src: string
  width?: number
  sizes?: string
  quality?: number
}): { src: string; srcSet?: string; sizes?: string } {
  const unoptimized = !src || src.startsWith("data:") || src.startsWith("blob:") || src.split("?", 1)[0].endsWith(".svg")
  if (unoptimized) return { src }

  const q = quality ?? QUALITY
  const { widths, kind } = getWidths(width, sizes)
  const last = widths.length - 1
  return {
    sizes: !sizes && kind === "w" ? "100vw" : sizes,
    srcSet: widths.map((w, i) => `${imageUrl(src, w, q)} ${kind === "w" ? w : i + 1}${kind}`).join(", "),
    src: imageUrl(src, widths[last], q),
  }
}

/** A <link rel="preload"> for an image rendered with these props, matching the srcset the browser will pick from. */
export type ImagePreload = { href: string; srcSet?: string; sizes?: string }

export function imagePreload(props: { src: string; sizes?: string; quality?: number; width?: number }): ImagePreload {
  const attrs = getImageAttributes(props)
  return { href: attrs.src, srcSet: attrs.srcSet, sizes: attrs.sizes }
}

export default function Image({
  src,
  alt,
  width,
  height,
  fill = false,
  sizes,
  priority = false,
  loading,
  quality,
  className,
  style,
  decoding = "async",
  skeleton,
  preloaded = false,
  ...rest
}: ImageProps) {
  const showSkeleton = skeleton ?? !src.split("?", 1)[0].endsWith(".svg")
  const isLazy = !priority && (loading === "lazy" || typeof loading === "undefined")
  const imgStyle: CSSProperties = Object.assign(
    fill
      ? { position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0 }
      : {},
    { color: "transparent" },
    style,
  )
  const attrs = getImageAttributes({ src, width: fill ? undefined : width, sizes, quality })

  const img = (
    <img
      alt={alt}
      {...rest}
      loading={isLazy ? "lazy" : loading}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      decoding={decoding}
      data-nimg={fill ? "fill" : "1"}
      className={showSkeleton ? cn("img-skeleton", className) : className}
      style={imgStyle}
      sizes={attrs.sizes}
      srcSet={attrs.srcSet}
      src={attrs.src}
    />
  )

  return preloaded ? <picture className="contents">{img}</picture> : img
}
