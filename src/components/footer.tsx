import Link from "next/link";
import { Instagram } from "lucide-react";
import { INSTAGRAM_PROFILE_URL, SITE_NAME } from "@/lib/site";
import { ui } from "@/lib/ui-strings";
import { LogoMark } from "./logo";

const linkCls = "text-slate-600 hover:text-slate-900";

export function Footer({ lang = "en" }: { lang?: string }) {
  const t = ui(lang);
  const home = lang === "en" ? "/" : `/${lang}`;
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href={home} className="flex items-center gap-2 font-bold text-slate-900"><LogoMark size={28} />{SITE_NAME}</Link>
          <a href={INSTAGRAM_PROFILE_URL} className={`inline-flex items-center gap-2 text-sm ${linkCls}`}>
            <Instagram size={16} aria-hidden="true" />
            <span className="sr-only">Instagram </span>@harshitshukla.ai
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE_NAME}. {t.notAffiliated}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          <Link href="/blog" className="hover:text-slate-900">{t.blog}</Link>
          <Link href="/privacy" className="hover:text-slate-900">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-slate-900">{t.terms}</Link>
        </nav>
      </div>
    </footer>
  );
}
