"use client";

import { TMetaData } from "@/types/blog.type";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

interface IBlogCardProps {
  slug: string;
  metadata: TMetaData;
  priority?: boolean;
}

const BlogCard = ({ slug, metadata, priority = false }: IBlogCardProps) => {
  const { t, localizePath } = useLanguage();
  const localeText = t.blogUi;
  const title = metadata.title || localeText.untitled;
  const description = metadata.description || localeText.noDescription;
  const date = metadata.date || localeText.noDate;
  const images = metadata.images || [];
  const tags = metadata.tags || [];

  return (
    <Link
      key={slug}
      href={localizePath(`/blogs/${slug}`)}
      aria-label={`${localeText.readPost}: ${title}`}
      className="group flex h-full flex-col border-2 border-ink bg-paper transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_#121212]"
    >
      {images[0] ? (
        <div className="relative aspect-video w-full overflow-hidden border-b-2 border-ink bg-paper-2">
          <Image
            src={images[0]}
            alt={title}
            width={1200}
            height={675}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="h-full w-full object-cover"
            loading={priority ? "eager" : "lazy"}
            priority={priority}
          />
        </div>
      ) : (
        <div aria-hidden="true" className="flex aspect-video w-full items-end border-b-2 border-ink bg-paper-2 p-5">
          <span className="line-clamp-3 font-zen text-xl font-black leading-snug">{title}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="font-unb text-[11px] tracking-[0.16em] text-mute">{date}</p>
        <h2 className="mt-3 line-clamp-2 font-zen text-xl font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {title}
        </h2>
        <p className="mt-3 line-clamp-3 text-[15px] leading-[1.8] text-mute">{description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {tags.length > 0 ? (
            tags.map((tag) => (
              <span key={tag} className="border border-ink px-2 py-0.5 text-[12px] leading-relaxed">
                {tag}
              </span>
            ))
          ) : (
            <span className="text-[12px] text-mute">{localeText.noTags}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
