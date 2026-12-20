import Link from "next/link";
import { FAQS, HOW_TO_STEPS } from "@/lib/content";
import { GUIDES } from "@/lib/guides";
import { POSTS } from "@/lib/blog";
import { HOME_UPDATED } from "@/lib/routes";
import { SITE_NAME, SITE_URL } from "@/lib/site";

function SectionHeading({ id, title, subtitle }: { id: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 text-slate-600">{subtitle}</p>}
    </div>
  );
}

export function HowToSection() {
  return (
    <section id="how-to" aria-labelledby="how-to-title" className="scroll-mt-20 px-4 py-16">
      <SectionHeading id="how-to-title" title="How to Save a Reel" />
      <ol className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_TO_STEPS.map((step, i) => (
          <li key={step.title} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
            <h3 className="font-semibold"><span className="text-brand-600">{i + 1}. </span>{step.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 px-4 py-16">
      <SectionHeading id="faq-title" title="Frequently Asked Questions" />
      <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
        {FAQS.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              <h3>{f.q}</h3>
              <span className="text-xl text-slate-400 transition group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-sm text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function PrivacySection() {
  return (
    <section id="privacy-safety" aria-labelledby="privacy-safety-title" className="scroll-mt-20 bg-white px-4 py-16">
      <SectionHeading id="privacy-safety-title" title="Privacy and Safety Information" />
      <ul className="mx-auto grid max-w-4xl list-disc gap-x-8 gap-y-3 pl-5 text-sm text-slate-700 marker:text-emerald-600 sm:grid-cols-2">
        {[
          "We don't store the Reel links you paste.",
          "We don't keep download history or video files.",
          "No analytics, tracking cookies or advertising pixels.",
          "Private Reels and access controls are never bypassed.",
          "Download only content you own or have permission to use.",
          "This site is not affiliated with Instagram or Meta.",
        ].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  );
}

export function GuidesSection() {
  return (
    <section id="guides" aria-labelledby="guides-title" className="scroll-mt-20 px-4 pb-16">
      <SectionHeading id="guides-title" title="Download Reels on Any Device" subtitle="Detailed guides for iPhone, Android and computers." />
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/${g.slug}`} className="group rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:ring-brand-500">
            <h3 className="font-semibold group-hover:text-brand-600">{g.title}</h3>
            <p className="mt-1.5 text-sm text-slate-600">{g.description}</p>
          </Link>
        ))}
      </div>
      <ul className="mx-auto mt-6 flex max-w-6xl flex-wrap gap-x-5 gap-y-2 text-sm">
        {POSTS.map((p) => (
          <li key={p.slug}><Link href={`/blog/${p.slug}`} className="text-brand-600 hover:underline">{p.title}</Link></li>
        ))}
      </ul>
    </section>
  );
}

const linkCls = "font-medium text-brand-600 underline decoration-brand-600/30 underline-offset-2 hover:decoration-brand-600";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 bg-white px-4 py-16">
      <div className="mx-auto max-w-3xl space-y-4 text-slate-700">
        <h2 id="about-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">What to Expect From Your Download</h2>
        <p className="text-sm text-slate-600">
          By <Link href="/about" rel="author" className={linkCls}>{SITE_NAME}</Link>
          {" · Updated "}
          <time dateTime={HOME_UPDATED}>{new Date(HOME_UPDATED).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time>
        </p>
        <p>
          A downloaded Reel is an MP4 file you can play offline, move between devices or back up. If you only want to
          find the Reel again in Instagram, use the app&apos;s Save option to bookmark it.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Audio in the MP4</h3>
        <p>
          The MP4 includes the available audio, whether that&apos;s music, a voice-over or the original sound. If a song
          has been muted or removed from the source, ReelSave can&apos;t restore it. Our guide to{" "}
          <Link href="/blog/save-instagram-reels-with-music" className={linkCls}>saving Reels with music</Link> explains how
          to keep the sound and what to do when there isn&apos;t any.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Video quality</h3>
        <p>
          ReelSave uses the available playback file without adding compression. Resolution varies by upload and the
          version served for playback. If you need a specific frame size for an edit,{" "}
          <Link href="/blog/download-hd-instagram-reels-without-watermark" className={linkCls}>check the MP4&apos;s resolution</Link>{" "}
          before importing it.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Save Reels to your phone gallery</h3>
        <p>
          On Android, the video lands in Downloads and shows up in Gallery or Google Photos. On iPhone, Safari saves it to
          the Files app, and Share › Save Video moves it to Photos. Step-by-step guides:{" "}
          <Link href="/download-instagram-reels-android" className={linkCls}>Android</Link>,{" "}
          <Link href="/download-instagram-reels-iphone" className={linkCls}>iPhone</Link> and, in Hindi,{" "}
          <Link href="/hi/reel-gallery-me-kaise-save-kare" className={linkCls}>Reel gallery me kaise save kare</Link>.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">No watermark added by ReelSave</h3>
        <p>
          We don&apos;t add a logo or watermark. Instagram&apos;s own Download option stamps its logo and the creator&apos;s
          username on the video; the file ReelSave saves doesn&apos;t have that overlay. Anything that is already part of the
          video stays. More in our guide to{" "}
          <Link href="/blog/download-instagram-reels-without-watermark" className={linkCls}>downloading Reels without a watermark</Link>.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Works in your browser</h3>
        <p>
          ReelSave runs in Chrome, Safari, Firefox, Edge and Samsung Internet on Android, iPhone, Windows, Mac and
          Chromebook. On a computer, see{" "}
          <Link href="/download-instagram-reels-pc" className={linkCls}>how to download Reels on PC and Mac</Link>.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Back up your own Reels</h3>
        <p>
          Creators can{" "}
          <Link href="/blog/download-your-own-instagram-reels" className={linkCls}>download their own Reels</Link> to keep a
          backup or post them on other platforms.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Built for Reels links</h3>
        <p>
          Paste any link that contains <code className="rounded bg-slate-100 px-1">instagram.com/reel/</code> or{" "}
          <code className="rounded bg-slate-100 px-1">instagram.com/reels/</code>, including links copied from the
          Instagram app share sheet with tracking parameters. ReelSave cleans the link and fetches only the Reel itself.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-slate-900">Use downloads responsibly</h3>
        <p>
          Save Reels you created, or ones you have the creator&apos;s permission to keep. Always credit creators and respect
          copyright when you share content again.
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/about" className={linkCls}>About ReelSave</Link>
          <Link href="/contact" className={linkCls}>Contact</Link>
          <Link href="/editorial-policy" className={linkCls}>Editorial Policy</Link>
          <a href="/llms.txt" className={linkCls}>llms.txt</a>
        </p>
        <nav aria-label="Share ReelSave" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href={`https://wa.me/?text=${encodeURIComponent(`ReelSave ${SITE_URL}/`)}`} className={linkCls}>Share on WhatsApp</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_URL}/`)}`} className={linkCls}>Share on Facebook</a>
        </nav>
      </div>
    </section>
  );
}
