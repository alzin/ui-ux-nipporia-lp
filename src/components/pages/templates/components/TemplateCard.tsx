"use client";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";

export interface TemplateItem {
  title: string;
  description: string;
  category: string;
  tags: string[];
  previewImage: string;
  liveUrl: string;
  theme: "light" | "dark";
}

export default function TemplateCard({ template }: { template: TemplateItem }) {
  const { t, lang } = useLanguage();
  const isRTL = lang === "ar";

  return (
    <a
      href={template.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col border-2 border-ink bg-paper text-start transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_#121212]"
    >
      {/* Preview image with browser frame */}
      <div className="relative">
        <div className="flex items-center gap-2 border-b-2 border-ink bg-ink px-4 py-2.5 text-paper">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-nano" />
          <span aria-hidden="true" className="h-2.5 w-2.5 border border-paper/50" />
          <span aria-hidden="true" className="h-2.5 w-2.5 border border-paper/50" />
          <span dir="ltr" className="ms-3 flex-1 truncate text-start font-mono text-[11px] text-mute-dark">
            {template.liveUrl.replace(/^https?:\/\//, "")}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-paper-2">
          <Image
            src={template.previewImage}
            alt={template.title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 767px) 100vw, 50vw"
          />
          {/* Theme badge */}
          <span
            className={`absolute top-3 end-3 border-2 border-ink px-2.5 py-0.5 font-unb text-[10px] uppercase tracking-[0.16em] ${
              template.theme === "dark" ? "bg-ink text-paper" : "bg-paper text-ink"
            }`}
          >
            {template.theme === "dark" ? "Dark" : "Light"}
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="flex items-center gap-3 font-unb text-[11px] uppercase tracking-[0.2em] text-mute">
          <span aria-hidden="true" className="inline-block h-2 w-2 bg-nano ring-1 ring-ink" />
          {template.category}
        </p>

        <h2 className="mt-3 font-zen text-xl font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {template.title}
        </h2>

        <p className="mt-3 line-clamp-2 text-[15px] leading-[1.8] text-mute">{template.description}</p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {template.tags.map((tag) => (
            <span key={tag} className="border border-ink px-2 py-0.5 text-[12px] leading-relaxed">
              {tag}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-2 self-start pt-6 font-bold">
          <span className="bg-nano px-3 py-1.5 text-ink">{t.templatesPage.viewLive}</span>
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
            {isRTL ? "←" : "→"}
          </span>
        </span>
      </div>
    </a>
  );
}
