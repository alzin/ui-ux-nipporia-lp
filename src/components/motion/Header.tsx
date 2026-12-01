"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { languageOptions } from "@/content/header/languageOptions";
import { Wordmark } from "./Brand";
import { MotionToggle } from "./MotionToggle";
import { StyleSwitcher } from "./StyleSwitcher";
import { useHomePath } from "@/lib/motion/stylePref";

export default function Header() {
  const { c, localizePath, lang } = useMotionCopy();
  const { setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const home = useHomePath();

  useEffect(() => setOpen(false), [pathname]);

  // anchors point at the current style page when on one, else the home page in the remembered style
  const base = /\/concept\/(map|seal)/.test(pathname ?? "") ? pathname!.replace(/^\/(ja|en|ar)/, "") : home;
  const links = [
    { href: localizePath(`${base}#fields`), label: c.nav.fields },
    { href: localizePath(`${base}#works`), label: c.nav.works },
    { href: localizePath(`${base}#about`), label: c.nav.about },
    { href: localizePath("/blogs"), label: c.footer.blog },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper print:hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:bg-nano focus:px-3 focus:py-2 focus:text-ink"
      >
        {c.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href={localizePath(home)} aria-label={c.nav.home} className="flex h-11 items-center">
          <Wordmark tone="onDark" className="h-[22px] w-auto md:h-6" title="Nipporia" />
        </Link>

        <nav aria-label={c.nav.menu} className="hidden items-center gap-7 text-[15px] lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="np-link py-2">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MotionToggle />
          <div className="hidden items-center sm:flex" role="group" aria-label="Language">
            {languageOptions.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => setLang(o.value)}
                aria-pressed={o.value === lang}
                aria-label={o.title}
                className={`h-11 min-w-[40px] px-2 font-unb text-[12px] tracking-wider transition-colors ${
                  o.value === lang ? "text-nano" : "text-mute-dark hover:text-paper"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <Link
            href={localizePath(`${base}#contact`)}
            className="hidden h-11 items-center bg-nano px-5 text-[15px] font-bold text-ink transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="np-menu"
            aria-label={open ? c.nav.close : c.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute inset-x-0 top-0 h-[3px] bg-paper transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-[3px] bg-paper transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="np-menu" hidden={!open} className="border-t border-ink-2 bg-ink px-5 pb-6 lg:hidden">
        <nav aria-label={c.nav.menu} className="flex flex-col">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="border-b border-ink-2 py-4 text-lg">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex items-center gap-1" role="group" aria-label="Language">
          {languageOptions.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setLang(o.value)}
              aria-pressed={o.value === lang}
              className={`h-11 px-3 text-sm ${o.value === lang ? "bg-paper text-ink" : "text-paper"}`}
            >
              {o.title}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <StyleSwitcher variant="inline" />
        </div>
        <Link
          href={localizePath(`${base}#contact`)}
          className="mt-6 flex h-12 items-center justify-center bg-nano font-bold text-ink"
        >
          {c.nav.cta}
        </Link>
      </div>
    </header>
  );
}
