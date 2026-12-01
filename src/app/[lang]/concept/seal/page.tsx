import type { Metadata } from "next";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { getMotionCopy } from "@/i18n/motion";
import { pageAlternates } from "@/lib/metadata/pageAlternates";
import HomeShell from "@/components/motion/HomeShell";

interface Props {
  params: Promise<{ lang: string }>;
}

/**
 * The home page in display style C (判子). Same content as /{lang}, so the
 * canonical URL points there: search engines index the home page once.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveSiteLanguage((await params).lang);
  const c = getMotionCopy(lang);
  return {
    title: { absolute: `${c.concepts.titles.seal} · ${c.meta.title}` },
    description: c.meta.description,
    alternates: pageAlternates(lang, "/concept/seal", "/"),
  };
}

export function generateStaticParams() {
  return [{ lang: "ja" }, { lang: "en" }, { lang: "ar" }];
}

export default function ConceptPage() {
  return <HomeShell concept="seal" />;
}
