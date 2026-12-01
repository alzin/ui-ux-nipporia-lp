import ja from "./ja";
import en from "./en";
import ar from "./ar";
import type { SiteLanguage } from "@/i18n/languageConfig";
import type { MotionCopy } from "./types";

export const motionCopy: Record<SiteLanguage, MotionCopy> = { ja, en, ar };

export const getMotionCopy = (lang: SiteLanguage): MotionCopy => motionCopy[lang] ?? ja;

export type { MotionCopy } from "./types";
