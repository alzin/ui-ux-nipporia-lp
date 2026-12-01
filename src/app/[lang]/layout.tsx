import { GoogleTagManager } from "@next/third-parties/google";
import "@/styles/globals.css";
import "@/styles/motion.css";
import Header from "@/components/motion/Header";
import Footer from "@/components/motion/Footer";
// import TawkChat from "@/components/common/components/TawkChat";
import { SchemaInjector } from "@/components/common/components/SchemaInjector";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { isRTL, resolveSiteLanguage } from "@/i18n/serverLanguage";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/jsonld";
import { resolveFontConfig, jetBrainsMono, zenKaku, unbounded } from "@/lib/fonts";
import { generateLayoutMetadata } from "@/lib/metadata/layoutMetadata";
import { MOTION_BOOT } from "@/lib/motion/motionMode";
import { STYLE_BOOT } from "@/lib/motion/stylePref";

export { generateLayoutMetadata as generateMetadata };

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function RootLayout({
  children,
  params,
}: Readonly<LangLayoutProps>) {
  const lang = resolveSiteLanguage((await params).lang);
  const rtl = isRTL(lang);
  const { fontVariable, fontFamily } = resolveFontConfig(rtl);

  return (
    <html lang={lang} dir={rtl ? "rtl" : "ltr"} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* sets data-motion (full / calm / still) before first paint */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
        {/* a visitor who chose display style B or C goes to it from the bare home URL */}
        <script dangerouslySetInnerHTML={{ __html: STYLE_BOOT }} />
        <SchemaInjector schemas={[buildOrganizationSchema(), buildWebSiteSchema()]} />
      </head>
      <GoogleTagManager gtmId="GTM-NQGV6M9D" />

      <body
        suppressHydrationWarning
        className={`min-h-screen flex flex-col ${fontVariable} ${jetBrainsMono.variable} ${zenKaku.variable} ${unbounded.variable} bg-paper text-ink`}
        style={{ fontFamily }}
      >
        <LanguageProvider currentLang={lang}>
          <Header />
          <main id="main" className="flex-grow">{children}</main>
          <Footer />
        </LanguageProvider>
        {/* <TawkChat
          lang={lang}
          propertyId={process.env.TAWK_PROPERTY_ID ?? ""}
          widgetId={process.env.TAWK_WIDGET_ID_JA ?? ""}
        /> */}
      </body>
    </html>
  );
}
