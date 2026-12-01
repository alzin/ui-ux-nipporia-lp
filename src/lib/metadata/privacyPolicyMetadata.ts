import type { Metadata } from "next";
import { getLocalizedPageContent } from "@/content/localizedPages";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { pageAlternates } from "@/lib/metadata/pageAlternates";

export async function generatePrivacyPolicyMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveSiteLanguage((await params).lang);
  const { metadataTitle: title, metadataDescription: description } =
    getLocalizedPageContent(lang).privacyPolicy;
  return { title, description, alternates: pageAlternates(lang, "/privacy-policy") };
}
