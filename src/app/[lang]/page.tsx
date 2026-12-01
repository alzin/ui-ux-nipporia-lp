import type { Metadata } from "next";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import ja from "@/i18n/translations/ja";
import en from "@/i18n/translations/en";
import ar from "@/i18n/translations/ar";
import type { SiteLanguage } from "@/i18n/languageConfig";
import { getLocalizedPageContent } from "@/content/localizedPages";
import { buildHomePageSchemas } from "@/lib/schemas/homePageSchemas";
import { SchemaInjector } from "@/components/common/components/SchemaInjector";
import { getMotionCopy } from "@/i18n/motion";
import HomeShell from "@/components/motion/HomeShell";

const translationMap = { ja, en, ar } as const;

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const lang = resolveSiteLanguage((await params).lang);
  const c = getMotionCopy(lang);
  return { title: c.meta.title, description: c.meta.description };
}

export default async function Home({ params }: HomePageProps) {
  const { lang: routeLang } = await params;
  const lang = resolveSiteLanguage(routeLang);
  const t = translationMap[lang as SiteLanguage];
  const localized = getLocalizedPageContent(lang).layout;
  const schemas = buildHomePageSchemas(lang, localized, t.services.items);

  return (
    <>
      <SchemaInjector schemas={schemas} />
      <HomeShell concept="kanji" />
    </>
  );
}
