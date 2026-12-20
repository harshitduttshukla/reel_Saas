import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const content = `# ${SITE_NAME}

> ReelSave is a free browser tool for downloading public Instagram Reels as MP4 files with available audio.

Downloads require a public Reel link. Video resolution and audio depend on the available source. ReelSave adds no watermark.

## Tool and guides

- [ReelSave downloader](${SITE_URL}/): Paste a public Reel link to download it.
- [Blog](${SITE_URL}/blog): Download instructions and troubleshooting guides.
- [Download Reels as MP4 with audio](${SITE_URL}/blog/download-instagram-reels-mp4-with-audio): How to save and check a video with sound.
- [Fix a downloaded Reel without sound](${SITE_URL}/blog/instagram-reels-downloaded-without-sound): Troubleshooting steps for silent videos.

## About and support

- [About ReelSave](${SITE_URL}/about): What the tool does and who publishes the guides.
- [Contact](${SITE_URL}/contact): Where to report an issue or suggest a correction.
- [Editorial Policy](${SITE_URL}/editorial-policy): How guides handle sources, updates, and corrections.
- [Privacy Policy](${SITE_URL}/privacy): How Reel links and requests are handled.
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
