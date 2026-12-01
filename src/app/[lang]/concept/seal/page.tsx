import type { Metadata } from "next";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { getMotionCopy } from "@/i18n/motion";
import HomeShell from "@/components/motion/HomeShell";

interface Props {
  params: Promise<{ lang: string }>;
}

/** Comparison page for design concept "seal". Not for search engines. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getMotionCopy(resolveSiteLanguage((await params).lang));
  return {
    title: `${c.concepts.names.seal} · ${c.meta.title}`,
    description: c.meta.description,
    robots: { index: false, follow: false },
  };
}

export function generateStaticParams() {
  return [{ lang: "ja" }, { lang: "en" }, { lang: "ar" }];
}

export default function ConceptPage() {
  return <HomeShell concept="seal" />;
}
