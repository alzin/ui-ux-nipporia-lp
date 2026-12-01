"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { Eyebrow } from "@/components/motion/sections/Sections";

export default function BusinessOverviewPage() {
  const { t, localizePath } = useLanguage();
  const { c, rtl } = useMotionCopy();
  const ci = t.businessOverview;

  const infoRows = [
    {
      label: ci.companyName.label,
      content: <span className="font-zen text-xl font-black">{ci.companyName.value}</span>,
    },
    {
      label: ci.established.label,
      content: <span>{ci.established.value}</span>,
    },
    ci.capital.value
      ? {
          label: ci.capital.label,
          content: <span>{ci.capital.value}</span>,
        }
      : null,
    {
      label: ci.representative.label,
      content: <span>{ci.representative.value}</span>,
    },
    ci.employees.value
      ? {
          label: ci.employees.label,
          content: <span>{ci.employees.value}</span>,
        }
      : null,
    {
      label: ci.business.label,
      content: (
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {ci.business.values.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="mt-[0.6em] inline-block h-1.5 w-1.5 flex-shrink-0 bg-ink" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: ci.address.label,
      content: (
        <div>
          <span className="text-sm text-mute">{ci.address.postalCode}</span>
          <br />
          <span>{ci.address.value}</span>
        </div>
      ),
    },
  ].filter(Boolean) as { label: string; content: React.ReactNode }[];

  return (
    <>
      {/* header band */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-mute-dark">
              <li>
                <Link href={localizePath("/")} className="np-link inline-block py-2 hover:text-paper">
                  {ci.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">{rtl ? "←" : "→"}</li>
              <li aria-current="page" className="py-2 text-paper">
                {ci.breadcrumbBusinessOverview}
              </li>
            </ol>
          </nav>
          <div className="mt-8">
            <Eyebrow dark>{c.footer.company}</Eyebrow>
          </div>
          <h1 className="mt-6 font-zen text-[clamp(2rem,5vw,3.8rem)] font-black leading-tight">{ci.pageTitle}</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.9] text-paper/85">{ci.heroDescription}</p>
        </div>
      </section>

      {/* company details */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <dl className="grid max-w-5xl gap-px border-2 border-ink bg-ink md:grid-cols-[minmax(10rem,16rem)_minmax(0,1fr)]">
            {infoRows.map((row) => (
              <div key={row.label} className="contents">
                <dt className="bg-paper-2 px-5 py-3 text-[14px] font-bold md:px-6 md:py-6">{row.label}</dt>
                <dd className="bg-paper px-5 py-4 text-[16px] leading-[1.85] md:px-6 md:py-6">{row.content}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
