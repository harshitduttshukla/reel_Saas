import Link from "next/link";
import { parseRichText } from "@/lib/rich-text";

const linkCls = "font-medium text-brand-600 underline decoration-brand-600/30 underline-offset-2 hover:decoration-brand-600";

/**
 * Renders a content string, turning "[label](/path)" into internal links and
 * "[label](https://…)" into external citation links. Server component: no client JS.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseRichText(text).map((part, i) =>
        typeof part === "string" ? part : part.external ? (
          <a key={i} href={part.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
            {part.label}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Link key={i} href={part.href} className={linkCls}>
            {part.label}
          </Link>
        ),
      )}
    </>
  );
}
