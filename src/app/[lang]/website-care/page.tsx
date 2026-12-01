import type { Metadata } from "next";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { localizePath } from "@/i18n/localizedPath";
import { pageAlternates } from "@/lib/metadata/pageAlternates";
import WebsiteCarePage from "@/components/motion/WebsiteCarePage";

interface Props {
  params: Promise<{ lang: string }>;
}

/**
 * The offer is written in English (with a Japanese section), so the same page
 * is served on every language route and the canonical URL is the English one.
 * The old static /website-care.html redirects here (next.config.ts).
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveSiteLanguage((await params).lang);
  return {
    title: { absolute: "Website Care | US$199/month | Nipporia" },
    description:
      "Nipporia Website Care: monthly checks and up to two hours of small fixes for one React, Next.js or static business website. US$199 per month. Request a free fit check.",
    alternates: { canonical: pageAlternates(lang, "/website-care", "/website-care", "en")?.canonical },
  };
}

export function generateStaticParams() {
  return [{ lang: "ja" }, { lang: "en" }, { lang: "ar" }];
}

export default async function Page({ params }: Props) {
  const lang = resolveSiteLanguage((await params).lang);
  return <WebsiteCarePage commerceHref={localizePath(lang, "/commerce-disclosure")} homeHref={localizePath(lang, "/")} />;
}
