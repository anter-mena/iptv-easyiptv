import { ChevronLeft, ChevronRight } from "lucide-react";

import type { ArticleSection } from "@/lib/content";
import { pageHref, pageList } from "@/lib/pagination";
import { cn } from "@/lib/utils";

const ITEM =
  "inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-md border px-3 text-xs font-bold uppercase tracking-wide transition-colors";

/** Previous / page numbers / Next under a hub grid. Plain links, so it works without JS. */
export function Pagination({
  section,
  current,
  total,
}: {
  section: ArticleSection;
  current: number;
  total: number;
}) {
  if (total <= 1) return null;

  const edge = (page: number, label: string, icon: React.ReactNode, iconFirst: boolean) => {
    const content = (
      <>
        {iconFirst && icon}
        <span className="hidden sm:inline">{label}</span>
        {!iconFirst && icon}
      </>
    );
    const outOfRange = page < 1 || page > total;
    return outOfRange ? (
      <span aria-disabled="true" className={cn(ITEM, "border-gray-100 text-gray-300")}>
        {content}
      </span>
    ) : (
      <a
        href={pageHref(section, page)}
        rel={iconFirst ? "prev" : "next"}
        aria-label={`${label} page`}
        className={cn(ITEM, "border-gray-200 text-gray-600 hover:border-iptv-green hover:text-iptv-green")}
      >
        {content}
      </a>
    );
  };

  return (
    <nav aria-label="Pagination" className="mt-14">
      <ul className="flex flex-wrap items-center justify-center gap-1.5">
        <li>{edge(current - 1, "Previous", <ChevronLeft className="h-4 w-4" aria-hidden="true" />, true)}</li>
        {pageList(current, total).map((page, index) => (
          <li key={page ?? `gap-${index}`}>
            {page === null ? (
              <span className="inline-flex h-10 min-w-6 items-center justify-center text-xs text-gray-400">…</span>
            ) : page === current ? (
              <a
                href={pageHref(section, page)}
                aria-current="page"
                className={cn(ITEM, "border-iptv-green bg-iptv-green text-white")}
              >
                {page}
              </a>
            ) : (
              <a
                href={pageHref(section, page)}
                aria-label={`Page ${page}`}
                className={cn(ITEM, "border-gray-200 text-gray-600 hover:border-iptv-green hover:text-iptv-green")}
              >
                {page}
              </a>
            )}
          </li>
        ))}
        <li>{edge(current + 1, "Next", <ChevronRight className="h-4 w-4" aria-hidden="true" />, false)}</li>
      </ul>
    </nav>
  );
}
