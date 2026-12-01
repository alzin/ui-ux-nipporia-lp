import Link from "next/link";
import type { SiteLanguage } from "@/i18n/languageConfig";
import { isRTL } from "@/i18n/languageConfig";
import { localizePath } from "@/i18n/localizedPath";
import { getMotionCopy } from "@/i18n/motion";
import { PageHero, READING_COLUMN } from "../components/PageHero";
import { Bullets } from "../components/InfoList";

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
  /** a custom body (the 特定商取引法 list); without it the sections render as an article */
  children?: React.ReactNode;
}

const sectionId = (i: number) => `s${i + 1}`;

function TocList({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="space-y-0.5">
      {sections.map((s, i) => (
        <li key={s.title}>
          <a
            href={`#${sectionId(i)}`}
            className="block border-s-2 border-transparent py-1.5 ps-3 text-[14px] leading-snug text-ink/80 transition-colors hover:border-ink hover:text-ink focus-visible:border-ink focus-visible:text-ink focus-visible:outline-none"
          >
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Privacy policy, terms of service and 特定商取引法: a hero with the dates, then a centred
 * reading column. Articles get a sticky table of contents on desktop and a collapsible one on phones.
 */
export function LegalPageLayout({ content, lang, children }: LegalPageLayoutProps) {
  const rtl = isRTL(lang);
  const c = getMotionCopy(lang);
  const sections = content.sections ?? [];

  return (
    <>
      <PageHero
        rtl={rtl}
        back={{ href: localizePath(lang, "/"), label: c.nav.home }}
        eyebrow={c.footer.legal}
        title={content.pageTitle}
        meta={[content.establishedDate, content.updatedDate]}
      />

      <section className="bg-paper">
        <div className={`${READING_COLUMN} py-14 md:py-20`}>
          {children ? (
            children
          ) : (
            <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
              {/* desktop: sticky contents */}
              <aside className="hidden lg:block print:hidden">
                <nav aria-labelledby="toc-desktop" className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pb-4">
                  <p id="toc-desktop" className="mb-3 flex items-center gap-2.5 text-[13px] font-bold">
                    <span aria-hidden="true" className="inline-block h-2 w-2 bg-nano ring-1 ring-ink" />
                    {c.legal.toc}
                  </p>
                  <TocList sections={sections} />
                </nav>
              </aside>

              <div className="min-w-0">
                {/* phone and tablet: collapsible contents */}
                <details className="group mb-10 border-y border-ink/25 lg:hidden print:hidden">
                  <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 text-[14px] font-bold [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="inline-block h-2 w-2 bg-nano ring-1 ring-ink" />
                      {c.legal.toc}
                    </span>
                    <span aria-hidden="true" className="font-unb text-lg leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <nav aria-label={c.legal.toc} className="pb-4">
                    <TocList sections={sections} />
                  </nav>
                </details>

                <article className="max-w-[42rem]">
                  {sections.map((section, i) => {
                    const id = sectionId(i);
                    return (
                      <section
                        key={section.title}
                        aria-labelledby={id}
                        className="np-legal-section border-t border-ink/25 py-8 first:border-t-0 first:pt-0 md:py-10"
                      >
                        <h2
                          id={id}
                          className="group flex scroll-mt-24 items-baseline gap-3 font-zen text-[clamp(1.15rem,2.2vw,1.4rem)] font-black leading-snug"
                        >
                          <span>{section.title}</span>
                          <Link
                            href={`#${id}`}
                            aria-label={`${c.legal.anchor}: ${section.title}`}
                            className="font-unb text-[0.75em] font-normal text-mute opacity-0 transition-opacity hover:text-ink focus-visible:opacity-100 group-hover:opacity-100 print:hidden"
                          >
                            #
                          </Link>
                        </h2>
                        <div className="mt-4 space-y-3 text-[16px] leading-[1.95] [line-break:strict]">
                          {section.paragraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                          {section.listItems ? (
                            <div className="pt-1">
                              <Bullets items={section.listItems} />
                            </div>
                          ) : null}
                        </div>
                      </section>
                    );
                  })}
                </article>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
