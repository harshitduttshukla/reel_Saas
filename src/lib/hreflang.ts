import { HOME_LANGUAGES } from "./locales.ts";
import { LOCALE_GUIDES, type Topic } from "./locale-guides.ts";
import { HINGLISH_GUIDES } from "./hinglish-guides.ts";

/** English page for each translated topic. It is also the x-default of that cluster. */
export const EN_TOPIC_PATHS: Record<Topic, string> = {
  iphone: "/download-instagram-reels-iphone",
  android: "/download-instagram-reels-android",
  watermark: "/blog/download-instagram-reels-without-watermark",
};

const TOPICS = Object.keys(EN_TOPIC_PATHS) as Topic[];

/**
 * hreflang map for one topic: the English page, the Hindi guide and every
 * localized guide that is a true translation of it, plus x-default.
 * This is the single source of truth for guide-level alternates.
 */
export function topicLanguages(topic: Topic): Record<string, string> {
  const en = EN_TOPIC_PATHS[topic];
  const hi = HINGLISH_GUIDES.find((g) => g.topic === topic);
  return {
    en,
    ...(hi ? { hi: `/hi/${hi.slug}` } : {}),
    ...Object.fromEntries(LOCALE_GUIDES.filter((g) => g.topic === topic).map((g) => [g.lang, `/${g.lang}/${g.slug}`])),
    "x-default": en,
  };
}

/** The hreflang cluster a path belongs to, or undefined if the page has no translations. */
export function hreflangFor(path: string): Record<string, string> | undefined {
  if (Object.values(HOME_LANGUAGES).includes(path)) return HOME_LANGUAGES;
  for (const topic of TOPICS) {
    const map = topicLanguages(topic);
    if (Object.values(map).includes(path)) return map;
  }
  return undefined;
}

/** Display name for a language code in "other languages" lists. */
export const LANGUAGE_NAMES: Record<string, string> = {
  en: "English", hi: "हिंदी", es: "Español", de: "Deutsch", ja: "日本語", fr: "Français",
  pt: "Português", ru: "Русский", it: "Italiano", nl: "Nederlands", pl: "Polski",
};
