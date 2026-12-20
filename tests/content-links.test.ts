import { test } from "node:test";
import assert from "node:assert/strict";
import { externalLinkTargets, linkTargets, parseRichText, stripLinks } from "../src/lib/rich-text.ts";
import { indexableRoutes } from "../src/lib/routes.ts";
import { POSTS } from "../src/lib/blog.ts";
import { GUIDES } from "../src/lib/guides.ts";
import { HINGLISH_GUIDES } from "../src/lib/hinglish-guides.ts";
import { LOCALES } from "../src/lib/locales.ts";
import { LOCALE_GUIDES } from "../src/lib/locale-guides.ts";
import { FAQS, HOW_TO_STEPS } from "../src/lib/content.ts";

const paths = new Set(indexableRoutes().map((r) => r.path));

test("every inline content link points at an existing indexable URL", () => {
  const all = { POSTS, GUIDES, HINGLISH_GUIDES, LOCALES, LOCALE_GUIDES, FAQS, HOW_TO_STEPS };
  const targets = linkTargets(all);
  assert.ok(targets.length > 20, "expected contextual links in content");
  for (const t of targets) assert.ok(paths.has(t.split("#")[0]), `broken internal link: ${t}`);
});

test("no page links to itself inline", () => {
  for (const p of POSTS) for (const t of linkTargets(p.sections)) assert.notEqual(t, `/blog/${p.slug}`, p.slug);
  for (const g of HINGLISH_GUIDES) for (const t of linkTargets(g.sections)) assert.notEqual(t, `/hi/${g.slug}`, g.slug);
  for (const g of LOCALE_GUIDES) for (const t of linkTargets([g.tips, g.steps, g.intro])) assert.notEqual(t, `/${g.lang}/${g.slug}`, g.slug);
});

test("titles and descriptions are unique and contain no link markup", () => {
  const titles = [...POSTS.map((p) => p.metaTitle), ...GUIDES.map((g) => g.metaTitle), ...HINGLISH_GUIDES.map((g) => g.metaTitle), ...LOCALES.map((l) => l.title), ...LOCALE_GUIDES.map((g) => g.title)];
  const descs = [...POSTS.map((p) => p.description), ...GUIDES.map((g) => g.description), ...HINGLISH_GUIDES.map((g) => g.description), ...LOCALES.map((l) => l.description), ...LOCALE_GUIDES.map((g) => g.description)];
  assert.equal(new Set(titles).size, titles.length, "duplicate title");
  assert.equal(new Set(descs).size, descs.length, "duplicate description");
  for (const t of [...titles, ...descs]) assert.equal(stripLinks(t), t);
});

test("rich text parser only accepts same-site paths and https URLs", () => {
  assert.deepEqual(parseRichText("a [b](/c) d"), ["a ", { label: "b", href: "/c", external: false }, " d"]);
  assert.deepEqual(parseRichText("[x](https://example.com/a)"), [{ label: "x", href: "https://example.com/a", external: true }]);
  assert.deepEqual(parseRichText("[x](http://example.com)"), ["[x](http://example.com)"]);
  assert.deepEqual(parseRichText("[x](javascript:alert(1))"), ["[x](javascript:alert(1))"]);
  assert.deepEqual(parseRichText("[x](//evil.example)"), ["[x](//evil.example)"]);
});

test("external links are https and never point back at this site", () => {
  const all = { POSTS, GUIDES, HINGLISH_GUIDES, LOCALES, LOCALE_GUIDES, FAQS, HOW_TO_STEPS };
  for (const t of externalLinkTargets(all)) {
    assert.ok(t.startsWith("https://"), t);
    assert.ok(!t.includes("reelsave.vrumo.in"), `use a relative path for own pages: ${t}`);
  }
});

test("no-sound article keeps every link from the source PDF", () => {
  const post = POSTS.find((p) => p.slug === "instagram-reels-downloaded-without-sound");
  assert.ok(post, "post exists");
  const internal = new Set(linkTargets(post));
  for (const t of ["/", "/blog/save-instagram-reels-with-music", "/blog/download-your-own-instagram-reels", "/blog/why-cant-i-download-instagram-reels"]) assert.ok(internal.has(t), t);
  const external = new Set(externalLinkTargets(post));
  for (const t of [
    "https://support.google.com/android/answer/9082609",
    "https://support.apple.com/guide/iphone/adjust-the-volume-iphb71f9b54d/ios",
    "https://techcrunch.com/2023/11/22/instagram-now-allows-anyone-to-download-public-reels/",
    "https://www.itechguides.com/why-is-my-downloaded-instagram-reel-silent/",
  ]) assert.ok(external.has(t), t);
  const reverse = POSTS.filter((p) => linkTargets(p).includes("/blog/instagram-reels-downloaded-without-sound")).map((p) => p.slug);
  assert.deepEqual(reverse.sort(), ["instagram-reels-downloader-free", "save-instagram-reels-with-music", "why-cant-i-download-instagram-reels"]);
});

test("no overstated quality or detection claims remain in content", () => {
  const text = JSON.stringify({ POSTS, GUIDES, HINGLISH_GUIDES, LOCALES, LOCALE_GUIDES, FAQS });
  for (const banned of ["720p or 1080p", "720p ya 1080p", "original resolution", "通知されることはありません", "Originalqualität", "calidad original", "qualidade original", "qualità originale", "originele kwaliteit", "qualité d’origine", "оригинальном качестве", "oryginalnej jakości", "元の画質"]) {
    assert.ok(!text.includes(banned), `found overstated claim: ${banned}`);
  }
});
