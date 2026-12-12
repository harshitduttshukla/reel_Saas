# ReelSave SEO implementation report

Date: 2026-12-12 · Scope: the approved plan (`2026-12-12-seo-audit-plan.md`) plus the follow-up brief, **excluding** the colour, theme and visual-redesign sections, which you asked me to skip. Nothing is committed, pushed or deployed.

## 1. Summary

- **Hreflang fixed site-wide.** One module (`src/lib/hreflang.ts`) now builds every cluster. All 44 translated pages (11 homes plus 3 topics × 11 languages) declare complete, reciprocal, self-referencing alternates with an x-default. Before, the 27 locale guides pointed at English pages that didn't link back, Hindi was missing from the guide clusters, and `/hi/instagram-se-video…` conflicted with the homepage cluster.
- **Product claims corrected in all 11 languages:** quality, music and audio, embedded watermarks, rate limits, the Japanese "creators are never notified" (バレる) answer, and the "is it legal" answers. A test now fails if the overstated phrases come back.
- **P1 pages rewritten:** music article, Hinglish gallery guide, own-Reels article. The English homepage got new copy and contextual links. `/hi` keeps its title and description and now hands the gallery intent to the gallery guide.
- **P2 pages:** watermark article, `/ja` plus both Japanese guides, `/nl` plus the Dutch watermark guide, the German watermark guide plus `/de`, and the Portuguese watermark guide.
- **Contextual internal linking** through a server-only rich-text helper. No client JS was added and no dependencies.
- **Sitemap `lastModified`** now reflects the real change dates: 16 URLs at 2026-12-12, the rest at their launch date.
- **Tests:** 17/17 pass. The production build passes, the rendered-HTML crawl of all 53 URLs found 0 problems, the browser checks pass 49/49, and there is no performance regression.

## 2. Technical SEO fixes

| Fix | Files |
|---|---|
| `topicLanguages()` covers en, hi, 9 locales and x-default; `hreflangFor(path)` is used by every page type | `src/lib/hreflang.ts`, `(en)/[slug]`, `(en)/blog/[slug]`, `(hi)/hi/[slug]`, `locale-guide-page.tsx` |
| `enPath` replaced by `topic` on Hinglish guides; the wrong `instagram-se-video → /` relationship removed | `src/lib/hinglish-guides.ts` |
| English iPhone and Android guides and the watermark article now emit hreflang (they had none) | as above |
| A single list of the 53 indexable routes drives the sitemap and the tests | `src/lib/routes.ts`, `src/app/sitemap.ts` |
| Per-page `updated` dates (sitemap `lastModified`, and blog `dateModified` only where the content changed) | content files |
| Homepage `WebApplication` gains `offers` (price 0) and a description | `src/app/(en)/page.tsx` |
| FAQ and HowTo JSON-LD use link-free plain text | renderers via `stripLinks` |
| Robots, canonicals, redirects and the homepage cluster | unchanged (already correct) |

## 3. Before and after metadata (rendered HTML, production vs local build)

32 fields changed; every other title, description and H1 is identical. The homepage title stays **"Instagram Reels Downloader – Free, HD, No Watermark"** (Option A). With 56 impressions, 0 clicks and the homepage's target queries mostly sitting at positions 38–94, the evidence points to ranking position, not snippet wording. Option B would drop "No Watermark", which covers the largest English cluster (33 queries). Option C would put "With Audio" on the homepage, competing with the music article.

| Page | Field | Before (production) | After (local build) |
|---|---|---|---|
| `/` | Description | Free Instagram Reels downloader. Paste a Reel link to download Instagram Reels videos in original quality as MP4, with no watermark, no app and no login. | Download Instagram Reels as MP4 with available audio. Free online tool, no login or app required, and no additional watermark added by ReelSave. |
| `/hi/reel-gallery-me-kaise-save-kare` | Title | Instagram Reel Gallery me Kaise Save Kare? | Instagram Reel Gallery Me Kaise Save Kare? Music Ke Sath |
| `/hi/reel-gallery-me-kaise-save-kare` | Description | Instagram ka Save button reel ko gallery me nahi rakhta. Jaaniye reel ko phone ki Gallery me MP4 video ke roop me kaise save kare – Android aur iPhone dono par. | Instagram ki reels gallery me kaise save kare? Android aur iPhone par reel ko music ke sath phone gallery me save karne ka aasan tarika – free, bina app. |
| `/hi/reel-gallery-me-kaise-save-kare` | H1 | Instagram Reel Gallery me Kaise Save Kare? | Instagram Reel Gallery Me Kaise Save Kare? |
| `/ja` | Title | インスタ リール 保存・ダウンロード｜無料・高画質・ロゴなし | インスタのリール保存方法｜無料・ロゴなしでダウンロード（iPhone・Android） |
| `/ja` | Description | インスタのリール動画を無料で保存。リンクを貼るだけでMP4・高画質・音声付き・透かしなしでダウンロード。アプリ不要・ログイン不要。 | インスタのリール保存方法をわかりやすく解説。リンクを貼るだけでMP4として保存でき、iPhoneはカメラロール、Androidはギャラリーへ。無料・アプリ不要・ログイン不要。 |
| `/ja` | H1 | インスタ リール 保存・ダウンロード | インスタ リールの保存方法 |
| `/es/descargar-reels-sin-marca-de-agua` | Description | Cómo descargar Reels de Instagram sin marca de agua ni logo, en calidad original y con audio. Gratis y sin app. | Cómo descargar Reels de Instagram sin la marca de agua que añade Instagram, con audio y sin recomprimir. Gratis y sin app. |
| `/de/instagram-reels-ohne-wasserzeichen` | Title | Instagram Reels Ohne Wasserzeichen Herunterladen | Instagram Reels & Videos ohne Wasserzeichen herunterladen |
| `/de/instagram-reels-ohne-wasserzeichen` | Description | Instagram Reels ohne Wasserzeichen und Logo herunterladen – in Originalqualität mit Ton. Kostenlos und ohne App. | Instagram Reels und Videos ohne das Wasserzeichen herunterladen, das Instagram beim eigenen Download einblendet – mit Ton, ohne Neukomprimierung. Kostenlos, ohne App. |
| `/de/instagram-reels-ohne-wasserzeichen` | H1 | Instagram Reels Ohne Wasserzeichen Herunterladen | Instagram Reels & Videos ohne Wasserzeichen herunterladen |
| `/ja/insta-reel-hozon-iphone` | Title | iPhoneでインスタのリールを保存する方法（写真アプリに保存） | iPhoneでインスタのリール・動画をカメラロールに保存する方法 |
| `/ja/insta-reel-hozon-iphone` | Description | iPhoneでインスタのリール動画を写真アプリに保存する手順。無料・音声付き・アプリ不要。 | iPhoneでインスタのリール（動画）をカメラロール（写真アプリ）に保存する手順。Safariだけで保存でき、アプリ不要・無料。音が入らないときの確認方法も。 |
| `/ja/insta-reel-hozon-iphone` | H1 | iPhoneでインスタのリールを保存する方法（写真アプリに保存） | iPhoneでインスタのリール・動画をカメラロールに保存する方法 |
| `/ja/insta-reel-hozon-sukashi-nashi` | Description | インスタのリールをロゴ・ユーザー名の透かしなしで、元の画質・音声付きで保存する方法。無料・アプリ不要。 | インスタのリールを、Instagram標準の保存で入るロゴ・ユーザー名なしで保存する方法。音声付き・再圧縮なし・無料・アプリ不要。 |
| `/fr/telecharger-reels-sans-filigrane` | Description | Téléchargez les Reels Instagram sans filigrane ni logo, en qualité d’origine avec le son. Gratuit, sans appli. | Téléchargez les Reels Instagram sans le filigrane ajouté par Instagram, avec le son et sans recompression. Gratuit, sans appli. |
| `/pt/baixar-reels-sem-marca-dagua` | Description | Como baixar Reels do Instagram sem marca d'água nem logo, em qualidade original e com áudio. Grátis e sem app. | Como baixar Reels do Instagram sem a marca d'água que o próprio Instagram coloca: com áudio, sem recompressão e direto no celular. Grátis e sem app. |
| `/ru/skachat-rils-bez-vodyanogo-znaka` | Title | Скачать Рилс без Водяного Знака (Оригинальное Качество) | Скачать Рилс без Водяного Знака (Со Звуком) |
| `/ru/skachat-rils-bez-vodyanogo-znaka` | Description | Как скачать Reels из Instagram без водяного знака и логотипа, в оригинальном качестве со звуком. Бесплатно. | Как скачать Reels из Instagram без водяного знака, который добавляет Instagram: со звуком и без пересжатия. Бесплатно. |
| `/ru/skachat-rils-bez-vodyanogo-znaka` | H1 | Скачать Рилс без Водяного Знака (Оригинальное Качество) | Скачать Рилс без Водяного Знака (Со Звуком) |
| `/it/scaricare-reel-senza-filigrana` | Description | Come scaricare i Reel di Instagram senza filigrana né logo, in qualità originale con audio. Gratis e senza app. | Come scaricare i Reel di Instagram senza la filigrana aggiunta da Instagram, con audio e senza ricompressione. Gratis e senza app. |
| `/nl/instagram-reels-downloaden-zonder-watermerk` | Title | Instagram Reels Downloaden Zonder Watermerk | Instagram Reel downloaden zonder watermerk |
| `/nl/instagram-reels-downloaden-zonder-watermerk` | Description | Download Instagram Reels zonder watermerk of logo, in originele kwaliteit met geluid. Gratis en zonder app. | Instagram Reel downloaden zonder het watermerk dat Instagram zelf toevoegt: met geluid, zonder hercompressie en direct op je telefoon. Gratis en zonder app. |
| `/nl/instagram-reels-downloaden-zonder-watermerk` | H1 | Instagram Reels Downloaden Zonder Watermerk | Instagram Reel downloaden zonder watermerk |
| `/pl/pobierz-rolki-bez-znaku-wodnego` | Description | Jak pobrać rolki z Instagrama bez znaku wodnego i logo, w oryginalnej jakości z dźwiękiem. Za darmo, bez aplikacji. | Jak pobrać rolki z Instagrama bez znaku wodnego dodawanego przez Instagram, z dźwiękiem i bez ponownej kompresji. Za darmo, bez aplikacji. |
| `/blog/download-instagram-reels-without-watermark` | Description | Instagram's built-in download adds a watermark. Here's how to save Reels as a clean MP4 without a watermark, in original quality, on any device. | Instagram's own download adds its logo and the creator's username. Here's how to save a Reel as an MP4 without that watermark, with audio, on any device. |
| `/blog/save-instagram-reels-with-music` | Title | Save Instagram Reels With Music & Audio \| ReelSave | How to Save Instagram Reels to Gallery With Music \| ReelSave |
| `/blog/save-instagram-reels-with-music` | Description | Saving a Reel to Instagram's Saved folder doesn't keep it on your phone. Learn how to download Instagram Reels with the music and audio included. | Learn how to save Instagram Reels to your gallery with music on Android, iPhone or laptop, and what to do if a downloaded Reel has no sound. |
| `/blog/save-instagram-reels-with-music` | H1 | How to Save Instagram Reels With Music (Audio Included) | How to Save Instagram Reels With Music to Your Gallery |
| `/blog/download-your-own-instagram-reels` | Title | Download & Back Up Your Own Instagram Reels \| ReelSave | Download Your Own Instagram Reels With Music \| ReelSave |
| `/blog/download-your-own-instagram-reels` | Description | Back up your own Instagram Reels: save drafts before posting, download posted Reels without a watermark, or export all your data from Instagram. | Download your own Instagram Reels with the original audio: save before posting, download published Reels, or back up everything with Instagram's data export. |
| `/blog/download-your-own-instagram-reels` | H1 | How to Download Your Own Instagram Reels (Backup Guide) | How to Download Your Own Instagram Reels With Music |

## 4. Content changes by page

| Page | What changed |
|---|---|
| `/blog/save-instagram-reels-with-music` | Direct answer in the intro; 11 sections: can you, gallery steps, Android, iPhone (Files → Photos), laptop, Save vs download, no-sound checklist, restricted music, no MP3, file locations, own Reels and Hindi links; 6 FAQs; a no-JS table of contents; 9 contextual links |
| `/hi/reel-gallery-me-kaise-save-kare` | Hinglish direct-answer intro; the 7 requested sections plus screen recording; 6 FAQs; links to the Hindi Android and iPhone guides and the English music article |
| `/blog/download-your-own-instagram-reels` | Direct answer; published Reels, before posting, original vs licensed audio, data export, editing, repurposing, own vs others; 4 FAQs. Instagram menu paths are described as "in recent versions" with a search fallback, because I couldn't verify them in the app. |
| `/` | Hero sentence; a trust row (Free, No login, No app, No watermark added by ReelSave); About rewritten into 9 short sections with 7 contextual links; FAQ accuracy plus a new music FAQ; feature-card wording |
| `/hi` | Accuracy (method note, audio section, quality FAQ, why list); the gallery section is now a short summary linking to the gallery guide; the gallery keyword is removed from meta keywords; title and description untouched |
| `/blog/download-instagram-reels-without-watermark` | Native vs ReelSave, own watermark, embedded watermarks stay, quality and audio honesty, Android and iPhone saving, responsible use; 4 FAQs |
| `/ja` | Title and H1 around 保存方法 (高画質 dropped from the title until it's verified); sections for カメラロール, 画質, and 音が入らない; バレる FAQ rewritten; links to all 3 Japanese guides |
| `/ja/insta-reel-hozon-iphone`, `/ja/insta-reel-hozon-sukashi-nashi` | カメラロール and インスタ動画 wording, a "not shown in camera roll" tip, a "/reel/ only" FAQ, an embedded-watermark tip |
| `/nl`, `/nl/…-zonder-watermerk` | "Reel opslaan op je telefoon" section; singular "Instagram Reel downloaden zonder watermerk" title and H1; embedded watermark and phone-saving tips |
| `/de`, `/de/instagram-reels-ohne-wasserzeichen` | "Reels & Videos ohne Wasserzeichen" title; "Instagram Video" explanation, quality and audio, embedded watermark, phone guide links; `/de` tagline no longer says "HD" |
| `/pt/baixar-reels-sem-marca-dagua` | Native vs ReelSave, embedded watermark, audio and quality, phone saving, a mobile FAQ |
| Other 6 languages | FAQ accuracy (audio, quality, legality), watermark guide descriptions, and the Russian watermark guide title "(Оригинальное Качество)" changed to "(Со Звуком)" |
| Hinglish iPhone, Android, video and watermark guides | Accuracy fixes plus contextual links to the gallery guide |

**Native-speaker review recommended:** Japanese, German, Dutch and Portuguese (rewritten), plus the one-line FAQ fixes in Spanish, French, Russian, Italian and Polish.

## 5. Internal linking

- Content strings support `[label](/path)`, rendered by `src/components/rich-text.tsx`. It's a server component that only accepts same-site paths; a test proves external and `javascript:` links are rejected.
- 40+ new contextual links. The test checks that every inline link target is one of the 53 indexable URLs and that no page links to itself.
- English guides, Hindi guides and the watermark article now show an "Other languages" list (crawlable `<a hreflang>`).
- The footer and related-guide blocks are unchanged, so no link was removed. The crawl found **0 orphan pages and 0 broken links**.

## 6. Hreflang test results (`tests/hreflang.test.ts`)

All 8 tests pass: 53 unique URLs; valid codes and existing targets; self-reference; full reciprocity (each alternate declares the identical cluster); x-default = English; one URL per language per cluster; no URL in two clusters; non-translations (music, own-Reels, Hindi gallery, Hindi video, PC guide, legal) have no hreflang; all 11 languages in each topic cluster. The rendered-HTML crawl re-checked reciprocity on the built pages: 44 pages, 0 problems.

## 7. UI, accessibility and design tokens

No colour, theme, font or layout redesign, at your request. **No new design tokens.** Accessibility-only changes:
- "Step N" labels changed from `slate-400` to `slate-500`, fixing the only Lighthouse accessibility failure (homepage 96 → 100)
- visible `:focus-visible` outline on links, buttons and summaries, in the existing brand colour
- `prefers-reduced-motion` support
- a screen-reader "Processing…" announcement and `aria-busy` on the downloader
- `role="status"` on "Download started"

## 8. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ pass |
| `npm test` | ✅ 17/17 (8 hreflang, 5 content, 4 existing) |
| `next build` | ✅ pass, 53 static pages, shared JS unchanged at 103 kB |
| `next lint` | ⚠️ **Not run.** The project has no ESLint config or dependency, and setup would add packages. |
| Rendered crawl of all 53 URLs | ✅ 200s, self-canonicals, no noindex, unique titles and descriptions, exactly one H1 each, valid JSON-LD, no leaked link markup, reciprocal hreflang, 0 broken links, 0 orphans |
| Sitemap / robots | ✅ 53 URLs / unchanged rules |
| Horizontal overflow at 320, 375, 390, 430, 768 and 1366 px on 7 key pages | ✅ 42/42 |
| Downloader above the fold at 375×667 | ✅ (input bottom at 345 px) |
| Invalid URL → error and `aria-invalid` | ✅ |
| Paste auto-starts the check | ✅ |
| Unavailable Reel → natural-language error (real yt-dlp call) | ✅ |
| Keyboard focus visible | ✅ |
| **Preview and actual download with authorized media** | ❌ **Not run.** No authorized test Reel was available. Please send one of your own public Reel links. |

## 9. Performance (Lighthouse mobile, lab data; real-user INP not measurable)

Same machine, original build vs new build, median of 2 runs:

| Page | LCP before → after | TBT | CLS | Weight |
|---|---|---|---|---|
| `/` | 2.09 → 2.00 s | 0 → 0 ms | 0 | 161 → 163 KiB |
| music | 1.85 → 2.00 s | 0 → 0 | 0 | 163 → 170 KiB (≈3× more content) |
| `/hi` | 2.09 → 1.85 s | 0 → 0 | 0 | 160 → 161 KiB |
| Hindi gallery | 1.93 → 1.85 s | 0 → 0 | 0 | 164 → 168 KiB |
| `/ja` | 1.94 → 1.86 s | 13 → 0 | 0 | 151 → 153 KiB |

Production baseline (Vercel CDN): Performance 100 and SEO 100 on all five pages; accessibility 96 on `/` and 100 elsewhere. After: accessibility 100 on all five pages.

## 10. Remaining risks and limitations

1. **"HD" in titles in 10 languages is unverified.** The downloader takes yt-dlp `b[ext=mp4]/b`. The body copy no longer promises a resolution, but the titles still say "HD". Send one of your own Reel links and I'll check the actual resolution; if it's often below 720p, the titles should drop "HD".
2. **yt-dlp provider and Instagram's Terms of Use** (the code's own comment says "personal testing only, not for a public service"). This is an unresolved business and compliance risk, outside this scope.
3. Query → page mappings are still **proposed**. The 7-day page data confirms visibility, not which query each page ranked for.
4. Instagram menu paths (Reels editor save, Archiving and downloading, Download your information) are written with hedges, because I couldn't verify them in the app.
5. The non-English copy needs native review (see §4).
6. Lint isn't configured.
7. Preview deployments: verify once in Google with `site:vercel.app reelsave`. Vercel sends `X-Robots-Tag: noindex` on preview URLs by default.
8. Monetization readiness: no ads, analytics or placeholders were added. The layout has a natural slot below the How-To section, but nothing was built for it.

## 11. Deployment readiness

Ready to deploy once you approve, after these three steps:
1. Review the diff (19 modified files, 6 new).
2. Optionally get a native check of the JA, DE, NL and PT copy.
3. Run one real download with your own Reel.

After deploying, submit the sitemap again and use **Request Indexing** in Search Console for: `/`, `/blog/save-instagram-reels-with-music`, `/hi/reel-gallery-me-kaise-save-kare`, `/blog/download-your-own-instagram-reels`, `/ja`, `/ja/insta-reel-hozon-iphone`, `/nl/instagram-reels-downloaden-zonder-watermerk`, `/de/instagram-reels-ohne-wasserzeichen`. Write the deploy date down as the measurement start.

## 12. Search Console monitoring plan

- **Baselines.** 28 days (11/22–12/10): 6 clicks, 319 impressions, 1.9% CTR, position 43.1. 7-day page table as supplied: `/` 56 impressions, music 43, Hindi gallery 31, `/hi` 13 at 7.69% CTR, own-Reels 10, `/nl` 8, `/ja/…iphone` 8, `/de/…wasserzeichen` 7, `/ja` 6. These two periods are not combined.
- **Checkpoints:** day 7, 14, 28, 60 and 90 after deployment. Compare like with like: 7 days against the supplied 7-day table, 28 days against the 28-day baseline.
- **Track:** clicks, impressions, CTR and position per page (priority list above), per keyword cluster A–K (the audit appendix), queries in the top 10 and top 20, the `/hi/`, `/ja/`, `/nl/`, `/de/` and `/pt/` folders, countries and devices.
- **Rules:** judge results at 28 days or later; don't change titles again before then; with these impression counts, a ±10 position swing on a single query is noise.
