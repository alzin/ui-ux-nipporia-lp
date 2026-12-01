"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { PageHero, READING_COLUMN } from "@/components/pages/legal/components/PageHero";
import { Bullets, InfoList } from "@/components/pages/legal/components/InfoList";

export default function BusinessOverviewPage() {
  const { t, localizePath } = useLanguage();
  const { c, rtl } = useMotionCopy();
  const ci = t.businessOverview;

  const infoRows = [
    {
      label: ci.companyName.label,
      content: <span className="font-zen text-[1.35rem] font-black leading-snug">{ci.companyName.value}</span>,
    },
    { label: ci.established.label, content: <span>{ci.established.value}</span> },
    ci.capital.value ? { label: ci.capital.label, content: <span>{ci.capital.value}</span> } : null,
    { label: ci.representative.label, content: <span>{ci.representative.value}</span> },
    ci.employees.value ? { label: ci.employees.label, content: <span>{ci.employees.value}</span> } : null,
    { label: ci.business.label, content: <Bullets items={ci.business.values} columns /> },
    {
      label: ci.address.label,
      content: (
        <address className="not-italic">
          <span className="block text-[14px] text-mute">{ci.address.postalCode}</span>
          <span className="block">{ci.address.value}</span>
        </address>
      ),
    },
  ].filter(Boolean) as { label: string; content: React.ReactNode }[];

  return (
    <>
      <PageHero
        rtl={rtl}
        breadcrumb={{ homeHref: localizePath("/"), homeLabel: ci.breadcrumbHome, current: ci.breadcrumbBusinessOverview }}
        eyebrow={c.footer.company}
        title={ci.pageTitle}
        lead={ci.heroDescription}
      />

      <section className="bg-paper">
        <div className={`${READING_COLUMN} py-14 md:py-20`}>
          <InfoList rows={infoRows} />
        </div>
      </section>
    </>
  );
}
