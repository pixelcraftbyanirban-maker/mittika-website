import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BrandLogo } from '../components/04-content/BrandLogo';

export const EntranceThresholdView: React.FC = () => {
  const { navigateTo, triggerSpatialTransition, isSpatialTransitioning } = useNavigation();

  const handleEnterGallery = () => {
    if (isSpatialTransitioning) return;
    triggerSpatialTransition('GALLERY', 'ENTRANCE_DOOR');
  };

  return (
    <section className="relative min-h-[calc(100vh-72px)] bg-[#CAB29A] text-[#2C241E] flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-8 lg:px-12 overflow-hidden">
      {/* Editorial Sanctuary Static Architectural Backdrop (Priority 2: clean photography, no opaque scrim) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 z-0" aria-hidden="true">
        <img
          src="/assets/architecture/entrance-sanctuary.png"
          alt=""
          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
        />
      </div>

      {/* Desktop Architectural Two-Column Composition */}
      <div className="relative z-10 max-w-[1360px] mx-auto w-full hidden lg:grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
        {/* Left Column: Card A Paper Plate Monolith */}
        <div className="lg:col-span-5 xl:col-span-5 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 flex flex-col items-center text-center gap-3 rounded-none text-[#2C241E]">
          <div className="relative w-full aspect-[4/5] max-h-[46vh] bg-[#CAB29A] overflow-hidden">
            <img
              src="/assets/models/earthy-editorial-portrait.png"
              alt="Editorial image; product association awaiting Mittka confirmation"
              className="w-full h-full object-cover object-top filter brightness-[0.95] contrast-[1.05]"
            />
          </div>
          <div className="w-10 h-0.5 bg-[#E8A365]" aria-hidden="true" />
          <BrandLogo variant="original" className="h-6 w-auto mx-auto" />
          <h3 className="font-serif font-bold text-2xl sm:text-[26px] text-[#2C241E] leading-tight">
            Modern Dresses
          </h3>
          <div className="font-sans font-normal text-xs sm:text-[13px] text-[#2C241E] leading-relaxed max-w-sm">
            <p>Modern-day dresses made using traditional thread.</p>
            <p className="mt-1 text-[#2C241E]/80">Product and material details are awaiting confirmation.</p>
          </div>
          <p className="font-mono text-[9px] text-[#2C241E]/75 uppercase tracking-widest text-center pt-2 border-t border-[#E3DDD5] w-full">
            EDITORIAL IMAGE · PRODUCT ASSOCIATION AWAITING CONFIRMATION
          </p>
        </div>

        {/* Right Column: Curatorial Monologue directly on #CAB29A background (preserving negative space) */}
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col gap-6 pl-4 xl:pl-8">
          <p className="font-mono font-bold text-xs uppercase tracking-widest text-[#993333]">
            MODERN DRESSES · TRADITIONAL THREAD
          </p>

          <h1 className="font-serif font-bold text-6xl xl:text-7xl text-[#2C241E] tracking-[0.05em] leading-[1.05]">
            Mittka
          </h1>

          <p className="font-mono font-bold text-sm tracking-wider text-[#2C241E] uppercase">
            MODERN DRESSES · TRADITIONAL THREAD
          </p>

          <div className="w-full max-w-[600px] h-0.5 bg-[#E8A365]" />

          <div className="font-sans font-normal text-[15px] xl:text-[16px] text-[#2C241E] leading-[26px] max-w-xl space-y-4">
            <p>
              Mittka creates modern-day dresses using traditional thread. Details about specific dresses and materials are awaiting confirmation.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              disabled={isSpatialTransitioning}
              aria-busy={isSpatialTransitioning}
              onClick={handleEnterGallery}
              className="h-[52px] px-8 bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-xs uppercase tracking-widest transition-colors duration-200 border border-[#1C2A39] hover:border-[#993333] flex items-center justify-center rounded-none disabled:opacity-75 disabled:cursor-wait"
            >
              {isSpatialTransitioning ? 'ENTERING SANCTUARY... ↷' : 'ENTER THE GALLERY →'}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('LOOKBOOK')}
              className="font-mono font-bold text-[11px] text-[#2C241E] hover:text-[#993333] uppercase tracking-widest transition-colors py-2 px-1"
            >
              EXPLORE COLLECTION LOOKBOOK →
            </button>
          </div>

          <p className="font-mono text-[10px] text-[#993333] font-bold uppercase tracking-wider pt-2">
            WORKING CATALOG · PRODUCT DETAILS AWAITING CONFIRMATION
          </p>
        </div>
      </div>

      {/* Mobile Portal Monolith Composition */}
      <div className="relative z-10 lg:hidden max-w-md mx-auto w-full">
        <div className="bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-7 flex flex-col items-center text-center gap-3.5 rounded-none text-[#2C241E]">
          <p className="font-mono text-[9px] sm:text-[10px] text-[#993333] uppercase tracking-widest font-bold">
            MODERN DRESSES · TRADITIONAL THREAD
          </p>

          <div className="space-y-1.5 flex flex-col items-center">
            <BrandLogo variant="original" className="h-8 sm:h-10 w-auto mx-auto" />
            <h1 className="sr-only">Mittka</h1>
            <p className="font-serif font-medium text-xl sm:text-2xl text-[#2C241E]/85 italic leading-snug">
              Modern Dresses, Traditional Thread
            </p>
          </div>

          <div className="relative w-full aspect-[4/5] max-h-[34vh] bg-[#CAB29A] overflow-hidden my-0.5">
            <img
              src="/assets/models/earthy-editorial-portrait.png"
              alt="Editorial image; product association awaiting Mittka confirmation"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <p className="font-sans text-xs sm:text-[13px] text-[#2C241E] leading-relaxed max-w-xs">
            Modern-day dresses made using traditional thread. Product and material details are awaiting confirmation.
          </p>

          <button
            type="button"
            disabled={isSpatialTransitioning}
            aria-busy={isSpatialTransitioning}
            onClick={handleEnterGallery}
            className="w-full h-[52px] bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-xs uppercase tracking-widest transition-colors duration-200 border border-[#1C2A39] hover:border-[#993333] flex items-center justify-center rounded-none disabled:opacity-75 disabled:cursor-wait"
          >
            {isSpatialTransitioning ? 'ENTERING SANCTUARY... ↷' : 'ENTER THE GALLERY →'}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('LOOKBOOK')}
            className="font-sans font-medium text-xs text-[#2C241E] hover:text-[#993333] underline decoration-1 underline-offset-4"
          >
            Explore Collection Index
          </button>
        </div>
      </div>
    </section>
  );
};
