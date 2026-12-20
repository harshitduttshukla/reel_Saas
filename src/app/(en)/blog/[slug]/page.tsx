import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Downloader } from "@/components/downloader";
import { JsonLd, breadcrumbLd } from "@/components/json-ld";
import { POSTS, getPost, type BlogSection } from "@/lib/blog";
import { GUIDES } from "@/lib/guides";
import { HINGLISH_GUIDES } from "@/lib/hinglish-guides";
import { SITE_NAME, SITE_SOCIAL_IMAGE, SITE_URL } from "@/lib/site";
import { LANGUAGE_NAMES, hreflangFor } from "@/lib/hreflang";
import { RichText } from "@/components/rich-text";
import { stripLinks } from "@/lib/rich-text";

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const fmtDate = (d: string, locale = "en-US") => new Date(d).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function Section({ s }: { s: BlogSection }) {
  const List = s.ordered ? "ol" : "ul";
  return (
    <section id={anchor(s.heading)} className="scroll-mt-20">
      <h2 className="text-2xl font-bold text-slate-900">{s.heading}</h2>
      {s.paragraphs?.map((p) => <p key={p} className="mt-3 leading-relaxed"><RichText text={p} /></p>)}
      {s.table && (
        <div className="mt-4 overflow-x-auto rounded-xl ring-1 ring-slate-200">
          <table className="w-full min-w-[18rem] border-collapse bg-white text-left text-sm">
            <caption className="sr-only">{s.table.caption}</caption>
            <thead className="bg-slate-50 text-slate-900">
              <tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-3 py-3 font-semibold sm:px-4">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {s.table.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row" className="px-3 py-3 align-top font-medium text-slate-900 sm:px-4">{row[0]}</th>
                  {row.slice(1).map((cell, i) => <td key={i} className="px-3 py-3 align-top sm:px-4"><RichText text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.code && (
        <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-relaxed text-slate-100"><code>{s.code}</code></pre>
      )}
      {s.list && (
        <List className={`mt-3 space-y-2 pl-6 ${s.ordered ? "list-decimal" : "list-disc"}`}>
          {s.list.map((li) => <li key={li} className="leading-relaxed"><RichText text={li} /></li>)}
        </List>
      )}
      {s.diagram && (
        <figure className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
          <ol className="grid gap-4 sm:grid-cols-3">
            {s.diagram.steps.map((step, i) => (
              <li key={step.check} className="flex flex-col rounded-xl bg-slate-50 p-4">
                <span className="ig-gradient flex size-8 items-center justify-center rounded-full text-sm font-bold text-white" aria-hidden>{i + 1}</span>
                <span className="mt-3 font-semibold text-slate-900"><span className="sr-only">Step {i + 1}: </span>{step.check}</span>
                <span className="mt-auto pt-3 text-sm font-medium text-brand-600"><span aria-hidden>→ </span>{step.outcome}</span>
              </li>
            ))}
          </ol>
          <figcaption className="mt-4 text-sm text-slate-500">{s.diagram.caption}</figcaption>
        </figure>
      )}
      {s.paragraphsAfter?.map((p) => <p key={p} className="mt-3 leading-relaxed"><RichText text={p} /></p>)}
    </section>
  );
}

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const image = post.cover
    ? { url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }
    : SITE_SOCIAL_IMAGE;
  return {
    title: post.absoluteMetaTitle ? { absolute: post.metaTitle } : post.metaTitle,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}`, languages: hreflangFor(`/blog/${post.slug}`) },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [image],
    },
    twitter: {
      title: post.metaTitle,
      description: post.description,
      card: "summary_large_image",
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const translations = Object.entries(hreflangFor(`/blog/${post.slug}`) ?? {}).filter(([k]) => k !== "en" && k !== "x-default");
  const showToc = post.sections.length >= 6;
  const faqHeading = post.faqHeading ?? "FAQ";

  const ld: object[] = [
    breadcrumbLd([{ name: "Home", url: SITE_URL }, { name: "Blog", url: `${SITE_URL}/blog` }, { name: post.title, url }]),
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.published,
      dateModified: post.updated,
      mainEntityOfPage: url,
      image: post.cover ? { "@type": "ImageObject", url: `${SITE_URL}${post.cover.src}`, width: post.cover.width, height: post.cover.height } : `${SITE_URL}${SITE_SOCIAL_IMAGE.url}`,
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about` },
      publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.svg` } },
    },
  ];
  if (post.faqs?.length) {
    ld.push({ "@type": "FAQPage", mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) } })) });
  }

  return (
    <article className="px-4 py-10">
      <JsonLd data={ld} />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="size-4" aria-hidden />
          <Link href="/blog" className="hover:text-slate-900">Blog</Link>
        </nav>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-sm text-slate-500">
          <Link href="/about" rel="author" className="underline hover:text-slate-900">{post.byline ?? `By ${SITE_NAME}`}</Link>
          {" · "}
          {post.byline ? (
            <>Research checked <time dateTime={post.updated}>{fmtDate(post.updated, "en-GB")}</time></>
          ) : (
            <>Updated <time dateTime={post.updated}>{fmtDate(post.updated)}</time></>
          )} · {post.readMinutes} min read
        </p>
        {post.youtubeVideoId ? (
          <div className="mt-6">
            <iframe
              className="block aspect-video min-h-[200px] w-full rounded-2xl bg-slate-900 ring-1 ring-slate-200"
              src={`https://www.youtube-nocookie.com/embed/${post.youtubeVideoId}`}
              title={post.title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a
              href={`https://youtu.be/${post.youtubeVideoId}`}
              className="mt-3 inline-block text-sm font-medium text-brand-600 underline"
            >
              Watch on YouTube
            </a>
          </div>
        ) : post.cover && (
          <Image
            src={post.cover.src}
            width={post.cover.width}
            height={post.cover.height}
            alt={post.cover.alt}
            priority
            sizes="(min-width: 800px) 768px, calc(100vw - 2rem)"
            className="mt-6 h-auto w-full rounded-2xl ring-1 ring-slate-200"
          />
        )}
        <p className="mt-6 text-lg leading-relaxed text-slate-700"><RichText text={post.intro} /></p>
      </div>

      <div className="my-10"><Downloader /></div>

      <div className="mx-auto max-w-3xl space-y-10 text-slate-700">
        {showToc && (
          <nav aria-label="On this page" className="border-l-2 border-slate-200 pl-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">On this page</h2>
            <ol className="mt-2 space-y-1 text-sm">
              {post.sections.map((s) => <li key={s.heading}><a href={`#${anchor(s.heading)}`} className="text-slate-700 hover:text-brand-600 hover:underline">{s.heading}</a></li>)}
              {post.faqs && <li><a href="#faq" className="text-slate-700 hover:text-brand-600 hover:underline">{faqHeading}</a></li>}
              {post.afterFaq?.map((s) => <li key={s.heading}><a href={`#${anchor(s.heading)}`} className="text-slate-700 hover:text-brand-600 hover:underline">{s.heading}</a></li>)}
            </ol>
          </nav>
        )}
        {post.sections.map((s) => <Section key={s.heading} s={s} />)}
        {post.faqs && (
          <section id="faq" className="scroll-mt-20">
            <h2 className="text-2xl font-bold text-slate-900">{faqHeading}</h2>
            {post.faqs.map((f) => (
              <div key={f.q} className="mt-4">
                <h3 className="font-semibold text-slate-900">{f.q}</h3>
                <p className="mt-1"><RichText text={f.a} /></p>
              </div>
            ))}
          </section>
        )}
        {post.afterFaq?.map((s) => <Section key={s.heading} s={s} />)}
        <aside className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
          <h2 className="font-semibold text-slate-900">Related guides</h2>
          <ul className="mt-3 space-y-2">
            {related.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="text-brand-600 hover:underline">{p.title}</Link></li>)}
            {GUIDES.map((g) => <li key={g.slug}><Link href={`/${g.slug}`} className="text-brand-600 hover:underline">{g.title}</Link></li>)}
            {HINGLISH_GUIDES.map((h) => <li key={h.slug}><Link href={`/hi/${h.slug}`} className="text-brand-600 hover:underline">{h.title}</Link></li>)}
            <li><Link href="/" className="text-brand-600 hover:underline">Instagram Reels Downloader</Link></li>
          </ul>
          {translations.length > 0 && (
            <>
              <h2 className="mt-6 font-semibold text-slate-900">Other languages</h2>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {translations.map(([code, href]) => <li key={code}><Link href={href} hrefLang={code} className="text-brand-600 hover:underline">{LANGUAGE_NAMES[code] ?? code}</Link></li>)}
              </ul>
            </>
          )}
        </aside>
      </div>
    </article>
  );
}
