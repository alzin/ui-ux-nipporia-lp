import Link from "next/link";
import { Eyebrow } from "@/components/motion/sections/Sections";

/** Width of the centred reading column shared by the hero and the body of the company and legal pages. */
export const READING_COLUMN = "mx-auto w-full max-w-[66rem] px-5 md:px-8";

interface PageHeroProps {
  rtl: boolean;
  /** "← Nipporia トップ" style link */
  back?: { href: string; label: string };
  /** トップ → 事業概要 style breadcrumb */
  breadcrumb?: { homeHref: string; homeLabel: string; current: string };
  eyebrow: string;
  title: string;
  lead?: string;
  /** small lines under the title, e.g. 制定日 / 最終更新日 */
  meta?: string[];
}

/** The dark band at the top of every inner page, aligned to the reading column. */
export function PageHero({ rtl, back, breadcrumb, eyebrow, title, lead, meta }: PageHeroProps) {
  return (
    <section className="np-print-hero bg-ink text-paper">
      <div className={`${READING_COLUMN} pb-14 pt-10 md:pb-20 md:pt-14`}>
        {back ? (
          <Link href={back.href} className="np-link inline-flex items-center gap-2 py-2 text-sm text-mute-dark hover:text-paper print:hidden">
            <span aria-hidden="true">{rtl ? "→" : "←"}</span>
            {back.label}
          </Link>
        ) : null}
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="print:hidden">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-mute-dark">
              <li>
                <Link href={breadcrumb.homeHref} className="np-link inline-block py-2 hover:text-paper">
                  {breadcrumb.homeLabel}
                </Link>
              </li>
              <li aria-hidden="true">{rtl ? "←" : "→"}</li>
              <li aria-current="page" className="py-2 text-paper">
                {breadcrumb.current}
              </li>
            </ol>
          </nav>
        ) : null}
        <div className="mt-8">
          <Eyebrow dark>{eyebrow}</Eyebrow>
        </div>
        <h1 className="mt-6 font-zen text-[clamp(2rem,4.8vw,3.6rem)] font-black leading-[1.2]">{title}</h1>
        {lead ? <p className="mt-6 max-w-2xl text-[16px] leading-[1.9] text-paper/85">{lead}</p> : null}
        {meta && meta.length > 0 ? (
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1 border-t border-paper/20 pt-5 text-[13px] text-mute-dark">
            {meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
