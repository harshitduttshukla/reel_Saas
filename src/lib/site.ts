export const SITE_NAME = "ReelSave";
export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/harshitshukla.ai/";

/** Normalizes NEXT_PUBLIC_SITE_URL: adds https:// if missing, strips trailing slashes. */
function normalizeSiteUrl(raw: string | undefined): string {
  const value = (raw ?? "").trim().replace(/\/+$/, "");
  if (!value) return "http://localhost:3000";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_TITLE = "Instagram Reels Downloader – Free, HD, No Watermark";
export const SITE_DESCRIPTION = "Download Instagram Reels as MP4 with available audio. Free online tool, no login or app required, and no additional watermark added by ReelSave.";
export const SITE_SOCIAL_IMAGE = {
  url: "/reelsave-social.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "ReelSave – Instagram Reels Downloader",
};
