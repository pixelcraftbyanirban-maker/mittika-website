import React from 'react';
import { useNavigation } from '../context/NavigationContext';

export const EntranceThresholdView: React.FC = () => {
  const { navigateTo, triggerSpatialTransition, isSpatialTransitioning } = useNavigation();

  const handleEnterGallery = () => {
    if (isSpatialTransitioning) return;
    triggerSpatialTransition('GALLERY', 'ENTRANCE_DOOR');
  };

  return (
    <section className="relative min-h-[calc(100vh-72px)] bg-linen text-warm-black flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-8 lg:px-12 overflow-hidden">
      {/* Editorial Sanctuary Static Architectural Backdrop (Figma ENV-01 Ambient Sanctuary) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0" aria-hidden="true">
        <img
          src="/assets/architecture/entrance-sanctuary.png"
          alt=""
          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
        />
        <div className="absolute inset-0 bg-linen/60 mix-blend-multiply pointer-events-none" />
      </div>

      {/* Desktop Architectural Two-Column Composition (Figma 3:2 / 46:14) */}
      <div className="relative z-10 max-w-[1360px] mx-auto w-full hidden lg:grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
        {/* Left Column: Hero Focal Plate (Figma 46:15) */}
        <div className="lg:col-span-5 xl:col-span-5 bg-paper border border-neutral-300 p-5 flex flex-col gap-4 rounded-none">
          {/* Inner Image Plate (Figma 46:16) */}
          <div className="bg-indigo-navy border border-neutral-300 p-6 flex flex-col items-center text-center gap-4 relative overflow-hidden">
            <div className="relative w-full aspect-[4/5] bg-neutral-900 overflow-hidden border border-neutral-700">
              <img
                src="/assets/models/earthy-editorial-portrait.png"
                alt="Editorial image; product association awaiting Mittka confirmation"
                className="w-full h-full object-cover object-top filter brightness-[0.95] contrast-[1.05]"
              />
            </div>
            <p className="font-mono font-bold text-[11px] text-ochre uppercase tracking-widest">
              MITTKA · MODERN DRESSES
            </p>
            <h3 className="font-serif font-bold text-2xl sm:text-[28px] text-paper leading-tight">
              Modern Dresses
            </h3>
            <div className="font-sans font-normal text-xs sm:text-[13px] text-linen/85 leading-relaxed max-w-sm">
              <p>Modern-day dresses made using traditional thread.</p>
              <p className="mt-1">Product and material details are awaiting confirmation.</p>
            </div>
          </div>
          <p className="font-mono text-[10px] text-warm-black/60 uppercase tracking-widest text-center">
            EDITORIAL IMAGE · PRODUCT ASSOCIATION AWAITING CONFIRMATION
          </p>
        </div>

        {/* Right Column: Curatorial Monologue & Action Column (Figma 46:21) */}
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col gap-6 pl-4 xl:pl-8">
          <p className="font-mono font-bold text-xs uppercase tracking-widest text-clay-red">
            MODERN DRESSES · TRADITIONAL THREAD
          </p>

          <h1 className="font-serif font-bold text-6xl xl:text-7xl text-warm-black tracking-[0.05em] leading-[1.05]">
            Mittka
          </h1>

          <p className="font-mono font-bold text-sm tracking-wider text-indigo-navy uppercase">
            MODERN DRESSES · TRADITIONAL THREAD
          </p>

          <div className="w-full max-w-[600px] h-px bg-neutral-300" />

          <div className="font-sans font-normal text-[15px] xl:text-[16px] text-warm-black/85 leading-[26px] max-w-xl space-y-4">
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
              className="h-[52px] px-8 bg-indigo-navy hover:bg-clay-red active:bg-warm-black text-paper font-mono font-bold text-xs uppercase tracking-widest transition-colors duration-200 border border-indigo-navy hover:border-clay-red flex items-center justify-center rounded-none disabled:opacity-75 disabled:cursor-wait"
            >
              {isSpatialTransitioning ? 'ENTERING SANCTUARY... ↷' : 'ENTER THE GALLERY →'}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('LOOKBOOK')}
              className="font-mono font-bold text-[11px] text-warm-black/70 hover:text-indigo-navy uppercase tracking-widest transition-colors py-2 px-1"
            >
              EXPLORE COLLECTION LOOKBOOK →
            </button>
          </div>

          <p className="font-mono text-[10px] text-clay-red uppercase tracking-wider pt-2">
            WORKING CATALOG · PRODUCT DETAILS AWAITING CONFIRMATION
          </p>
        </div>
      </div>

      {/* Mobile Portal Monolith Composition (Figma 9:2 / 9:9) */}
      <div className="relative z-10 lg:hidden max-w-md mx-auto w-full">
        <div className="bg-paper border border-neutral-300 p-6 sm:p-8 flex flex-col items-center text-center gap-5 rounded-none">
          <p className="font-mono text-[9px] sm:text-[10px] text-clay-red uppercase tracking-widest font-bold">
            MODERN DRESSES · TRADITIONAL THREAD
          </p>

          <div className="space-y-1">
            <h1 className="font-serif font-bold text-4xl sm:text-5xl text-warm-black leading-tight tracking-[0.05em]">
              Mittka
            </h1>
            <p className="font-serif font-medium text-2xl text-warm-black/90 italic leading-snug">
              Modern Dresses, Traditional Thread
            </p>
          </div>

          <div className="relative w-full aspect-[4/5] bg-neutral-900 overflow-hidden border border-neutral-300 my-1">
            <img
              src="/assets/models/earthy-editorial-portrait.png"
              alt="Editorial image; product association awaiting Mittka confirmation"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <p className="font-sans text-xs sm:text-[13px] text-warm-black/75 leading-relaxed max-w-xs">
            Modern-day dresses made using traditional thread. Product and material details are awaiting confirmation.
          </p>

          <button
            type="button"
            disabled={isSpatialTransitioning}
            aria-busy={isSpatialTransitioning}
            onClick={handleEnterGallery}
            className="w-full h-[52px] bg-indigo-navy hover:bg-clay-red text-paper font-mono font-bold text-xs uppercase tracking-widest transition-colors duration-200 border border-indigo-navy hover:border-clay-red flex items-center justify-center rounded-none disabled:opacity-75 disabled:cursor-wait"
          >
            {isSpatialTransitioning ? 'ENTERING SANCTUARY... ↷' : 'ENTER THE GALLERY →'}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('LOOKBOOK')}
            className="font-sans font-medium text-xs text-warm-black/70 hover:text-indigo-navy underline decoration-1 underline-offset-4"
          >
            Explore Collection Index
          </button>
        </div>
      </div>
    </section>
  );
};
