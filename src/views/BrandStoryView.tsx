import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_CHAPTERS, BrandChapter } from '../data/brandStory';
import { WovenBackdrop } from '../components/04-content/WovenBackdrop';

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
    <div className="relative min-h-[calc(100vh-72px)] bg-[#CAB29A] text-[#2C241E] py-8 sm:py-12 px-4 sm:px-8 overflow-hidden">
      <WovenBackdrop textureOpacityClassName="opacity-[0.22]" />

      {/* Desktop Editorial Layout: Sticky Indigo TOC Rail (Card C) + Paper Broadsheet (Card A) */}
      <div className="relative z-10 max-w-[1100px] mx-auto hidden lg:flex gap-10 items-start">
        {/* Sticky TOC Rail (Warm Editorial Translucent Linen Glass) */}
        <aside className="w-[240px] bg-[#E3DDD5]/[0.86] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_2px_10px_rgba(44,36,30,0.08)] p-6 sticky top-[96px] flex flex-col gap-4 rounded-none text-[#2C241E]">
          <p className="font-mono font-bold text-[11px] text-[#993333] uppercase tracking-wider">
            THE EDITORIAL CHAPTERS
          </p>

          <nav className="flex flex-col gap-2.5" aria-label="Editorial Chapters">
            {chapterAnchors.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveChapterIndex(item.id)}
                className={`text-left font-mono text-[11px] uppercase tracking-wider transition-colors py-1.5 px-2 ${
                  activeChapterIndex === item.id
                    ? 'font-bold bg-[#993333] text-[#FAFAFA]'
                    : 'text-[#2C241E]/85 hover:text-[#993333]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#2C241E]/15">
            <button
              type="button"
              onClick={() => navigateTo('GALLERY')}
              className="font-mono text-[10px] text-[#2C241E]/80 hover:text-[#993333] uppercase tracking-wider transition-colors"
            >
              ← RETURN TO GALLERY
            </button>
          </div>
        </aside>

        {/* Curatorial Broadsheet Column on Card A Paper Surface */}
        <article className="flex-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-8 lg:p-12 space-y-10 rounded-none">
          {/* Active Chapter Header Card */}
          <div className="border-b border-[#E3DDD5] pb-6 space-y-2">
            <p className="font-mono text-[11px] text-[#993333] uppercase tracking-wider font-bold">
              CHAPTER 0{activeChapterIndex + 1} · {activeChapter.subtitle}
            </p>
            <h1 className="font-serif font-bold text-4xl text-[#2C241E] leading-tight">
              {activeChapter.title}
            </h1>
          </div>

          {/* Chapter Paragraphs on high-contrast Paper */}
          <div className="font-sans text-[15px] text-[#2C241E] leading-[26px] space-y-4">
            {activeChapter.paragraphs.map((para: string, idx: number) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Archival Documentation Image Still */}
          {activeChapter.image && (
            <div className="relative w-full aspect-[16/9] bg-[#E3DDD5] border border-[#E3DDD5] p-2 overflow-hidden">
              <img
                src={activeChapter.image}
                alt={activeChapter.imageCaption}
                className="w-full h-full object-cover object-center"
              />
              <div className="pt-2 px-1 font-mono text-[10px] text-[#2C241E] font-bold uppercase">
                {activeChapter.imageCaption}
              </div>
            </div>
          )}

          {/* Pull Quote (Card B Linen Panel) */}
          {activeChapter.pullQuote && (
            <blockquote className="bg-[#E3DDD5] border-l-2 border-l-[#993333] p-6 my-6 font-serif italic text-2xl text-[#2C241E] leading-relaxed">
              &ldquo;{activeChapter.pullQuote}&rdquo;
            </blockquote>
          )}

          {/* Next Chapter Traversal */}
          <div className="border-t border-[#E3DDD5] pt-6 flex items-center justify-between font-mono text-xs">
            <button
              type="button"
              disabled={activeChapterIndex === 0}
              onClick={() => setActiveChapterIndex(activeChapterIndex - 1)}
              className="text-[#2C241E]/75 hover:text-[#993333] disabled:opacity-30 disabled:cursor-not-allowed uppercase tracking-wider transition-colors font-semibold"
            >
              ← PREVIOUS CHAPTER
            </button>

            <span className="text-[#2C241E] font-bold">
              0{activeChapterIndex + 1} / 0{BRAND_CHAPTERS.length}
            </span>

            <button
              type="button"
              disabled={activeChapterIndex === BRAND_CHAPTERS.length - 1}
              onClick={() => setActiveChapterIndex(activeChapterIndex + 1)}
              className="px-4 py-2 bg-[#1C2A39] text-[#FAFAFA] hover:bg-[#993333] font-bold disabled:opacity-30 disabled:cursor-not-allowed uppercase tracking-wider transition-colors"
            >
              NEXT CHAPTER →
            </button>
          </div>
        </article>
      </div>

      {/* Mobile Editorial Article Stream */}
      <div className="relative z-10 lg:hidden max-w-md mx-auto w-full flex flex-col gap-6 rounded-none">
        <div className="bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 space-y-5 text-[#2C241E]">
          <div className="space-y-1.5 border-b border-[#E3DDD5] pb-4">
            <p className="font-mono text-[10px] text-[#993333] uppercase tracking-wider font-bold">
              CHAPTER 0{activeChapterIndex + 1} OF 0{BRAND_CHAPTERS.length} · {activeChapter.subtitle}
            </p>
            <h2 className="font-serif font-bold text-3xl text-[#2C241E] leading-tight">
              {activeChapter.title}
            </h2>
          </div>

          <div className="font-sans text-sm text-[#2C241E] leading-relaxed space-y-3">
            {activeChapter.paragraphs.map((para: string, idx: number) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {activeChapter.image && (
            <div className="relative w-full aspect-[16/9] bg-[#E3DDD5] p-1.5 overflow-hidden">
              <img
                src={activeChapter.image}
                alt={activeChapter.imageCaption}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Mobile Next Chapter Button */}
        {activeChapterIndex < BRAND_CHAPTERS.length - 1 ? (
          <button
            type="button"
            onClick={() => setActiveChapterIndex(activeChapterIndex + 1)}
            className="w-full h-[52px] bg-[#1C2A39] text-[#FAFAFA] font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 rounded-none hover:bg-[#993333] transition-colors"
          >
            <span>CONTINUE TO 0{activeChapterIndex + 2}. {BRAND_CHAPTERS[activeChapterIndex + 1].title.split(':')[0]}</span>
            <span>↓</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigateTo('GALLERY')}
            className="w-full h-[52px] bg-[#1C2A39] text-[#FAFAFA] font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center rounded-none hover:bg-[#993333] transition-colors"
          >
            RETURN TO CENTRAL GALLERY →
          </button>
        )}
      </div>
    </div>
  );
};
