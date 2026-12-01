import type { Metadata } from "next";
import { getLocalizedPageContent } from "@/content/localizedPages";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { pageAlternates } from "@/lib/metadata/pageAlternates";

export async function generateCommerceDisclosureMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveSiteLanguage((await params).lang);
  const { metadataTitle: title, metadataDescription: description } =
    getLocalizedPageContent(lang).commerceDisclosure;
  return { title, description, alternates: pageAlternates(lang, "/commerce-disclosure") };
}
