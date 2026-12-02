import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_CHAPTERS, BrandChapter } from '../data/brandStory';

export const BrandStoryView: React.FC = () => {
  const { navigateTo } = useNavigation();
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);

  const activeChapter: BrandChapter = BRAND_CHAPTERS[activeChapterIndex] || BRAND_CHAPTERS[0];

  const chapterAnchors = [
    { id: 0, label: '01. MITTKA' },
    { id: 1, label: '02. THREAD DETAILS' },
    { id: 2, label: '03. DRESS DETAILS' },
    { id: 3, label: '04. PRODUCT DETAILS' },
    { id: 4, label: '05. WORKING CATALOG' },
  ];

  return (
    <div className="relative min-h-[calc(100vh-72px)] bg-linen text-warm-black py-8 sm:py-12 px-4 sm:px-8">
      {/* Desktop Editorial Layout: Sticky TOC Rail + Curatorial Broadsheet (Figma 5:36) */}
      <div className="max-w-[1100px] mx-auto hidden lg:flex gap-10 items-start">
        {/* Sticky TOC Rail (Figma 5:49) */}
        <aside className="w-[220px] bg-paper/90 border border-neutral-300 p-5 sticky top-[96px] flex flex-col gap-4 rounded-none">
          <p className="font-mono font-bold text-[11px] text-clay-red uppercase tracking-wider">
            THE EDITORIAL CHAPTERS
          </p>

          <nav className="flex flex-col gap-2.5" aria-label="Editorial Chapters">
            {chapterAnchors.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveChapterIndex(item.id)}
                className={`text-left font-mono text-[11px] uppercase tracking-wider transition-colors py-1 ${
                  activeChapterIndex === item.id
                    ? 'font-bold text-indigo-navy'
                    : 'text-warm-black/65 hover:text-warm-black'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-neutral-200">
            <button
              type="button"
              onClick={() => navigateTo('GALLERY')}
              className="font-mono text-[10px] text-warm-black/70 hover:text-indigo-navy uppercase tracking-wider transition-colors"
            >
              ← RETURN TO GALLERY
            </button>
          </div>
        </aside>

        {/* Curatorial Broadsheet Column (Figma 5:56) */}
        <article className="flex-1 bg-paper border border-neutral-300 p-12 lg:p-16 space-y-10 rounded-none">
          {/* Active Chapter Header (Figma 5:57) */}
          <div className="space-y-2 border-b border-neutral-200 pb-6">
            <p className="font-mono text-[11px] text-clay-red uppercase tracking-wider">
              CHAPTER 0{activeChapterIndex + 1} · {activeChapter.subtitle}
            </p>
            <h1 className="font-serif font-bold text-4xl text-warm-black leading-tight">
              {activeChapter.title}
            </h1>
          </div>

          {/* Chapter Paragraphs (Figma 5:60) */}
          <div className="font-sans text-[15px] text-warm-black/85 leading-[26px] space-y-4">
            {activeChapter.paragraphs.map((para: string, idx: number) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Archival Documentation Image Still (Figma 5:61) */}
          {activeChapter.image && (
            <div className="relative w-full aspect-[16/9] bg-linen border border-neutral-300 overflow-hidden">
              <img
                src={activeChapter.image}
                alt={activeChapter.imageCaption}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-2 left-2 bg-paper/90 px-2 py-0.5 font-mono text-[10px] text-warm-black/70 border border-neutral-300 uppercase">
                {activeChapter.imageCaption}
              </div>
            </div>
          )}

          {/* Pull Quote */}
          {activeChapter.pullQuote && (
            <blockquote className="border-l-2 border-clay-red pl-6 py-2 my-6 font-serif italic text-2xl text-warm-black/90 leading-relaxed">
              &ldquo;{activeChapter.pullQuote}&rdquo;
            </blockquote>
          )}

          {/* Next Chapter Traversal */}
          <div className="border-t border-neutral-200 pt-6 flex items-center justify-between font-mono text-xs">
            <button
              type="button"
              disabled={activeChapterIndex === 0}
              onClick={() => setActiveChapterIndex(activeChapterIndex - 1)}
              className="text-warm-black/60 hover:text-indigo-navy disabled:opacity-30 disabled:cursor-not-allowed uppercase tracking-wider transition-colors"
            >
              ← PREVIOUS CHAPTER
            </button>

            <span className="text-neutral-400">
              0{activeChapterIndex + 1} / 0{BRAND_CHAPTERS.length}
            </span>

            <button
              type="button"
              disabled={activeChapterIndex === BRAND_CHAPTERS.length - 1}
              onClick={() => setActiveChapterIndex(activeChapterIndex + 1)}
              className="text-indigo-navy hover:text-clay-red font-bold disabled:opacity-30 disabled:cursor-not-allowed uppercase tracking-wider transition-colors"
            >
              NEXT CHAPTER →
            </button>
          </div>
        </article>
      </div>

      {/* Mobile Editorial Article Stream (Figma 10:27 / 10:34) */}
      <div className="lg:hidden max-w-md mx-auto w-full bg-paper border border-neutral-300 p-6 flex flex-col gap-6 rounded-none">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] text-clay-red uppercase tracking-wider">
            CHAPTER 0{activeChapterIndex + 1} OF 0{BRAND_CHAPTERS.length} · {activeChapter.subtitle}
          </p>
          <h2 className="font-serif font-bold text-3xl text-warm-black leading-tight">
            {activeChapter.title}
          </h2>
        </div>

        <div className="font-sans text-sm text-warm-black/80 leading-relaxed space-y-3">
          {activeChapter.paragraphs.map((para: string, idx: number) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {activeChapter.image && (
          <div className="relative w-full aspect-[16/9] bg-neutral-100 border border-neutral-300 overflow-hidden">
            <img
              src={activeChapter.image}
                alt={activeChapter.imageCaption}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Mobile Next Chapter Button (Figma 10:40) */}
        {activeChapterIndex < BRAND_CHAPTERS.length - 1 ? (
          <button
            type="button"
            onClick={() => setActiveChapterIndex(activeChapterIndex + 1)}
            className="w-full h-[52px] bg-linen/60 border border-indigo-navy text-indigo-navy font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 rounded-none hover:bg-indigo-navy hover:text-paper transition-colors"
          >
            <span>CONTINUE TO 0{activeChapterIndex + 2}. {BRAND_CHAPTERS[activeChapterIndex + 1].title.split(':')[0]}</span>
            <span>↓</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigateTo('GALLERY')}
            className="w-full h-[52px] bg-indigo-navy text-paper font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center rounded-none hover:bg-clay-red transition-colors"
          >
            RETURN TO CENTRAL GALLERY →
          </button>
        )}
      </div>
    </div>
  );
};
