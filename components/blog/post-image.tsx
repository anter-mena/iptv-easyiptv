import type { ComponentProps } from "react";
import Image from "@/components/ui/image"

/**
 * Renders markdown images through the next/image-compatible Image component (optimized WebP, responsive srcset,
 * lazy-loading) at a fixed editorial aspect ratio so no image renders oversized.
 * Used via react-markdown's `components={{ img: PostImage }}`.
 */
export function PostImage({ src, alt }: ComponentProps<"img">) {
  if (typeof src !== "string" || !src) return null;
  return (
    // not-prose: the typography plugin's img margins (2em in prose-lg) would push
    // this absolutely positioned image down inside the fixed-ratio box, leaving
    // an empty band at the top and clipping the bottom.
    <span className="not-prose relative my-7 block w-full overflow-hidden rounded-xl bg-black/5 aspect-16/10">
      <Image
        src={src}
        alt={typeof alt === "string" ? alt : ""}
        fill
        sizes="(max-width: 768px) 100vw, 760px"
        className="object-cover"
      />
    </span>
  );
}
