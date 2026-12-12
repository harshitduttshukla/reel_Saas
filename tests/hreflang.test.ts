import { test } from "node:test";
import assert from "node:assert/strict";
import { hreflangFor, topicLanguages, EN_TOPIC_PATHS } from "../src/lib/hreflang.ts";
import { HOME_LANGUAGES, LOCALES } from "../src/lib/locales.ts";
import { indexableRoutes } from "../src/lib/routes.ts";

const VALID_CODES = new Set(["en", "hi", ...LOCALES.map((l) => l.code), "x-default"]);
const paths = indexableRoutes().map((r) => r.path);
const pathSet = new Set(paths);

/** Language of a page, derived from its URL prefix. */
function langOf(path: string): string {
  const first = path.split("/")[1] ?? "";
  return VALID_CODES.has(first) && first !== "x-default" ? first : "en";
}

test("there are exactly 54 unique indexable URLs", () => {
  assert.equal(paths.length, 54);
  assert.equal(pathSet.size, 54);
});

test("every alternate uses a valid language code and points at an existing indexable URL", () => {
  for (const p of paths) {
    const alt = hreflangFor(p);
    if (!alt) continue;
    for (const [code, href] of Object.entries(alt)) {
      assert.ok(VALID_CODES.has(code), `${p}: invalid hreflang code ${code}`);
      assert.ok(pathSet.has(href), `${p}: ${code} -> ${href} is not an indexable URL`);
    }
  }
});

test("every page in a cluster references itself with its own language", () => {
  for (const p of paths) {
    const alt = hreflangFor(p);
    if (!alt) continue;
    assert.equal(alt[langOf(p)], p, `${p} must self-reference as ${langOf(p)}`);
  }
});

test("clusters are reciprocal: every alternate declares the identical cluster", () => {
  for (const p of paths) {
    const alt = hreflangFor(p);
    if (!alt) continue;
    for (const href of Object.values(alt)) {
      assert.deepEqual(hreflangFor(href), alt, `${p} lists ${href}, but ${href} declares a different cluster`);
    }
  }
});

test("each language appears once per cluster and x-default is the English page", () => {
  const clusters = [HOME_LANGUAGES, ...Object.keys(EN_TOPIC_PATHS).map((t) => topicLanguages(t as keyof typeof EN_TOPIC_PATHS))];
  for (const c of clusters) {
    assert.equal(c["x-default"], c.en, "x-default must equal the English URL");
    const urls = Object.entries(c).filter(([k]) => k !== "x-default").map(([, v]) => v);
    assert.equal(new Set(urls).size, urls.length, "a URL may only appear once per cluster");
    for (const [code, href] of Object.entries(c)) if (code !== "x-default") assert.equal(langOf(href), code, `${href} is not a ${code} page`);
  }
});

test("no URL belongs to two clusters", () => {
  const seen = new Map<string, string>();
  const clusters = { home: HOME_LANGUAGES, ...Object.fromEntries(Object.keys(EN_TOPIC_PATHS).map((t) => [t, topicLanguages(t as keyof typeof EN_TOPIC_PATHS)])) };
  for (const [name, c] of Object.entries(clusters)) {
    for (const [code, href] of Object.entries(c)) {
      if (code === "x-default") continue;
      assert.ok(!seen.has(href) || seen.get(href) === name, `${href} is in both ${seen.get(href)} and ${name}`);
      seen.set(href, name);
    }
  }
});

test("pages that are not translations have no hreflang", () => {
  for (const p of ["/hi/instagram-se-video-kaise-download-kare", "/hi/reel-gallery-me-kaise-save-kare", "/blog/save-instagram-reels-with-music", "/blog/download-your-own-instagram-reels", "/blog/instagram-reels-downloaded-without-sound", "/download-instagram-reels-pc", "/privacy"]) {
    assert.equal(hreflangFor(p), undefined, `${p} should not have alternates`);
  }
});

test("all 11 languages are in every topic cluster", () => {
  for (const t of Object.keys(EN_TOPIC_PATHS)) {
    const c = topicLanguages(t as keyof typeof EN_TOPIC_PATHS);
    assert.equal(Object.keys(c).length, 12, `${t}: expected 11 languages + x-default`);
  }
});
