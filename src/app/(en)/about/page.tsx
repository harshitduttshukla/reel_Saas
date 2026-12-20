import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "About ReelSave",
  description: "Learn who publishes ReelSave, what the browser tool does, and where to find its editorial and privacy policies.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About ReelSave" updated="December 20, 2026">
      <p>ReelSave is an independent browser tool for saving public Instagram Reels as MP4 files with the available audio.</p>

      <h2>Who publishes the guides?</h2>
      <p>
        ReelSave publishes its own guides on saving public Reels, finding downloaded files, and troubleshooting video
        and audio on phones and computers. The guides explain what the tool does and where the result depends on the
        source video, your device, or your browser.
      </p>

      <h2>Independence and permissions</h2>
      <p>
        ReelSave is independent of Instagram and Meta. Use the tool for videos you own or have permission to download.
        For details on how links are handled, see the <Link href="/privacy" className="underline">Privacy Policy</Link>.
      </p>
      <p>
        Read the <Link href="/editorial-policy" className="underline">Editorial Policy</Link> or{" "}
        <Link href="/contact" className="underline">contact ReelSave</Link> to report an error.
      </p>
    </LegalPage>
  );
}
