import type { Metadata } from "next";
import type { SiteLanguage } from "@/i18n/languageConfig";
import { localizePath } from "@/i18n/localizedPath";
import { baseUrl } from "@/utils/baseUrl";

const url = (lang: SiteLanguage, path: string) => `${baseUrl}${localizePath(lang, path)}`;

/**
 * Canonical and hreflang links for one page. The layout's default points every
 * page at the language home, so each page sets its own.
 *
 * @param path       the page path without language, e.g. "/services/web"
 * @param canonical  where search engines should look instead, when this page is
 *                   another view of it (the B and C home styles point at "/")
 * @param canonicalLang  the language of the canonical URL, when it differs
 */
export function pageAlternates(
  lang: SiteLanguage,
  path: string,
  canonical: string = path,
  canonicalLang: SiteLanguage = lang,
): Metadata["alternates"] {
  return {
    canonical: url(canonicalLang, canonical),
    languages: {
      "x-default": url("ja", canonical),
      ja: url("ja", canonical),
      en: url("en", canonical),
      ar: url("ar", canonical),
    },
  };
}
