import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { INSTAGRAM_PROFILE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact ReelSave",
  description: "Contact ReelSave to report a download problem, broken link or correction to a guide.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalPage title="Contact ReelSave" updated="December 20, 2026">
      <p>
        For a download problem, broken link, or correction to a guide, send a direct message to{" "}
        <a href={INSTAGRAM_PROFILE_URL} className="underline">@harshitshukla.ai on Instagram</a>.
      </p>

      <h2>What to include</h2>
      <ul>
        <li>For a download problem, include your device, browser, and the error message you see.</li>
        <li>For a correction, include the guide URL, the passage in question, and a source if you have one.</li>
      </ul>
      <p>Leave out passwords, sign-in codes, and links to private content.</p>
      <p>You can also check the <Link href="/#faq" className="underline">download FAQs</Link> for common issues.</p>
    </LegalPage>
  );
}
