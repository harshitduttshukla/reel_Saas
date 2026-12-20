import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "How ReelSave approaches sources, product claims, updates and corrections in its download and troubleshooting guides.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <LegalPage title="Editorial Policy" updated="December 20, 2026">
      <p>ReelSave publishes how-to guides about public Reel downloads, browser file handling, and playback problems.</p>

      <h2>Sources and product claims</h2>
      <p>
        We use platform and browser documentation for features and settings when it is available, with source links
        near the relevant claims. Our guides explain when results depend on the Reel, device, or browser and why
        resolution and audio availability can vary.
      </p>

      <h2>Updates and corrections</h2>
      <p>
        A guide&apos;s update date reflects substantive changes, such as revised steps or a correction to the expected
        result. To suggest a correction, use the{" "}
        <Link href="/contact" className="underline">Contact page</Link>.
      </p>

      <h2>Independence</h2>
      <p>ReelSave publishes these guides independently of Instagram and Meta. Source links identify where readers can verify a claim.</p>
    </LegalPage>
  );
}
