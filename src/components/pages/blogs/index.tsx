"use client";

import Link from "next/link";
import { TBlogType } from "@/types/blog.type";
import BlogCard from "./components/BlogCard";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { useReveal } from "@/lib/motion/useReveal";
import { Eyebrow } from "@/components/motion/sections/Sections";

interface IIndexProps {
  blogs: TBlogType[];
}

const BlogsPage: React.FC<IIndexProps> = ({ blogs }) => {
  useReveal();
  const { t } = useLanguage();
  const { c, localizePath, rtl } = useMotionCopy();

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
            <Eyebrow dark>
              {c.footer.blog} · {String(blogs.length).padStart(2, "0")}
            </Eyebrow>
          </div>
          <h1 className="mt-6 font-zen text-[clamp(2rem,5vw,3.8rem)] font-black leading-tight">{t.blogUi.allBlogsTitle}</h1>
        </div>
      </section>

      <section aria-label={t.blogUi.allBlogsAria} className="bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map(({ slug, metadata }, index) => (
              <li key={slug} className="np-reveal">
                <BlogCard metadata={metadata} slug={slug} priority={index === 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default BlogsPage;
