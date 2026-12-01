"use client";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReveal } from "@/lib/motion/useReveal";
import { Eyebrow } from "@/components/motion/sections/Sections";
import TemplateCard, { type TemplateItem } from "./components/TemplateCard";

/** Static config per template (not translated) */
const templateMeta = [
  {
    previewImage: "/images/templates/real-estate-v71.webp",
    liveUrl:
      "https://website-examples-topaz.vercel.app/real-estate/v7/index.html",
    theme: "dark" as const,
  },
  {
    previewImage: "/images/templates/jsoms-redesign1.webp",
    liveUrl:
      "https://website-examples-topaz.vercel.app/jsoms-redesign/index.html",
    theme: "light" as const,
  },
];

export default function TemplatesPage() {
  useReveal();
  const { t } = useLanguage();
  const { c, localizePath, rtl } = useMotionCopy();

  // Merge translated content with static config
  const templates: TemplateItem[] = t.templatesPage.items.map((item, i) => ({
    ...item,
    ...templateMeta[i],
  }));

  return (
    <>
      {/* header band */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
          <Link href={localizePath("/")} className="np-link inline-flex items-center gap-2 py-2 text-sm text-mute-dark hover:text-paper">
            <span aria-hidden="true">{rtl ? "→" : "←"}</span>
            {c.nav.home}
          </Link>
          <div className="mt-8">
            <Eyebrow dark>{templates.length} Templates</Eyebrow>
          </div>
          <h1 className="mt-6 font-zen text-[clamp(2rem,5vw,3.8rem)] font-black leading-tight">{t.templatesPage.title}</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.9] text-paper/85">{t.templatesPage.subtitle}</p>
        </div>
      </section>

      <section id="templates" className="bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {templates.map((template) => (
              <li key={template.liveUrl} className="np-reveal min-w-0">
                <TemplateCard template={template} />
              </li>
            ))}
          </ul>

          {/* Bottom note */}
          <p className="mt-12 flex items-center gap-3 text-sm text-mute">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-ink" />
            More templates coming soon...
          </p>
        </div>
      </section>
    </>
  );
}
