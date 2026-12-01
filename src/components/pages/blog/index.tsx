"use client";

import Image from "next/image";
import Link from "next/link";
import { TProcessedBlogType } from "@/types/blog.type";
import "@/styles/blog.css";
import { useLanguage } from "@/i18n/LanguageContext";
import { useMotionCopy } from "@/i18n/motion/useMotionCopy";
import { Eyebrow } from "@/components/motion/sections/Sections";
import RequirementsSheet from "./RequirementsSheet";
import { BlogTocDesktop, BlogTocMobile } from "./BlogTableOfContents";

interface IBlogPage {
  blog: TProcessedBlogType;
}

const REQUIREMENTS_SHEET_BLOG_SLUG = "development-inquiry-estimate-checklist";

const BlogPage: React.FC<IBlogPage> = ({ blog }) => {
  const { t } = useLanguage();
  const { c, localizePath, rtl } = useMotionCopy();
  const localeText = t.blogUi;
  const tags = blog.metadata.tags ?? [];
  const cover = blog.metadata.images?.[0];

  return (
    <>
      {/* header band */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14">
          <Link href={localizePath("/blogs")} className="np-link inline-flex items-center gap-2 py-2 text-sm text-mute-dark hover:text-paper">
            <span aria-hidden="true">{rtl ? "→" : "←"}</span>
            {localeText.allBlogsTitle}
          </Link>
          <div className="mt-8">
            <Eyebrow dark>
              {c.footer.blog} · {blog.metadata.date || localeText.noDate}
            </Eyebrow>
          </div>
          <h1 className="mt-6 max-w-4xl font-zen text-[clamp(1.8rem,4.4vw,3.2rem)] font-black leading-[1.3]">
            {blog.metadata.title}
          </h1>
          <ul className="mt-8 flex flex-wrap gap-2">
            {tags.length > 0 ? (
              tags.map((tag) => (
                <li key={tag} className="border border-paper/40 px-2 py-0.5 text-[12px] leading-relaxed text-paper/85">
                  {tag}
                </li>
              ))
            ) : (
              <li className="text-[12px] text-mute-dark">{localeText.noTags}</li>
            )}
          </ul>
        </div>
      </section>

      <div className="bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
          {/* cover */}
          {cover ? (
            <div className="mx-auto max-w-5xl border-2 border-ink bg-paper-2">
              <Image
                src={cover}
                alt={blog.metadata.title || localeText.blogImage}
                width={1200}
                height={600}
                sizes="(max-width: 1100px) 100vw, 1024px"
                className="block h-auto w-full"
                priority
              />
            </div>
          ) : (
            <div aria-hidden="true" className="mx-auto flex aspect-[2/1] max-w-5xl flex-col justify-between border-2 border-ink bg-paper-2 p-6 md:p-10">
              <span className="inline-block h-3 w-3 bg-nano ring-1 ring-ink" />
              <span className="line-clamp-3 font-zen text-[clamp(1.4rem,3.4vw,2.6rem)] font-black leading-snug">
                {blog.metadata.title}
              </span>
            </div>
          )}

          {/* Mobile: sticky TOC — direct child of tall container so sticky works */}
          <BlogTocMobile />

          <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-12 xl:grid-cols-[16rem_minmax(0,1fr)] xl:gap-16">
            {/* Desktop: sticky sidebar */}
            <aside className="hidden self-stretch lg:block">
              <BlogTocDesktop />
            </aside>

            <section className="min-w-0" aria-label={`${localeText.blogPost}: ${blog.metadata.title}`}>
              <article className="article max-w-[46rem]">
                <div className="article-prose" dangerouslySetInnerHTML={{ __html: blog.contentHtml }} />
                {blog.slug === REQUIREMENTS_SHEET_BLOG_SLUG && <RequirementsSheet />}
              </article>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;
