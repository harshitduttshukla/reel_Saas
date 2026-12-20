import { GUIDES } from "./guides.ts";
import { POSTS } from "./blog.ts";
import { LOCALES } from "./locales.ts";
import { LOCALE_GUIDES } from "./locale-guides.ts";
import { HINGLISH_GUIDES } from "./hinglish-guides.ts";

type Freq = "weekly" | "monthly" | "yearly";
export interface IndexableRoute { path: string; lastModified: string; changeFrequency: Freq; priority: number }

/** Date the site's pages were first published; used when a page has no later substantive change. */
const LAUNCH = "2026-11-23";
export const HOME_UPDATED = "2026-12-20";
export const SITE_INFO_PUBLISHED = "2026-12-20";

/** Last substantive change for pages that are not driven by a content object. */
const PAGE_UPDATED: Record<string, string> = {
  "/": HOME_UPDATED,
  "/hi": "2026-12-12",
  "/blog": LAUNCH,
  "/privacy": LAUNCH,
  "/terms": LAUNCH,
};

/** Every indexable URL path on the site. The sitemap and the SEO tests both read from this. */
export function indexableRoutes(): IndexableRoute[] {
  const d = (path: string) => PAGE_UPDATED[path] ?? LAUNCH;
  return [
    { path: "/", lastModified: d("/"), changeFrequency: "weekly", priority: 1 },
    ...GUIDES.map((g) => ({ path: `/${g.slug}`, lastModified: g.updated ?? LAUNCH, changeFrequency: "monthly" as const, priority: 0.8 })),
    { path: "/hi", lastModified: d("/hi"), changeFrequency: "weekly", priority: 1 },
    ...HINGLISH_GUIDES.map((g) => ({ path: `/hi/${g.slug}`, lastModified: g.updated ?? LAUNCH, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...LOCALES.map((l) => ({ path: `/${l.code}`, lastModified: l.updated ?? LAUNCH, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...LOCALE_GUIDES.map((g) => ({ path: `/${g.lang}/${g.slug}`, lastModified: g.updated ?? LAUNCH, changeFrequency: "monthly" as const, priority: 0.8 })),
    { path: "/blog", lastModified: d("/blog"), changeFrequency: "weekly", priority: 0.7 },
    ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.updated, changeFrequency: "monthly" as const, priority: 0.7 })),
    { path: "/about", lastModified: SITE_INFO_PUBLISHED, changeFrequency: "yearly", priority: 0.4 },
    { path: "/contact", lastModified: SITE_INFO_PUBLISHED, changeFrequency: "yearly", priority: 0.4 },
    { path: "/editorial-policy", lastModified: SITE_INFO_PUBLISHED, changeFrequency: "yearly", priority: 0.4 },
    { path: "/privacy", lastModified: d("/privacy"), changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", lastModified: d("/terms"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
