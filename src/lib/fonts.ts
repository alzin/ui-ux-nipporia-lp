import { Noto_Sans_JP, Noto_Sans_Arabic, JetBrains_Mono, Zen_Kaku_Gothic_New, Unbounded } from "next/font/google";

export const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-jp",
  preload: true,
});

export const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-arabic",
  preload: true,
});

export const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  preload: false,
});

export function resolveFontConfig(rtl: boolean): {
  fontVariable: string;
  fontFamily: string;
} {
  return rtl
    ? {
      fontVariable: notoSansArabic.variable,
      fontFamily: 'var(--font-noto-sans-arabic), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    }
    : {
      fontVariable: notoSansJP.variable,
      fontFamily: 'var(--font-noto-sans-jp), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    };
}

/* ── Motion redesign: display faces (OFL) ── */

export const zenKaku = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
  variable: "--font-zen",
  preload: false,
});

export const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-unbounded",
  preload: true,
});
