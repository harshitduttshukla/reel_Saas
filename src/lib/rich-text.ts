/**
 * Minimal inline-link syntax for content strings: "[label](/internal/path)" or
 * "[label](https://example.com/page)". Only same-site paths starting with "/"
 * (not protocol-relative "//") and absolute https:// URLs are recognised, so content can never inject HTML,
 * javascript: or other schemes.
 */
export const INLINE_LINK = /\[([^\]]+)\]\((\/(?!\/)[^)\s]*|https:\/\/[^)\s]+)\)/g;

export type RichPart = string | { label: string; href: string; external: boolean };

export const isExternal = (href: string) => href.startsWith("https://");

export function parseRichText(text: string): RichPart[] {
  const parts: RichPart[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ label: m[1], href: m[2], external: isExternal(m[2]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Plain text version (link labels only), for meta tags and JSON-LD. */
export const stripLinks = (text: string) => text.replace(INLINE_LINK, "$1");

const allTargets = (value: unknown) => [...JSON.stringify(value).matchAll(INLINE_LINK)].map((m) => m[2]);

/** Every internal link target used in a value (deep), for link validation tests. */
export const linkTargets = (value: unknown): string[] => allTargets(value).filter((t) => !isExternal(t));

/** Every external (https) link target used in a value (deep). */
export const externalLinkTargets = (value: unknown): string[] => allTargets(value).filter(isExternal);
