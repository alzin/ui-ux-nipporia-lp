import "@/styles/globals.css";
import "@/styles/motion.css";
import Header from "@/components/motion/Header";
import Footer from "@/components/motion/Footer";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { DEFAULT_LANGUAGE } from "@/i18n/languageConfig";
import { isRTL } from "@/i18n/serverLanguage";
import { resolveFontConfig, jetBrainsMono, zenKaku, unbounded } from "@/lib/fonts";
import { MOTION_BOOT } from "@/lib/motion/motionMode";
import NotFoundPage from "@/components/pages/404";

export default function GlobalNotFound() {
  // Global 404s don't have a language param in the URL, so we fallback to the default
  const lang = DEFAULT_LANGUAGE;
  const rtl = isRTL(lang);
  const { fontVariable, fontFamily } = resolveFontConfig(rtl);

  return (
    <html lang={lang} dir={rtl ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        {/* sets data-motion (full / calm / still) before first paint, same as the [lang] layout */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body
        suppressHydrationWarning
        className={`min-h-screen flex flex-col ${fontVariable} ${jetBrainsMono.variable} ${zenKaku.variable} ${unbounded.variable} bg-paper text-ink`}
        style={{ fontFamily }}
      >
        <LanguageProvider currentLang={lang}>
          <Header />
          <main id="main" className="flex-grow">
            <NotFoundPage />
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
