"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";

const Index: React.FC = () => {
  const { t } = useLanguage();
  const { c, localizePath } = useMotionCopy();
  const localeText = t.notFoundPage;

  return (
    <section className="flex min-h-[calc(100svh-4rem)] items-center bg-paper">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 py-16 md:grid-cols-[auto_minmax(0,1fr)] md:items-end md:gap-16 md:px-8 md:py-24">
        <h1 className="relative inline-block self-start font-zen text-[clamp(6rem,22vw,14rem)] font-black leading-[0.85] tracking-[-0.02em]">
          404
          <span
            aria-hidden="true"
            className="absolute -end-[0.12em] -top-[0.02em] inline-block h-[0.14em] w-[0.14em] bg-nano ring-2 ring-ink"
          />
        </h1>
        <div className="max-w-md border-t-2 border-ink pt-6 md:pb-3">
          <p className="font-zen text-[clamp(1.2rem,2.4vw,1.6rem)] font-bold leading-snug">{localeText.message}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localizePath("/")}
              className="inline-flex h-12 items-center border-2 border-ink bg-nano px-6 font-bold text-ink transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#121212]"
            >
              {localeText.backHome}
            </Link>
            <Link
              href={localizePath("/blogs")}
              className="inline-flex h-12 items-center border-2 border-ink px-6 font-bold transition-colors hover:bg-ink hover:text-paper"
            >
              {c.footer.blog}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
