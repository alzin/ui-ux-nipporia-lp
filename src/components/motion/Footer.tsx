"use client";

import Link from "next/link";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { socialLinks } from "@/content/social";
import { Wordmark } from "./Brand";

export default function Footer() {
  const { c, localizePath } = useMotionCopy();
  const year = new Date().getFullYear();
  const cols = [
    {
      title: c.nav.services,
      links: c.stage.stations.map((st) => ({ href: `/services/${st.id}`, label: st.name })),
    },
    {
      title: c.footer.explore,
      links: [
        { href: "/#fields", label: c.nav.fields },
        { href: "/#works", label: c.nav.works },
        { href: "/blogs", label: c.footer.blog },
        { href: "/#contact", label: c.nav.contact },
      ],
    },
    { title: c.footer.company, links: [{ href: "/business-overview", label: c.footer.overview }] },
    {
      title: c.footer.legal,
      links: [
        { href: "/privacy-policy", label: c.footer.privacy },
        { href: "/terms-of-service", label: c.footer.terms },
        { href: "/commerce-disclosure", label: c.footer.commerce },
      ],
    },
  ];

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1280px] px-5 pb-28 pt-16 md:px-8 md:pb-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr_1fr_1fr]">
          <div>
            <Wordmark tone="onDark" className="h-8 w-auto" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-mute-dark">{c.footer.tagline}</p>
            <a href={`mailto:${c.contact.email}`} className="np-link mt-5 inline-block py-2 font-unb text-sm">
              {c.contact.email}
            </a>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h2 className="font-unb text-[11px] uppercase tracking-[0.2em] text-nano">{col.title}</h2>
              <ul className="mt-4 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={localizePath(l.href)} className="np-link inline-block py-2 text-[15px]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-ink-2 pt-8 md:flex-row md:items-center">
          <p className="text-sm text-mute-dark">© {year} Nipporia</p>
          <div className="flex gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-11 w-11 items-center justify-center text-mute-dark transition-colors hover:text-nano"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={s.pathD} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
