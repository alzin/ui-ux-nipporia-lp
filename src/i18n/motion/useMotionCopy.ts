"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { getMotionCopy } from "./index";

export function useMotionCopy() {
  const { lang, localizePath } = useLanguage();
  return { lang, localizePath, c: getMotionCopy(lang), rtl: lang === "ar" };
}
