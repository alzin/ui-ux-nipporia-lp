"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

interface TocHeading {
  id: string;
  text: string;
  level: number;
}

function useTocHeadings() {
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const article = document.querySelector("article.article");
    if (!article) return;

    const elements = article.querySelectorAll("h2, h3");
    const items: TocHeading[] = [];

    elements.forEach((el, index) => {
      if (!el.id) {
        el.id = `heading-${index}`;
      }
      items.push({
        id: el.id,
        text: el.textContent || "",
        level: el.tagName === "H2" ? 2 : 3,
      });
    });

    setHeadings(items);
    if (items.length > 0) setActiveId(items[0].id);
  }, []);

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (visible.length > 0) {
        const sorted = visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        );
        setActiveId(sorted[0].target.id);
      }
    },
    []
  );

  useEffect(() => {
    if (headings.length === 0) return;

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: "-80px 0px -60% 0px",
      threshold: 0.1,
    });

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [headings, handleIntersect]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      // 4rem site header, plus the sticky TOC bar on phones
      const offset = window.innerWidth < 1024 ? 136 : 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      // only glide when the visitor allows full motion (html[data-motion])
      const motion = document.documentElement.dataset.motion;
      window.scrollTo({ top, behavior: !motion || motion === "full" ? "smooth" : "auto" });
      setActiveId(id);
    }
  };

  return { headings, activeId, scrollTo };
}

function TocList({
  headings,
  activeId,
  scrollTo,
  onItemClick,
}: {
  headings: TocHeading[];
  activeId: string;
  scrollTo: (id: string) => void;
  onItemClick?: () => void;
}) {
  return (
    <ul>
      {headings.map(({ id, text, level }) => (
        <li key={id}>
          <button
            onClick={() => {
              scrollTo(id);
              onItemClick?.();
            }}
            aria-current={activeId === id ? "location" : undefined}
            className={`
              flex min-h-[44px] w-full items-center border-s-4 py-2 pe-3 text-start text-[14px] transition-colors duration-150
              ${level === 3 ? "ps-7" : "ps-3"}
              ${activeId === id
                ? "border-nano bg-paper-2 font-bold text-ink"
                : "border-transparent text-mute hover:bg-paper-2 hover:text-ink"
              }
            `}
          >
            <span className="line-clamp-2 leading-snug">{text}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Desktop: sticky sidebar */
export function BlogTocDesktop() {
  const { t } = useLanguage();
  const { headings, activeId, scrollTo } = useTocHeadings();

  if (headings.length === 0) return null;

  return (
    <nav
      className="sticky top-24 w-full border-2 border-ink bg-paper"
      aria-label={t.blogUi.tableOfContents}
    >
      <h2 className="flex items-center gap-3 border-b-2 border-ink px-4 py-3 text-[14px] font-bold">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-nano ring-1 ring-ink" />
        {t.blogUi.tableOfContents}
      </h2>
      <div className="max-h-[calc(100vh-11rem)] overflow-y-auto py-2">
        <TocList headings={headings} activeId={activeId} scrollTo={scrollTo} />
      </div>
    </nav>
  );
}

/** Mobile: inline after image, sticky to top on scroll */
export function BlogTocMobile() {
  const { t } = useLanguage();
  const { headings, activeId, scrollTo } = useTocHeadings();
  const [isExpanded, setIsExpanded] = useState(false);

  const activeHeading = headings.find((h) => h.id === activeId);

  if (headings.length === 0) return null;

  return (
    <nav
      className="sticky top-16 z-30 mt-8 border-2 border-ink bg-paper lg:hidden"
      aria-label={t.blogUi.tableOfContents}
    >
      {/* Toggle bar: shows current section */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 text-start transition-colors duration-150 active:bg-paper-2"
        aria-expanded={isExpanded}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 flex-shrink-0 bg-nano ring-1 ring-ink" />
          <span className="truncate text-[13px] font-bold">
            {activeHeading?.text || t.blogUi.tableOfContents}
          </span>
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
          aria-hidden="true"
          className={`flex-shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
        >
          <polyline points="6 8 10 12 14 8" />
        </svg>
      </button>

      {/* Expanded: heading list */}
      {isExpanded && (
        <div className="max-h-[60vh] overflow-y-auto border-t-2 border-ink py-2">
          <TocList
            headings={headings}
            activeId={activeId}
            scrollTo={scrollTo}
            onItemClick={() => setIsExpanded(false)}
          />
        </div>
      )}
    </nav>
  );
}

export default BlogTocDesktop;
