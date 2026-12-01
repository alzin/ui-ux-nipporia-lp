import Link from "next/link";
import type { SiteLanguage } from "@/i18n/languageConfig";
import { isRTL } from "@/i18n/languageConfig";
import { localizePath } from "@/i18n/localizedPath";
import { getMotionCopy } from "@/i18n/motion";
import { Eyebrow } from "@/components/motion/sections/Sections";

type LegalSection = {
  title: string;
  paragraphs: string[];
  listItems?: string[];
};

type LegalContent = {
  pageTitle: string;
  sections?: LegalSection[];
  establishedDate: string;
  updatedDate: string;
};

interface LegalPageLayoutProps {
  content: LegalContent;
  lang: SiteLanguage;
  children?: React.ReactNode;
}

export function LegalPageLayout({ content, lang, children }: LegalPageLayoutProps) {
  const rtl = isRTL(lang);
  const c = getMotionCopy(lang);

  return (
    <>
      {/* header band */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14">
          <Link href={localizePath(lang, "/")} className="np-link inline-flex items-center gap-2 py-2 text-sm text-mute-dark hover:text-paper">
            <span aria-hidden="true">{rtl ? "→" : "←"}</span>
            {c.nav.home}
          </Link>
          <div className="mt-8">
            <Eyebrow dark>{c.footer.legal}</Eyebrow>
          </div>
          <h1 className="mt-6 font-zen text-[clamp(1.9rem,4.6vw,3.4rem)] font-black leading-tight">{content.pageTitle}</h1>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-[46rem]">
            {children ?? (
              <ol className="border-t-2 border-ink">
                {content.sections?.map((section) => (
                  <li key={section.title} className="border-b border-ink/25 py-8 md:py-10">
                    <section>
                      <h2 className="flex items-start gap-3 font-zen text-[clamp(1.2rem,2.4vw,1.5rem)] font-black leading-snug">
                        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 mt-[0.45em] flex-shrink-0 bg-nano ring-1 ring-ink" />
                        <span>{section.title}</span>
                      </h2>

                      {section.paragraphs.map((paragraph, index) => (
                        <p
                          key={`${section.title}-${index}`}
                          className={`text-start text-[16px] leading-[1.95] ${index > 0 ? "mt-3" : "mt-4"}`}
                        >
                          {paragraph}
                        </p>
                      ))}

                      {section.listItems ? (
                        <ul className="mt-4 space-y-2 ps-1">
                          {section.listItems.map((item) => (
                            <li key={item} className="flex gap-3 text-[16px] leading-[1.85]">
                              <span aria-hidden="true" className="mt-[0.75em] inline-block h-1.5 w-1.5 flex-shrink-0 bg-ink" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-12 border-t-2 border-ink pt-6 text-end text-[14px] text-mute">
              <p>{content.establishedDate}</p>
              <p>{content.updatedDate}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
