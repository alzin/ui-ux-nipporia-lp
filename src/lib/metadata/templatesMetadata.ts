import type { Metadata } from "next";
import { getLocalizedPageContent } from "@/content/localizedPages";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { pageAlternates } from "@/lib/metadata/pageAlternates";

export async function generateTemplatesMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveSiteLanguage((await params).lang);
  return { ...getLocalizedPageContent(lang).templates, alternates: pageAlternates(lang, "/templates") };
}
