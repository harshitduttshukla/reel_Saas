# ReelSave SEO audit and implementation plan (pre-approval)

Date: 2026-12-12 · Origin: https://reelsave.vrumo.in · Source data: GSC export, 131 queries, last 28 days (11/22–12/10/2026)

Status: **audit only. No code has been changed.** Everything in sections 6–12 is a proposal waiting for approval.

---

## 0. Summary

- **Site health is good.** All 53 sitemap URLs return 200, canonicals are self-referencing, there are no stray `noindex` tags, `/api/` is disallowed, and the trailing-slash and http→https redirects are single-hop 308s. The note that "sitemap.xml and robots.txt could not be retrieved" did not reproduce: both return 200 to a Googlebot user agent.
- **The one real P0 is hreflang.** Topic clusters are not reciprocal: the English device guides and the English watermark article emit **no** hreflang, the Hindi guides are missing from the topic clusters, and one Hindi guide declares the English homepage as its equivalent, which conflicts with `/hi`. Google ignores alternates that are not reciprocal, so most of the guide-level hreflang currently has no effect.
- **Some claims overstate what the code does.** The downloader takes yt-dlp format `b[ext=mp4]/b`, which is the best *single progressive MP4 that already has audio in it*. That is not always Instagram's highest resolution. "Original quality", "720p or 1080p" and "always includes music" need softening.
- **Keyword opportunity is small but well concentrated.** Visible queries account for 212 of 319 impressions; the remaining 107 are anonymized. The only clusters with top-10 positions are English "save with music" (pos 6–11), Hinglish gallery (5.5 / 10.5) and own-Reels-with-music (8.7). That matches your P1 list.
- **About 16 impressions come from queries for another site.** `reelsave.app/audio` and its variants are navigational searches for a different domain's MP3 tool. They are excluded from the implementation.
- **No page-level GSC data was supplied,** so every keyword→URL assignment below is a **proposed mapping**, not a confirmed ranking URL.

---

## 1. Route inventory (verified in code and on production)

| Group | Count | URLs | Source |
|---|--:|---|---|
| EN homepage | 1 | `/` | `src/app/(en)/page.tsx` |
| EN device guides | 3 | `/download-instagram-reels-iphone`, `-android`, `-pc` | `src/lib/guides.ts` → `(en)/[slug]` |
| EN blog | 1 + 4 | `/blog`, `/blog/download-instagram-reels-without-watermark`, `/blog/save-instagram-reels-with-music`, `/blog/why-cant-i-download-instagram-reels`, `/blog/download-your-own-instagram-reels` | `src/lib/blog.ts` |
| Hindi home | 1 | `/hi` | `src/app/(hi)/hi/page.tsx` |
| Hinglish guides | 5 | `/hi/iphone-me-reel-kaise-download-kare`, `/hi/reel-gallery-me-kaise-save-kare`, `/hi/android-me-reel-kaise-download-kare`, `/hi/bina-watermark-reel-kaise-download-kare`, `/hi/instagram-se-video-kaise-download-kare` | `src/lib/hinglish-guides.ts` |
| Locale homes | 9 | `/es /de /ja /fr /pt /ru /it /nl /pl` | `src/lib/locales.ts` + `components/locale-page.tsx` |
| Locale guides | 27 | 9 langs × {iphone, android, watermark} | `src/lib/locale-guides.ts` |
| Legal | 2 | `/privacy`, `/terms` | |
| **Indexable total** | **53** | matches the live sitemap (53 `<loc>`) | `src/app/sitemap.ts` |
| Non-indexable | n/a | `/api/instagram/inspect`, `/api/instagram/download` (robots-disallowed), `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/icon.svg`, `/apple-icon` | |

All of these are statically generated (`generateStaticParams` with `dynamicParams = false`), so unknown slugs return a real 404, not a soft 404. There are 11 language root layouts, each setting its own `<html lang>`.

## 2. Current SEO audit (on-page)

| Page | Title (rendered) | H1 | Notes |
|---|---|---|---|
| `/` | Instagram Reels Downloader – Free, HD, No Watermark | Instagram Reels Downloader | Downloader is above the fold ✓. Blog links are bare titles in the guides block, with no contextual links. |
| `/blog/save-instagram-reels-with-music` | Save Instagram Reels With Music & Audio \| ReelSave | How to Save Instagram Reels With Music (Audio Included) | Thin: 4 sections, no FAQ, no device or gallery steps, no laptop section. Step 3 says the MP4 "includes the original soundtrack" with no caveat. |
| `/blog/download-your-own-instagram-reels` | Download & Back Up Your Own Instagram Reels \| ReelSave | How to Download Your Own Instagram Reels (Backup Guide) | No music or licensing section, no FAQ, no link to the music article. |
| `/blog/download-instagram-reels-without-watermark` | Download Instagram Reels Without Watermark \| ReelSave | …(2026 Guide) | States "usually 720p or 1080p" and "same file Instagram serves". See accuracy findings. |
| `/hi/reel-gallery-me-kaise-save-kare` | Instagram Reel Gallery me Kaise Save Kare? (no brand) | same | 3 sections, 3 FAQs. Nothing on music, iPhone Photos detail, "Save vs download", or no-sound fixes. |
| `/ja` | インスタ リール 保存・ダウンロード｜無料・高画質・ロゴなし | インスタ リール 保存・ダウンロード | The バレる FAQ guarantees "通知されることはありません". 「保存方法」 appears only in meta keywords. |

Heading hierarchy is correct everywhere (one H1, then H2 and H3). All SEO text is server-rendered; only the `Downloader` component is client-side.

### Accuracy and trust findings (§18)

| Claim | Where | Verdict | Proposed fix |
|---|---|---|---|
| No database / links and videos not stored | homepage, FAQ, privacy | ✅ True. The rate limiter keeps hashed IPs in memory for 60 seconds and the video is streamed through without being written. | none |
| No analytics, cookies or ad pixels | homepage, privacy | ✅ True. There is no analytics, gtag or pixel code in `src/`. | none |
| No login, public Reels only, private Reels never accessed | many | ✅ True. yt-dlp runs without cookies, and private Reels map to `PRIVATE_OR_INACCESSIBLE`. | none |
| No download limit, with a short rate limit | FAQ | ✅ True (20 requests/min per instance). | none |
| No watermark added by ReelSave | many | ✅ True. Keep it worded as "added by ReelSave". | none |
| "Original quality / original resolution / not re-compressed" | FAQ, About, watermark article, `SITE_DESCRIPTION` | ⚠️ Partly true. "Not re-compressed" holds. But `-f b[ext=mp4]/b` picks the best progressive MP4 that has audio, and Instagram often serves higher resolutions only as separate video and audio streams. | Use "the MP4 with audio that Instagram serves, not re-compressed; resolution depends on the upload (often 720p)". **Verify with authorized test Reels first.** |
| "Usually 720p or 1080p" | watermark article (EN), Hinglish watermark guide | ⚠️ Unverified | Change to the honest wording above. No 1080p or 4K promise. |
| Downloads always contain music | music article, Hinglish FAQs ("Haan"), locale "with audio" sections | ⚠️ Overstated. The file contains whatever audio Instagram serves, and licensed tracks can be muted or removed. | Add the caveat: "if Instagram serves the Reel with its audio, the file has it; muted or removed songs can't be restored". |
| JA: 「通知されることはありません」 | `/ja` FAQ, JA watermark guide FAQ | ⚠️ Absolute guarantee | Change to: ReelSave doesn't log in to Instagram and sends no notification, but we can't guarantee Instagram's own features. |
| Not affiliated with Instagram or Meta | footer, privacy section | ✅ present | none |

> ⚠️ **Not an SEO item, but it matters:** the yt-dlp provider's own comment says *"Scraping-based retrieval may conflict with Instagram's Terms of Use: use for personal testing only, not for a public service."* If production runs `MEDIA_PROVIDER=yt_dlp`, that is a business and ToS risk, and it is worth deciding on before you invest in growth or ads. This plan does not touch it.

## 3. Keyword clusters (all 131 queries)

Position is impression-weighted. The full per-keyword table is in the **Appendix**.

| Cluster | Queries | Clicks | Impr. | Avg pos | Target page | Priority |
|---|--:|--:|--:|--:|---|---|
| A. EN "save Reels with music / to gallery" | 15 | 1 | 26 | 25.3 (best 6.0) | `/blog/save-instagram-reels-with-music` | **P1** |
| B. EN own Reels | 3 | 0 | 5 | 34.0 (best 8.7) | `/blog/download-your-own-instagram-reels` | **P1** |
| C. Hinglish gallery | 2 | 0 | 4 | 8.0 | `/hi/reel-gallery-me-kaise-save-kare` | **P1** |
| D. EN generic downloader / free / save / saver | 26 | 0 | 38 | 66.5 | `/` | P1 (copy) |
| D. EN HD / 1080p | 5 | 0 | 8 | 61.2 | `/` | P2 |
| D. Ambiguous: "save from…" (SaveFrom brand?), "save net", "real save" | 5 | 0 | 8 | 50+ | `/` | P3 |
| E. EN "without watermark / no logo" | 33 | 0 | 45 | 84.7 | `/` primary, watermark article supporting | P2 |
| G. JA リール保存 / 保存方法 / カメラロール / 高画質 / バレる | 11 | 0 | 29 | 46.9 | `/ja`, `/ja/insta-reel-hozon-iphone` | P2 |
| I. DE ohne Wasserzeichen | 7 | 0 | 8 | 56.2 | `/de/instagram-reels-ohne-wasserzeichen` | P2 |
| J. NL zonder watermerk / downloaden / opslaan | 6 | 0 | 9 | 30.4 | `/nl/…-zonder-watermerk`, `/nl` | P2 |
| K. PT sem marca d'água | 2 | 0 | 3 | 66.7 | `/pt/baixar-reels-sem-marca-dagua` | P2 |
| Y. JA photo / Live (unsupported) | 3 | 0 | 3 | 39.3 | n/a | Excluded |
| Z. Brand / competitor / irrelevant | 13 | 0 | 26 | n/a | n/a | Excluded |

### §12 Branded and irrelevant queries

| Query | Classification | Decision |
|---|---|---|
| reelsave.i0 (9 impr, pos 6.2) | Typo of `reelsave.io`, another domain. We rank because of the shared name. | Exclude; track only. |
| reelsave.app audio, reelsave app audio(+ download / youtube / add audio), reels save.app/audio, reelsave.app/aud, reel save app/audio, reelsave. app/audio song | Navigational searches for **reelsave.app's audio (MP3) tool**, a competitor domain, with an unsupported intent | Exclude. Don't target, and don't add MP3 extraction. |
| reelsave audio video, reel save audio video instagram | Probably the same competitor; possibly generic | The second is mapped to the music article only as a side effect. No action. |
| rail seva audio | Voice-search or transliteration error of "reelsave audio" | Exclude. |
| reelsave jo | Unclear | Exclude. |
| save from reels / save from instagram reels (hd, video) | Possibly the **SaveFrom.net** brand | Homepage covers it generically. No brand targeting. |
| インスタ 写真 保存 iphone, インスタ 画像保存 iphone, インスタライブ 保存 url | Photo and Live intents the site doesn't support | Exclude. |

Strategic note: the "ReelSave" name is shared with at least two other domains (`.app`, `.io`). Brand impressions will keep mixing. Consistent "ReelSave (reelsave.vrumo.in)" branding helps disambiguate, but it is not something to fix with SEO tricks.

## 4. Existing ranking URLs

**Not available.** The CSV has no page dimension. To confirm the ranking URLs, either:
- in GSC → Performance → filter *Query = X* → **Pages** tab (worth doing for the ~10 P1 queries), or
- connect the Search Console connector (Windsor `searchconsole`), and I'll pull query × page directly.

Until then, the mappings are proposals. The most uncertain are the watermark queries (homepage or article?) and the Hinglish gallery queries (`/hi` or `/hi/reel-gallery-…`).

## 5. Cannibalization analysis

| Overlap | Risk | Resolution |
|---|---|---|
| `/hi` section "Reel gallery me kaise save kare?" + `/hi` meta keyword vs `/hi/reel-gallery-me-kaise-save-kare` | **Medium.** Both target the gallery intent, and positions 5.5 and 10.5 may come from different URLs. | Cut the `/hi` section to a 2-line summary with a contextual link to the gallery page and remove that keyword from `/hi` metadata. The gallery page becomes the clear owner. |
| `/hi/instagram-se-video-kaise-download-kare` title "(Reels Video Gallery me)" | Low | Keep. The intent is "Instagram video download", not gallery. Add a link to the gallery page. |
| Watermark queries: `/` (title has "No Watermark") vs `/blog/…without-watermark` | **Medium.** Transactional queries ("downloader without watermark") usually rank tool pages. | `/` owns the transactional "downloader … without watermark" queries. The article takes the informational angle (why the watermark is there, native vs ReelSave, responsible use) and links to `/`. Don't put "Downloader" in the article title. |
| Music article vs own-Reels article ("download your own reels … with music") | Low if kept distinct | Music article covers any Reel with audio. Own-Reels covers creator content, drafts, licensed audio and backups. They cross-link once each. |
| EN music article vs Hinglish gallery page | None | Different language and audience. Link EN→HI once ("हिंदी में पढ़ें"). |
| `/ja` vs `/ja/insta-reel-hozon-iphone` (カメラロール) | Low | `/ja` owns 保存方法 and リール保存. The iPhone guide owns カメラロール and iPhone. `/ja` gets a short カメラロール H2 that links to it. |

## 6. Page-by-page plan

### P1-a `/blog/save-instagram-reels-with-music` (primary P1)
Keep the URL, the slug, the downloader position (below the intro) and the existing four sections, which get rewritten and expanded. Proposed order:
1. **Intro with a direct answer (2–3 sentences):** "Yes. Copy the Reel link, paste it into ReelSave and tap Download Video. The MP4 saves to your phone with the audio Instagram serves for that Reel. Then find it in Gallery (Android) or move it to Photos (iPhone)."
2. *(Downloader, unchanged)*
3. H2 **Can you save Instagram Reels with music?** Short answer plus the caveat about muted or removed licensed audio.
4. H2 **How to save Instagram Reels to your gallery with music.** Numbered, device-neutral steps.
5. H2 **On Android.** Steps, Downloads → Gallery/Google Photos, link to the Android guide.
6. H2 **On iPhone.** Files › Downloads → Share › Save Video → Photos, link to the iPhone guide.
7. H2 **On a laptop or PC.** Steps, link to the PC guide.
8. H2 **Instagram's Save (bookmark) vs downloading a video file.** Existing content, tightened.
9. H2 **Why a downloaded Reel sometimes has no sound.** Phone on silent or media volume, licensed track muted by Instagram, original audio removed, screen recording, player codec. Each with a fix.
10. H2 **What if the music is unavailable or restricted?** The file can't contain audio Instagram doesn't serve, and we don't restore removed tracks.
11. H2 **Can ReelSave download only the audio or MP3?** No; it saves the full video with audio. Existing advice to find the song via the audio page is kept.
12. H2 **Where to find downloaded Reels.** Compact Android / iPhone / Windows / Mac list.
13. H2 **Downloading your own Reels?** One-line contextual link to the own-Reels article. Plus a "हिंदी में पढ़ें" link to the Hinglish gallery guide.
14. **FAQ (new, 5–6 Qs from real queries):** "Can you save Instagram videos with music?", "How do I save an Instagram Reel with music to my gallery?", "Why is there no sound in my downloaded Reel?", "Does it work on iPhone?", "Can I download Instagram Reels with music on a laptop?", "Is it free?" Each maps to `FAQPage` JSON-LD, which only describes visible content.

`updated` moves to the implementation date, because this is a substantive rewrite. `readMinutes` gets recalculated.

### P1-b `/hi/reel-gallery-me-kaise-save-kare`
Keep the Hinglish register; add no Devanagari beyond what the site already uses. Add:
- An intro direct answer: "Instagram ki reels gallery me save karne ke liye reel ka link copy karein, ReelSave me paste karein aur Download Video dabayein…"
- H2 **Instagram ki reels gallery me kaise save kare?** (exact query phrasing, once)
- H2 **Instagram Reel music ke sath gallery me kaise save kare?** (with the honest audio caveat)
- H2 **Android phone me Instagram Reel kaise save kare?** → link to the Hindi Android guide
- H2 **iPhone me Instagram Reel Photos app me kaise save kare?** → link to the Hindi iPhone guide
- The existing "Save button vs Gallery" section stays.
- H2 **Download ki hui Reel gallery me nahi dikh rahi to kya kare?** (merges the existing Android section and adds iPhone)
- H2 **Reel download hone ke baad music nahi aa raha to kya kare?**
- The existing screen-recording section stays.
- FAQs grow from 3 to 6. One contextual link to the EN music article ("Read in English").
- **Inbound links:** `/hi` gallery section, Hindi Android and iPhone guide bodies, `/hi/instagram-se-video…` body.
- `html lang`: keep `hi`. Google's hreflang has no script subtag support, and `hi-Latn` on `<html>` would give no SEO benefit while splitting the language-layout logic. No change recommended.

### P1-c `/blog/download-your-own-instagram-reels`
Keep the 3 methods and add:
- An intro direct answer ("Yes, you can download your own Reels…").
- H2 **How to download your own published Reel** (existing Method 2, expanded)
- H2 **Save your own Reel before publishing** (existing Method 1, with a note that the option's location can vary by app version)
- H2 **Download your own Reel with its original audio.** Your own voice or original sound comes through. Instagram may exclude **licensed library music** from saved or exported copies, so we make no guarantee.
- H2 **Back up many Reels at once: Instagram data export** (existing Method 3; the menu path gets re-checked before publishing)
- H2 **Saving Reels for future editing** (keep raw clips and project files, and note the limits of downloaded copies)
- H2 **Your own Reels vs other creators' Reels** (permission, credit)
- A contextual link to the music article, plus a FAQ (3–4 Qs: "Can I download my own reel?", "How do I download my own reel with music?", …).

> I can't open the current Instagram app to verify interface steps. I'll word the steps by function ("the download icon in the editor's top bar") rather than exact pixel positions, and mark them for you to spot-check on a phone.

### P1-d Homepage `/`
No redesign and no text above the downloader. Changes:
- **Title: keep** "Instagram Reels Downloader – Free, HD, No Watermark". It already covers the largest EN non-brand cluster (watermark, 33 queries) plus free and HD. The suggested "…Free HD Video With Audio | ReelSave" would drop "No Watermark" in favour of "With Audio", and audio queries belong to the music article. The data doesn't justify the churn. "HD" stays only if test downloads confirm 720p or better is typical.
- **Description:** fix the accuracy problem. Proposed: "Free Instagram Reels downloader. Paste a Reel link to save it as an MP4 with audio, as Instagram serves it. No watermark added, no app, no login." (~145 chars)
- **`AboutSection` → "Free Instagram Reels Downloader Online":** keep and expand with short H3s: *Download Instagram Reels with audio* (→ music article), *Video quality* (honest), *Save Reels to your phone gallery* (→ Android and iPhone guides, Hindi gallery guide), *No watermark added by ReelSave* (→ watermark article), *Works in your browser: no app to install*, *Back up your own Reels* (→ own-Reels article). Anchors are natural phrases, not exact-match strings.
- **FAQ:** fix "What quality…" and "Are the downloads watermark-free?". Add "Does the downloaded Reel include music?" and "Can I save a Reel to my gallery?". This stays consistent with `FAQPage` JSON-LD.
- Feature card "No watermark added": "in original quality" becomes the honest wording.
- **Generic keywords** ("reel saver", "save reels", "free reel downloader online") are covered by one natural sentence in About, not a keyword list.

### P2 `/blog/download-instagram-reels-without-watermark`
- Title and H1 unchanged.
- Rewrite "Is the quality the same?" with honest resolution wording.
- Add H2s: **Instagram's download vs ReelSave** (a short comparison list), **Does ReelSave add its own watermark?** (no), **What if the watermark is part of the video itself?** (it stays; ReelSave doesn't remove burned-in marks), **Is the audio included?** (caveat), **Save it on Android or iPhone** (links to the guides), **Downloading your own content** (→ own-Reels).
- Contextual link to `/` as the tool. FAQ grows from 2 to 4.

### P2 Japanese (`/ja`, JA guides). Native-speaker review is recommended before deploying.
- `/ja` title: 「インスタのリール保存方法｜無料・高画質・ロゴなしでダウンロード」. It brings in 保存方法 (top impression query) and リール保存 while keeping 高画質 and ロゴなし. 高画質 is conditional on the quality check.
- `/ja` H1: 「インスタ リールの保存方法」, with the tagline unchanged. `stepsTitle`: 「リールの保存方法（4ステップ）」.
- New sections: 「カメラロールに保存する方法」 (→ iPhone guide), 「画質について（高画質で保存できる？）」 (honest), 「音声が入らない場合」.
- バレる FAQ rewritten as described in §2. The same fix goes into the JA watermark guide FAQ.
- JA iPhone guide: add インスタ動画 phrasing ("インスタの動画（リール）をiPhoneに保存") in the intro and one FAQ.

### P2 German, Dutch, Portuguese (light touch, using the queries' own phrasing)
- **DE** watermark guide: title becomes "Instagram Reels & Videos ohne Wasserzeichen herunterladen" (57). Add an H2 "Instagram Video ohne Wasserzeichen herunterladen" explaining that Instagram videos are Reels. `/de` tagline: "Instagram Reel Downloader ohne Wasserzeichen – HD mit Ton".
- **NL** watermark guide: H1 and title "Instagram Reel downloaden zonder watermerk" (singular, matching the pos-19.5 query). `/nl` gets an H2 "Reel opslaan op je telefoon" that links to the NL iPhone and Android guides.
- **PT** watermark guide: the title already matches the query exactly. Add two sections (native vs ReelSave, audio and quality) and one FAQ.

## 7. Metadata before and after (proposed)

| Page | Field | Before | After |
|---|---|---|---|
| Music article | title | Save Instagram Reels With Music & Audio \| ReelSave | How to Save Instagram Reels to Gallery With Music \| ReelSave (60) |
| | H1 | How to Save Instagram Reels With Music (Audio Included) | How to Save Instagram Reels With Music to Your Gallery |
| | description | Saving a Reel to Instagram's Saved folder doesn't keep it on your phone… | Save Instagram Reels to your phone gallery with the music included, on Android, iPhone or laptop. Plus why some downloads have no sound and what to do. (151) |
| Own-Reels | title | Download & Back Up Your Own Instagram Reels \| ReelSave | Download Your Own Instagram Reels With Music \| ReelSave (55) |
| | H1 | How to Download Your Own Instagram Reels (Backup Guide) | How to Download Your Own Instagram Reels (With Music) |
| | description | Back up your own Instagram Reels: save drafts before posting… | Download your own Instagram Reels with the original audio: save before posting, download published Reels, or back up everything with Instagram's data export. (157) |
| Hinglish gallery | title | Instagram Reel Gallery me Kaise Save Kare? | Instagram Reel Gallery Me Kaise Save Kare? Music Ke Sath (56) |
| | H1 | Instagram Reel Gallery me Kaise Save Kare? | Instagram Reel Gallery Me Kaise Save Kare? |
| | description | Instagram ka Save button reel ko gallery me nahi rakhta… | Instagram ki reels gallery me kaise save kare? Android aur iPhone par reel ko music ke sath gallery me save karne ka aasan tarika – free, bina app. (~145) |
| Homepage | title | Instagram Reels Downloader – Free, HD, No Watermark | **unchanged** |
| | description | …in original quality as MP4, with no watermark… | Free Instagram Reels downloader. Paste a Reel link to save it as an MP4 with audio, as Instagram serves it. No watermark added, no app, no login. |
| Watermark article | title / H1 | unchanged | unchanged (description gets the accuracy tweak only) |
| `/ja` | title | インスタ リール 保存・ダウンロード｜無料・高画質・ロゴなし | インスタのリール保存方法｜無料・高画質・ロゴなしでダウンロード |
| | H1 | インスタ リール 保存・ダウンロード | インスタ リールの保存方法 |
| DE watermark guide | title | Instagram Reels Ohne Wasserzeichen Herunterladen | Instagram Reels & Videos ohne Wasserzeichen herunterladen |
| NL watermark guide | title | Instagram Reels Downloaden Zonder Watermerk | Instagram Reel downloaden zonder watermerk |

On the own-Reels title: "How to Download Your Own Instagram Reels With Music | ReelSave" is 62 characters, so I chose the 55-character version without "How to". The H1 keeps "How to".

## 8. Content mechanics

Contextual in-paragraph links need rich text, but the content files hold plain strings today. Proposal: a tiny **server-only** helper (`src/components/rich-text.tsx`, about 15 lines) that turns `[label](/path)` inside content strings into `<Link>`. It ships no client JS, adds no dependency, and is used by the blog, Hinglish guide, and locale renderers. Alternative: a `links` array per section, rendered as "See also:". That is simpler, but the links would not be contextual.

## 9. International SEO audit

| Check | Result |
|---|---|
| `<html lang>` per route group | ✅ en / hi / es / de / ja / fr / pt / ru / it / nl / pl |
| Homepage cluster (11 langs + x-default) | ✅ reciprocal on all 11 homes |
| Self-referencing canonical on every page | ✅ |
| Localized `og:locale` | ✅ layouts plus pages |
| Crawlable language switcher | ✅ plain `<a hrefLang>` in the footer and the locale "other languages" nav |
| **Topic clusters (iphone / android / watermark)** | ❌ **Not reciprocal.** The 27 locale guides list `en` → `/download-instagram-reels-iphone|android` and `/blog/…without-watermark`, but those three EN pages emit **no** hreflang. |
| **Hindi in topic clusters** | ❌ The Hinglish iPhone, Android and watermark guides declare `{hi, en}` only. Neither EN nor the 9 locale guides list `hi`. |
| **`/hi/instagram-se-video-kaise-download-kare`** | ❌ Declares `en` = `/`, but `/` declares `hi` = `/hi`. That is a conflicting cluster. |
| x-default on topic clusters | ❌ missing |
| `/hi/reel-gallery…` hreflang | ✅ Correctly none. It has no true translation; the music article is a different intent. |
| Sitemap | ✅ All localized URLs are listed. Hreflang in the sitemap isn't needed when it's in the HTML. ⚠️ `lastModified` is a hard-coded 2026-11-23 for every non-blog URL. |

**Fix (P0):** make `topicLanguages(topic)` the single source of truth. Include `hi` (from `HINGLISH_GUIDES[].topic`, which replaces `enPath`) and `x-default` → EN. Use it on the EN guide pages (`(en)/[slug]`), the EN watermark article, the Hinglish guide pages and the locale guides. Remove `enPath: "/"` from `instagram-se-video…`; that page will have no hreflang. Add a unit test asserting that every cluster is reciprocal and self-referencing.

## 10. Technical issues list

| # | Issue | Sev | Fix |
|---|---|---|---|
| T1 | Non-reciprocal topic hreflang (EN pages missing) | **P0** | see §9 |
| T2 | Hindi missing from topic clusters; `instagram-se-video` → `/` conflict | **P0** | see §9 |
| T3 | No x-default on topic clusters | P1 | see §9 |
| T4 | Sitemap `lastModified` static for all non-blog URLs | P2 | Add an `updated` field to the edited content objects so sitemap dates reflect real changes. Don't bump unchanged pages. |
| T5 | Hinglish gallery title has no brand; others use `absolute` titles | P3 | Covered by the new title |
| T6 | `robots.txt` uses the non-standard `Host:` line | info | Harmless. Leave it. |
| T7 | Preview deployments | verify | Vercel sends `X-Robots-Tag: noindex` on preview URLs by default. Run `site:vercel.app reelsave` once in Google and check `NEXT_PUBLIC_SITE_URL` is set only in Production. |
| T8 | `www.reelsave.vrumo.in` doesn't resolve | info | Fine (no duplicate host). |
| T9 | Homepage HTML is 103 KB (RSC payload, repeated footer links, JSON-LD) | P3 | Measure first. No change unless LCP or INP are affected. |
| T10 | HowTo JSON-LD (rich result deprecated) and FAQPage (rich results limited to gov/health sites) | info | Keep. Both are valid and match visible content. No rich results expected. |
| T11 | Homepage `WebApplication` has no `offers`, unlike the locale homes | P3 | Add `offers: {price: "0"}` for consistency. |

**Performance (§17):** TTFB from this machine is 0.47–0.72 s for static pages. **Lighthouse has not been run yet,** and field data (CrUX) almost certainly doesn't exist at this traffic level. Plan: run Lighthouse mobile on `/`, the music article, `/hi` and `/ja` before and after implementation, labelled as lab data. No performance changes are planned unless the measurements show a problem. The content additions are server-rendered text, with zero new JS.

**Analytics (§19):** verified that none exist. If you want them later, the separate proposal is cookieless, first-party, aggregate-only analytics (for example Vercel Web Analytics or self-hosted Plausible). Events would be limited to `inspect_success`, `inspect_error{code}` and `download_click`, with **no URLs, no shortcodes and no IPs**. That requires updating the Privacy Policy plus the homepage and FAQ "no analytics" claims **in the same release**. Not part of this implementation.

## 11. Prioritized implementation plan

| Step | Pri | Work |
|---|---|---|
| 1 | P0 | hreflang cluster fix plus a reciprocity unit test (T1–T3) |
| 2 | P0 | Accuracy fixes across EN content: quality, audio caveat, JA バレる |
| 3 | P1 | Rich-text link helper (server-only) |
| 4 | P1 | Music article rewrite and expansion, FAQ, metadata, `updated` |
| 5 | P1 | Hinglish gallery page expansion, metadata; `/hi` de-cannibalization; inbound links from the Hindi guides |
| 6 | P1 | Own-Reels article expansion, metadata, FAQ |
| 7 | P1 | Homepage About/FAQ additions and contextual links; description fix |
| 8 | P2 | Watermark article accuracy and expansion |
| 9 | P2 | `/ja` metadata, H1, sections, FAQ; JA iPhone guide |
| 10 | P2 | DE, NL, PT light-touch edits |
| 11 | P2 | Sitemap per-page `lastModified` |
| 12 | n/a | Verify: `tsc`, `next lint`, `next build`, `npm test`, rendered-HTML checks (canonical, hreflang, titles, JSON-LD), link crawl of the build, Lighthouse before and after, browser check of the downloader (auto-check on paste, preview, download, invalid URL, errors) |

No new pages. No URL changes. No new dependencies. No downloader or backend changes. Nothing gets committed or pushed without your go-ahead.

## 12. Files expected to change

- `src/lib/locale-guides.ts`: `topicLanguages` (+hi, x-default); JA, DE, NL, PT copy
- `src/lib/hinglish-guides.ts`: gallery page; `topic` field replaces `enPath`; contextual links in the Android, iPhone and video guides
- `src/lib/blog.ts`: music, own-Reels and watermark posts
- `src/lib/locales.ts`: ja, de, nl entries
- `src/lib/content.ts`, `src/lib/site.ts`, `src/components/sections.tsx`: homepage FAQ, About, description
- `src/app/(en)/[slug]/page.tsx`, `src/app/(en)/blog/[slug]/page.tsx`, `src/app/(hi)/hi/[slug]/page.tsx`, `src/components/locale-guide-page.tsx`, `src/components/locale-page.tsx`: hreflang plus the rich-text rendering
- `src/app/(hi)/hi/page.tsx`: gallery section and link; keywords
- `src/app/(en)/page.tsx`: `WebApplication` offers
- `src/app/sitemap.ts`: per-page dates
- **new:** `src/components/rich-text.tsx` (helper, not a page), `tests/hreflang.test.ts`

## 13. Risks and limitations

- **Small data:** 212 visible impressions across 131 queries, with most queries at 1–2 impressions. Positions will swing ±10 on noise alone, so judge results at cluster level over 28 days or more.
- **No ranking-URL data:** the mappings are proposals (§4).
- **Quality wording depends on a test:** "HD" in titles across 11 languages assumes most progressive MP4s are 720p or better. I'll check with authorized test Reels (your own) before finalizing. If that fails, "HD" gets reconsidered separately, since it affects every locale title.
- **Instagram UI steps change often:** own-Reels and "Download your information" paths are described by function. Please spot-check them on a phone.
- **JA, DE, NL and PT copy** will be written natively, not translated, but a native review is still recommended.
- **The yt-dlp provider ToS note** (§2) is out of scope but material.
- **No guarantee** of rankings, traffic or indexing timelines.

## 14. Measurement plan (§22)

- **Baseline:** this CSV, plus GSC totals of 6 clicks / 319 impressions / 1.9% CTR / pos 43.1 for 11/22–12/10/2026. Please also export the **Pages** and **Countries** tabs for the same window today, so per-page baselines exist.
- **Checkpoints after deploy:** day 7, 14, 28, 60, 90. Compare equal-length windows (28d vs the previous 28d) and use the dates of the Request Indexing submissions for the edited URLs as markers.
- **Metrics:** clicks, impressions, CTR and impression-weighted position per **cluster** (A–K above) and per edited URL; the number of queries in the top 10 and top 20; impressions by language folder (`/hi/`, `/ja/`, `/nl/`, …); country split.
- **Downloader usage:** not measurable today (no analytics, by design). See the §10 proposal.
- **Success signals** (directional, not targets): cluster A and C average positions holding in the top 10 with rising impressions; cluster B reaching the top 10; first clicks on the JA 保存方法 query.

---

## Appendix: all 131 keywords mapped (proposed; no page-level data)

| # | Keyword | Lang | Intent | Clk | Impr | Pos | Existing relevant page | Recommended target | Prio | Action |
|---|---|---|---|--:|--:|--:|---|---|---|---|
| 1 | how to save reels from instagram to gallery with music | en | Save Reel/video with music | 0 | 1 | 6.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 2 | can you save instagram videos with music | en | Save Reel/video with music | 0 | 1 | 7.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 3 | how to save insta reel with music | en | Save Reel/video with music | 0 | 3 | 7.7 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 4 | how to save instagram video with music | en | Save Reel/video with music | 0 | 1 | 8.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 5 | how to save video from instagram to gallery with music | en | Save Reel/video with music | 1 | 6 | 8.2 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 6 | how to save instagram reels with music in gallery | en | Save Reel/video with music | 0 | 1 | 9.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 7 | how to save reel from instagram with music | en | Save Reel/video with music | 0 | 1 | 11.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 8 | how to download instagram reels with music in laptop | en | Download with music on laptop | 0 | 1 | 21.0 | /blog/save-instagram-reels-with-music ; /download-instagram-reels-pc | /blog/save-instagram-reels-with-music | P1 | Laptop/PC subsection + link to PC guide |
| 9 | how to save instagram reels with music | en | Save Reel/video with music | 0 | 4 | 25.5 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 10 | how to save instagram reel with music | en | Save Reel/video with music | 0 | 1 | 44.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 11 | how to download instagram reels with music | en | Save Reel/video with music | 0 | 1 | 45.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 12 | how to save instagram reels with audio in gallery | en | Save Reel/video with music | 0 | 1 | 47.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 13 | reel save audio video instagram | en | Save Reel/video with music | 0 | 2 | 67.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 14 | reel saver with music | en | Save Reel/video with music | 0 | 1 | 72.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 15 | save instagram reel with music | en | Save Reel/video with music | 0 | 1 | 80.0 | /blog/save-instagram-reels-with-music | /blog/save-instagram-reels-with-music | P1 | Primary target of music-article expansion |
| 16 | how to download your own reels from instagram with music | en | Download own Reel | 0 | 3 | 8.7 | /blog/download-your-own-instagram-reels | /blog/download-your-own-instagram-reels | P1 | Expand music + own-Reel sections |
| 17 | can i download my reel | en | Download own Reel | 0 | 1 | 69.0 | /blog/download-your-own-instagram-reels | /blog/download-your-own-instagram-reels | P1 | Expand music + own-Reel sections |
| 18 | how do i download my own reel | en | Download own Reel | 0 | 1 | 75.0 | /blog/download-your-own-instagram-reels | /blog/download-your-own-instagram-reels | P1 | Expand music + own-Reel sections |
| 19 | instagram ki reels ko gallery me kaise save kare | hi-Latn | Save Reel to gallery (Hinglish) | 0 | 2 | 5.5 | /hi/reel-gallery-me-kaise-save-kare ; /hi (section) | /hi/reel-gallery-me-kaise-save-kare | P1 | Expand page; /hi section links here as primary |
| 20 | insta ki reel gallery me kaise save kare | hi-Latn | Save Reel to gallery (Hinglish) | 0 | 2 | 10.5 | /hi/reel-gallery-me-kaise-save-kare ; /hi (section) | /hi/reel-gallery-me-kaise-save-kare | P1 | Expand page; /hi section links here as primary |
| 21 | save from instagram reels | en | Possibly 'SaveFrom' competitor nav / generic save | 0 | 1 | 54.0 | / | / | P3 | Covered by homepage; no brand targeting |
| 22 | save from reels | en | Possibly 'SaveFrom' competitor nav / generic save | 0 | 3 | 61.7 | / | / | P3 | Covered by homepage; no brand targeting |
| 23 | save from instagram reels video | en | Possibly 'SaveFrom' competitor nav / generic save | 0 | 1 | 75.0 | / | / | P3 | Covered by homepage; no brand targeting |
| 24 | instagram reels video save net | en | Ambiguous ('save net' domain?) | 0 | 1 | 57.0 | / | / | P3 | No specific action |
| 25 | real save | en | Misspelling of 'reel' | 0 | 2 | 22.0 | / | / | P3 | No action (don't stuff misspellings) |
| 26 | instagram reels download hd 1080p | en | HD download | 0 | 1 | 19.0 | / | / | P2 | Honest 'Video quality' section (no 1080p/4K promise) |
| 27 | reel downloader online free hd | en | HD download | 0 | 1 | 25.0 | / | / | P2 | Honest 'Video quality' section (no 1080p/4K promise) |
| 28 | reel download free hd | en | HD download | 0 | 4 | 69.0 | / | / | P2 | Honest 'Video quality' section (no 1080p/4K promise) |
| 29 | save from instagram reels hd | en | HD download | 0 | 1 | 83.0 | / | / | P2 | Honest 'Video quality' section (no 1080p/4K promise) |
| 30 | reels download video hd | en | HD download | 0 | 1 | 87.0 | / | / | P2 | Honest 'Video quality' section (no 1080p/4K promise) |
| 31 | free reel downloader online | en | Generic Reel downloader / free / save | 0 | 1 | 23.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 32 | free instagram reel downloader | en | Generic Reel downloader / free / save | 0 | 1 | 28.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 33 | copy link download reels | en | Generic Reel downloader / free / save | 0 | 1 | 33.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 34 | reel download free | en | Generic Reel downloader / free / save | 0 | 1 | 35.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 35 | instagram reel downloader | en | Generic Reel downloader / free / save | 0 | 1 | 38.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 36 | reel download instagram free | en | Generic Reel downloader / free / save | 0 | 1 | 39.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 37 | download insta reel | en | Generic Reel downloader / free / save | 0 | 1 | 46.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 38 | reels save | en | Generic Reel downloader / free / save | 0 | 1 | 47.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 39 | reel save | en | Generic Reel downloader / free / save | 0 | 2 | 55.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 40 | reel saver | en | Generic Reel downloader / free / save | 0 | 1 | 56.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 41 | downloads reels | en | Generic Reel downloader / free / save | 0 | 1 | 58.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 42 | save video from instagram reels | en | Generic Reel downloader / free / save | 0 | 1 | 62.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 43 | save reels | en | Generic Reel downloader / free / save | 0 | 4 | 62.3 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 44 | reels saver | en | Generic Reel downloader / free / save | 0 | 5 | 70.4 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 45 | save reel | en | Generic Reel downloader / free / save | 0 | 1 | 73.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 46 | save video reel | en | Generic Reel downloader / free / save | 0 | 1 | 76.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 47 | save video reels | en | Generic Reel downloader / free / save | 0 | 1 | 78.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 48 | reels download video free | en | Generic Reel downloader / free / save | 0 | 2 | 80.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 49 | save reels download | en | Generic Reel downloader / free / save | 0 | 3 | 81.3 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 50 | download reels for free | en | Generic Reel downloader / free / save | 0 | 1 | 83.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 51 | download reels video free | en | Generic Reel downloader / free / save | 0 | 1 | 83.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 52 | download reel free | en | Generic Reel downloader / free / save | 0 | 2 | 84.5 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 53 | download instagram reel | en | Generic Reel downloader / free / save | 0 | 1 | 91.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 54 | reels download free | en | Generic Reel downloader / free / save | 0 | 1 | 92.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 55 | download reels free | en | Generic Reel downloader / free / save | 0 | 1 | 94.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 56 | reel save videos | en | Generic Reel downloader / free / save | 0 | 1 | 109.0 | / | / | P1 | Homepage copy: free, save, saver wording; no title stuffing |
| 57 | instagram reels downloader without watermark | en | Transactional: watermark-free downloader | 0 | 4 | 60.5 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 58 | instagram reel saver no watermark | en | Transactional: watermark-free downloader | 0 | 1 | 66.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 59 | reels download without mark | en | Transactional: watermark-free downloader | 0 | 1 | 70.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 60 | instagram reels download without mark app | en | Transactional: watermark-free downloader | 0 | 2 | 72.5 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 61 | instagram reels downloader with watermark | en | Ambiguous (likely 'without') | 0 | 1 | 78.0 | /blog/download-instagram-reels-without-watermark | /blog/download-instagram-reels-without-watermark | P3 | No specific action |
| 62 | instagram reels download without logo | en | Transactional: watermark-free downloader | 0 | 1 | 79.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 63 | download reel without watermark | en | Transactional: watermark-free downloader | 0 | 4 | 81.8 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 64 | download reels without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 84.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 65 | reels video download without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 84.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 66 | instagram reels without watermark download | en | Transactional: watermark-free downloader | 0 | 1 | 86.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 67 | instagram reel downloader free without watermark hd | en | Transactional: watermark-free downloader | 0 | 1 | 87.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 68 | instagram reels download without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 87.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 69 | instagram reels downloader no watermark | en | Transactional: watermark-free downloader | 0 | 1 | 87.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 70 | reel downloader no watermark | en | Transactional: watermark-free downloader | 0 | 1 | 87.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 71 | download reel no watermark | en | Transactional: watermark-free downloader | 0 | 1 | 88.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 72 | reel downloader without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 88.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 73 | reels video downloader without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 88.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 74 | reels download without watermark | en | Transactional: watermark-free downloader | 0 | 2 | 88.5 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 75 | instagram reel downloader without watermark hd | en | Transactional: watermark-free downloader | 0 | 1 | 89.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 76 | reels without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 89.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 77 | reels download online free without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 90.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 78 | instagram reels downloader hd without watermark | en | Transactional: watermark-free downloader | 0 | 2 | 90.5 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 79 | instagram reels video download without watermark | en | Transactional: watermark-free downloader | 0 | 2 | 90.5 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 80 | instagram reel downloader hd without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 91.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 81 | reel download without watermark hd | en | Transactional: watermark-free downloader | 0 | 2 | 92.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 82 | instagram reel downloader free without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 93.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 83 | instagram reel without watermark download | en | Transactional: watermark-free downloader | 0 | 1 | 93.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 84 | instagram reels download hd without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 93.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 85 | instagram reel downloader without watermark | en | Transactional: watermark-free downloader | 0 | 2 | 94.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 86 | download reel hd without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 96.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 87 | instagram download reel without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 96.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 88 | instagram reels download with watermark | en | Ambiguous (likely 'without') | 0 | 1 | 97.0 | /blog/download-instagram-reels-without-watermark | /blog/download-instagram-reels-without-watermark | P3 | No specific action |
| 89 | instagram reels download full hd 4k without watermark | en | Transactional: watermark-free downloader | 0 | 1 | 99.0 | /blog/download-instagram-reels-without-watermark ; / (title has 'No Watermark') | / primary (tool intent); /blog/download-instagram-reels-without-watermark supports | P2 | Verify ranking URL in GSC; homepage keeps 'No Watermark'; article targets the how/why angle and links to / |
| 90 | インスタ リール カメラロールに保存 | ja | Save Reel to camera roll | 0 | 4 | 33.0 | /ja/insta-reel-hozon-iphone | /ja/insta-reel-hozon-iphone (+ /ja section) | P2 | Camera-roll H2 on /ja linking to iPhone guide |
| 91 | インスタ リール 保存 バレる | ja | Will the creator know? | 0 | 1 | 46.0 | /ja (FAQ) | /ja | P2 | Rewrite FAQ: no notification from ReelSave; can't speak for Instagram's future behaviour |
| 92 | インスタ動画 保存 iphone | ja | Save Reel/video on iPhone | 0 | 1 | 83.0 | /ja/insta-reel-hozon-iphone | /ja/insta-reel-hozon-iphone | P2 | Add 'インスタ動画' phrasing + カメラロール wording |
| 93 | インスタ動画保存 iphone | ja | Save Reel/video on iPhone | 0 | 1 | 84.0 | /ja/insta-reel-hozon-iphone | /ja/insta-reel-hozon-iphone | P2 | Add 'インスタ動画' phrasing + カメラロール wording |
| 94 | インスタ リール 保存 高画質 | ja | Save Reel in high quality | 0 | 1 | 58.0 | /ja | /ja | P2 | Honest 画質 section (source-quality, no 1080p guarantee) |
| 95 | インスタ リール保存 高画質 | ja | Save Reel in high quality | 0 | 1 | 58.0 | /ja | /ja | P2 | Honest 画質 section (source-quality, no 1080p guarantee) |
| 96 | インスタリールダウンロード | ja | How to save Reels (method) | 0 | 1 | 19.0 | /ja | /ja | P2 | Retitle/H2 around 'リール 保存方法'; strengthen how-to |
| 97 | リール保存 | ja | How to save Reels (method) | 0 | 5 | 42.8 | /ja | /ja | P2 | Retitle/H2 around 'リール 保存方法'; strengthen how-to |
| 98 | リール 保存方法 | ja | How to save Reels (method) | 0 | 10 | 46.6 | /ja | /ja | P2 | Retitle/H2 around 'リール 保存方法'; strengthen how-to |
| 99 | インスタ リール 保存 | ja | How to save Reels (method) | 0 | 3 | 56.0 | /ja | /ja | P2 | Retitle/H2 around 'リール 保存方法'; strengthen how-to |
| 100 | インスタ リール ダウンロード方法 | ja | How to save Reels (method) | 0 | 1 | 72.0 | /ja | /ja | P2 | Retitle/H2 around 'リール 保存方法'; strengthen how-to |
| 101 | instagram reel downloader ohne wasserzeichen | de | Download without watermark | 0 | 1 | 18.0 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 102 | instagram videos downloaden ohne wasserzeichen | de | Download without watermark | 0 | 1 | 55.0 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 103 | instagram ohne wasserzeichen | de | Download without watermark | 0 | 1 | 56.0 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 104 | instagram reel download ohne wasserzeichen | de | Download without watermark | 0 | 2 | 58.5 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 105 | instagram video download ohne wasserzeichen | de | Download without watermark | 0 | 1 | 65.0 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 106 | instagram video ohne wasserzeichen | de | Download without watermark | 0 | 1 | 69.0 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 107 | instagram video downloaden ohne wasserzeichen | de | Download without watermark | 0 | 1 | 70.0 | /de/instagram-reels-ohne-wasserzeichen | /de/instagram-reels-ohne-wasserzeichen (+ /de) | P2 | Add 'Instagram Video … ohne Wasserzeichen' phrasing; /de title mention |
| 108 | reel downloaden | nl | Download Reel (NL) | 0 | 2 | 31.0 | /nl | /nl | P2 | Already targeted; add 'Reel downloaden' singular phrasing |
| 109 | real downloaden | nl | Download Reel (NL) | 0 | 1 | 45.0 | /nl | /nl | P2 | Already targeted; add 'Reel downloaden' singular phrasing |
| 110 | reels downloaden | nl | Download Reel (NL) | 0 | 1 | 47.0 | /nl | /nl | P2 | Already targeted; add 'Reel downloaden' singular phrasing |
| 111 | instagram reel downloaden zonder watermerk | nl | Download without watermark | 0 | 2 | 19.5 | /nl/instagram-reels-downloaden-zonder-watermerk | /nl/instagram-reels-downloaden-zonder-watermerk | P2 | Title/H1 'Instagram Reel downloaden zonder watermerk'; link from /nl |
| 112 | reel downloaden zonder watermerk | nl | Download without watermark | 0 | 2 | 25.0 | /nl/instagram-reels-downloaden-zonder-watermerk | /nl/instagram-reels-downloaden-zonder-watermerk | P2 | Title/H1 'Instagram Reel downloaden zonder watermerk'; link from /nl |
| 113 | reel opslaan op telefoon | nl | Save Reel to phone | 0 | 1 | 31.0 | /nl | /nl (+ NL iPhone/Android guides) | P2 | Add 'Reel opslaan op je telefoon' H2 on /nl |
| 114 | baixar reels instagram sem marca d'água | pt | Download without watermark | 0 | 2 | 60.0 | /pt/baixar-reels-sem-marca-dagua | /pt/baixar-reels-sem-marca-dagua | P2 | Title 'Baixar Reels do Instagram sem marca d'água' |
| 115 | baixar reels do instagram sem marca d'água | pt | Download without watermark | 0 | 1 | 80.0 | /pt/baixar-reels-sem-marca-dagua | /pt/baixar-reels-sem-marca-dagua | P2 | Title 'Baixar Reels do Instagram sem marca d'água' |
| 116 | インスタ 写真 保存 iphone | ja | Photo / Live download (unsupported) | 0 | 1 | 33.0 | — | — (no change) | Excluded | Site only supports Reels; do not target. |
| 117 | インスタライブ 保存 url | ja | Photo / Live download (unsupported) | 0 | 1 | 40.0 | — | — (no change) | Excluded | Site only supports Reels; do not target. |
| 118 | インスタ 画像保存 iphone | ja | Photo / Live download (unsupported) | 0 | 1 | 45.0 | — | — (no change) | Excluded | Site only supports Reels; do not target. |
| 119 | reelsave.i0 | en | Navigational (typo of another 'reelsave' domain?) | 0 | 9 | 6.2 | / | — (no change) | Excluded | Track only. reelsave.i0 ≈ 'reelsave.io' typo; not our domain. |
| 120 | reelsave jo | en | Navigational (typo of another 'reelsave' domain?) | 0 | 1 | 11.0 | / | — (no change) | Excluded | Track only. reelsave.i0 ≈ 'reelsave.io' typo; not our domain. |
| 121 | reelsave.app/aud | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 9.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 122 | rail seva audio | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 10.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 123 | reelsave app audio youtube | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 30.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 124 | reelsave audio video | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 44.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 125 | reelsave app audio | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 47.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 126 | reelsave.app audio | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 2 | 52.5 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 127 | reelsave app audio download | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 57.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 128 | reelsave app add audio | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 3 | 64.7 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 129 | reels save.app/audio | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 3 | 65.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 130 | reel save app/audio | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 68.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |
| 131 | reelsave. app/audio song | en | Navigational to reelsave.app audio tool (not our domain) / MP3 extraction | 0 | 1 | 99.0 | — | — (no change) | Excluded | Do not target: competitor domain + unsupported MP3 feature. Keep in baseline. |

