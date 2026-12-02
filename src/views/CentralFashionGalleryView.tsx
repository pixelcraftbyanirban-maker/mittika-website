import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { GARMENT_CATALOG } from '../data/catalog';
import { Garment } from '../types';
import { ExhibitCard } from '../components/04-content/ExhibitCard';
import { AmbientVideo } from '../components/04-content/AmbientVideo';
import { VIDEO_CATALOG } from '../data/videos';

export const CentralFashionGalleryView: React.FC = () => {
  const {
    galleryViewMode,
    setGalleryViewMode,
    activePlinthIndex,
    setPlinthIndex,
    openProductDrawer,
    isAnyOverlayOpen,
    isSpatialTransitioning,
  } = useNavigation();

  // Controlled spatial exploration state (zero autoplay by default)
  const [spatialExperienceMode, setSpatialExperienceMode] = useState<
    'none' | 'exploration' | 'traversal'
  >('none');

  const currentGarment: Garment = GARMENT_CATALOG[activePlinthIndex] || GARMENT_CATALOG[0];

  const handleNextPlinth = () => {
    setPlinthIndex((activePlinthIndex + 1) % GARMENT_CATALOG.length);
  };

  const handlePrevPlinth = () => {
    setPlinthIndex(
      (activePlinthIndex - 1 + GARMENT_CATALOG.length) % GARMENT_CATALOG.length
    );
  };

  // Keyboard navigation for Plinths (ArrowLeft / ArrowRight)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (isAnyOverlayOpen) return;
      if (galleryViewMode !== 'VISTA') return;

      if (e.key === 'ArrowRight') {
        handleNextPlinth();
      } else if (e.key === 'ArrowLeft') {
        handlePrevPlinth();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePlinthIndex, galleryViewMode, isAnyOverlayOpen]);

  const handleInspectCurrentGarment = () => {
    setSpatialExperienceMode('none');
    openProductDrawer(currentGarment);
  };

  const activeGalleryVideo =
    spatialExperienceMode === 'exploration'
      ? VIDEO_CATALOG.galleryVista
      : spatialExperienceMode === 'traversal'
      ? VIDEO_CATALOG.galleryCorridor
      : null;

  return (
    <div className="relative min-h-[calc(100vh-72px)] bg-[#CAB29A] text-[#2C241E] flex flex-col justify-between overflow-hidden">
      {/* VISTA MODE: Architectural Colonnade Space */}
      {galleryViewMode === 'VISTA' && (
        <div className="relative flex-1 flex items-center justify-center py-6 sm:py-10 px-4">
          {/* Static Architectural Colonnade Backdrop (clean photography over #CAB29A fallback) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40 z-0" aria-hidden="true">
            <img
              src="/assets/architecture/wide-gallery.png"
              alt=""
              className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
            />
          </div>

          {/* User-Triggered Spatial Motion Backdrop (Active only when user explicitly explores) */}
          {activeGalleryVideo && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45 z-0" aria-hidden="true">
              <AmbientVideo
                key={activeGalleryVideo.canonicalPath}
                src={activeGalleryVideo.canonicalPath}
                fallbackSrc={activeGalleryVideo.originalPath}
                poster={activeGalleryVideo.poster}
                className="w-full h-full"
                objectFit="cover"
                preload="metadata"
                isActive={
                  spatialExperienceMode !== 'none' &&
                  galleryViewMode === 'VISTA' &&
                  !isAnyOverlayOpen &&
                  !isSpatialTransitioning
                }
                ariaLabel={
                  spatialExperienceMode === 'exploration'
                    ? 'Chapter 04: The Gallery Vista Spatial Colonnade Contemplation'
                    : 'Chapter 03: The Collection Corridor Architectural Traversal'
                }
              />
            </div>
          )}

          {/* Architectural Colonnade Pier A (Left) - Desktop Only */}
          <div
            className="hidden xl:block absolute left-[60px] top-[40px] bottom-[100px] w-[120px] border border-[#2C241E]/15 pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Architectural Colonnade Pier B (Right) - Desktop Only */}
          <div
            className="hidden xl:block absolute right-[60px] top-[40px] bottom-[100px] w-[120px] border border-[#2C241E]/15 pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Desktop Monumental Plinth Card (Card A Paper + Clay Accent) */}
          <div className="hidden md:flex flex-col justify-between w-full max-w-[540px] bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-8 rounded-none z-10 text-[#2C241E]">
            {/* Top Meta Row */}
            <div className="flex items-center justify-between font-mono text-[11px] pb-4 border-b border-[#E3DDD5]">
              <span className="font-bold text-[#993333] uppercase tracking-wider">
                WORKING ENTRY 0{activePlinthIndex + 1} OF 0{GARMENT_CATALOG.length}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[#2C241E]/80 uppercase tracking-wider">
                  WORKING CATALOG ENTRY · DETAILS UNCONFIRMED
                </span>
                <span className="text-[#2C241E]/30">|</span>
                {spatialExperienceMode === 'none' ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('exploration')}
                      className="font-mono text-[9px] uppercase tracking-wider text-[#1C2A39] hover:text-[#993333] transition-colors underline font-bold"
                      title="Activate Chapter 04: The Gallery Vista Colonnade Contemplation"
                    >
                      ▷ CH 04 VISTA
                    </button>
                    <span className="text-[#2C241E]/30">·</span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('traversal')}
                      className="font-mono text-[9px] uppercase tracking-wider text-[#2C241E]/80 hover:text-[#993333] transition-colors underline font-medium"
                      title="Activate Chapter 03: The Collection Corridor Traversal"
                    >
                      ▷ CH 03 CORRIDOR
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-[#993333] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                      {spatialExperienceMode === 'exploration' ? 'CH 04: VISTA' : 'CH 03: CORRIDOR'}
                    </span>
                    <span className="text-[#2C241E]/30">·</span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('none')}
                      className="font-mono text-[9px] uppercase tracking-wider text-[#1C2A39] hover:text-[#993333] transition-colors underline font-bold"
                      title="Return to static plinth inspection"
                    >
                      ✕ RETURN
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sculptural Garment Canvas — Uncropped Object-Contain Proportions */}
            <div className="relative w-full h-[320px] bg-[#E3DDD5]/65 border border-[#E3DDD5] p-3 mt-4 overflow-hidden flex items-center justify-center group">
              <img
                src={currentGarment.images.primary}
                alt="Unconfirmed working catalog image; product match awaiting Mittka confirmation"
                className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
            </div>

            {/* Garment Title & Quick Inspect Strip (Warm Editorial Linen Surface) */}
            <div className="flex items-center justify-between gap-3 bg-[#E3DDD5]/[0.82] border border-[#2C241E]/15 border-l-2 border-l-[#993333] px-4 py-2.5 mt-3">
              <h3 className="font-serif font-medium text-lg sm:text-xl text-[#2C241E] truncate">
                {currentGarment.title}
              </h3>
              <button
                type="button"
                onClick={handleInspectCurrentGarment}
                className="h-[34px] px-4 bg-[#993333] hover:bg-[#1C2A39] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider transition-colors rounded-none flex items-center justify-center shrink-0"
              >
                INSPECT ⊕
              </button>
            </div>

            {/* Bottom Meta Row */}
            <div className="flex items-center justify-between pt-5">
              <div className="flex flex-col gap-1">
                <p className="font-sans font-medium text-[13px] text-[#2C241E]">
                  Material details awaiting confirmation
                </p>
                <p className="font-mono text-[11px] text-[#993333] font-bold tracking-tight">
                  {currentGarment.formattedPrice} · WORKING CATALOG
                </p>
              </div>

              <button
                type="button"
                onClick={handleInspectCurrentGarment}
                className="h-[36px] px-4 bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider transition-colors rounded-none flex items-center justify-center"
              >
                DETAILS →
              </button>
            </div>
          </div>

          {/* Mobile Garment Plinth Card (Card A Paper + Clay Accent) */}
          <div className="relative z-10 md:hidden w-full max-w-[360px] bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 flex flex-col gap-3.5 rounded-none text-[#2C241E]">
            {/* Top Row */}
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="font-bold text-[#993333] uppercase tracking-wider">
                WORKING ENTRY 0{activePlinthIndex + 1} OF 0{GARMENT_CATALOG.length}
              </span>
              <div className="flex items-center gap-1.5">
                {spatialExperienceMode === 'none' ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('exploration')}
                      className="font-mono text-[9px] text-[#1C2A39] font-bold uppercase tracking-wider underline"
                      title="Chapter 04 Vista"
                    >
                      ▷ CH 04
                    </button>
                    <span className="text-[#2C241E]/30">·</span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('traversal')}
                      className="font-mono text-[9px] text-[#2C241E]/80 font-medium uppercase tracking-wider underline"
                      title="Chapter 03 Corridor"
                    >
                      ▷ CH 03
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[8px] text-[#993333] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                      {spatialExperienceMode === 'exploration' ? 'CH 04' : 'CH 03'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('none')}
                      className="font-mono text-[9px] text-[#1C2A39] font-bold uppercase tracking-wider underline"
                    >
                      ✕ RETURN
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Uncropped Garment Canvas */}
            <div className="relative w-full h-[260px] bg-[#E3DDD5]/65 border border-[#E3DDD5] p-2.5 overflow-hidden flex items-center justify-center">
              <img
                src={currentGarment.images.primary}
                alt="Unconfirmed working catalog image; product match awaiting Mittka confirmation"
                className="w-full h-full object-contain object-center"
              />
            </div>

            <div className="flex items-center justify-between gap-2 bg-[#E3DDD5]/[0.82] border border-[#2C241E]/15 border-l-2 border-l-[#993333] px-3 py-2">
              <h3 className="font-serif font-bold text-base text-[#2C241E] truncate">
                {currentGarment.title}
              </h3>
              <button
                type="button"
                onClick={handleInspectCurrentGarment}
                className="h-[32px] px-3 bg-[#993333] hover:bg-[#1C2A39] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider rounded-none flex items-center justify-center shrink-0"
              >
                INSPECT ⊕
              </button>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-1">
              <span className="font-mono font-bold text-xs text-[#993333]">
                {currentGarment.formattedPrice} · WORKING CATALOG
              </span>
              <button
                type="button"
                onClick={handleInspectCurrentGarment}
                className="h-[40px] px-4 bg-[#1C2A39] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider rounded-none hover:bg-[#993333]"
              >
                DETAILS →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BROADSHEET MODE (Full-Bleed Curatorial List) */}
      {galleryViewMode === 'BROADSHEET' && (
        <div className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8">
          {GARMENT_CATALOG.map((garment: Garment) => (
            <ExhibitCard key={garment.id} garment={garment} layout="broadsheet" />
          ))}
        </div>
      )}

      {/* INDEX MODE (12-Column Grid) */}
      {galleryViewMode === 'INDEX' && (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {GARMENT_CATALOG.map((garment: Garment) => (
              <ExhibitCard key={garment.id} garment={garment} layout="grid" />
            ))}
          </div>
        </div>
      )}

      {/* Gallery Bottom Control Bar */}
      <footer className="w-full bg-[#FAFAFA] border-t border-[#2C241E]/20 h-[56px] px-6 sm:px-12 flex items-center justify-between z-20">
        {/* Plinth Traversal Controls */}
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <button
            type="button"
            onClick={handlePrevPlinth}
            className="text-[#2C241E]/75 hover:text-[#993333] font-normal uppercase tracking-wider transition-colors py-2"
          >
            ← PREV PLINTH
          </button>
          <div className="hidden sm:flex items-center gap-1.5 px-1" aria-label="Plinth Exhibits">
            {GARMENT_CATALOG.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Jump to Plinth Exhibit 0${idx + 1}`}
                onClick={() => setPlinthIndex(idx)}
                className={`w-2 h-2 transition-colors ${
                  activePlinthIndex === idx
                    ? 'bg-[#993333] ring-1 ring-[#993333]'
                    : 'bg-[#CAB29A] hover:bg-[#993333]/60'
                }`}
              />
            ))}
          </div>
          <span className="text-[#2C241E]/25">|</span>
          <button
            type="button"
            onClick={handleNextPlinth}
            className="text-[#993333] hover:text-[#2C241E] font-bold uppercase tracking-wider transition-colors py-2"
          >
            NEXT PLINTH →
          </button>
        </div>

        {/* View Switcher Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setGalleryViewMode('VISTA')}
            className={`h-[32px] px-3 font-mono text-[10px] uppercase tracking-wider transition-colors rounded-none border ${
              galleryViewMode === 'VISTA'
                ? 'bg-[#993333] text-[#FAFAFA] border-[#993333] font-bold'
                : 'bg-[#FAFAFA] text-[#2C241E] border-[#2C241E]/25 hover:border-[#993333]'
            }`}
          >
            ❖ VISTA
          </button>
          <button
            type="button"
            onClick={() => {
              setSpatialExperienceMode('none');
              setGalleryViewMode('BROADSHEET');
            }}
            className={`h-[32px] px-3 font-mono text-[10px] uppercase tracking-wider transition-colors rounded-none border ${
              galleryViewMode === 'BROADSHEET'
                ? 'bg-[#993333] text-[#FAFAFA] border-[#993333] font-bold'
                : 'bg-[#FAFAFA] text-[#2C241E] border-[#2C241E]/25 hover:border-[#993333]'
            }`}
          >
            ▤ BROADSHEET
          </button>
          <button
            type="button"
            onClick={() => {
              setSpatialExperienceMode('none');
              setGalleryViewMode('INDEX');
            }}
            className={`h-[32px] px-3 font-mono text-[10px] uppercase tracking-wider transition-colors rounded-none border ${
              galleryViewMode === 'INDEX'
                ? 'bg-[#993333] text-[#FAFAFA] border-[#993333] font-bold'
                : 'bg-[#FAFAFA] text-[#2C241E] border-[#2C241E]/25 hover:border-[#993333]'
            }`}
          >
            ▦ INDEX
          </button>
        </div>
      </footer>
    </div>
  );
};
