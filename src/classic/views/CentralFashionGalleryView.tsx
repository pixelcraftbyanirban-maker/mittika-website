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
    <div className="relative min-h-[calc(100vh-72px)] bg-linen text-warm-black flex flex-col justify-between overflow-hidden">
      {/* VISTA MODE: Architectural Colonnade Space (Figma 3:25) */}
      {galleryViewMode === 'VISTA' && (
        <div className="relative flex-1 flex items-center justify-center py-6 sm:py-10 px-4">
          {/* Static Architectural Colonnade Backdrop by Default */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 z-0" aria-hidden="true">
            <img
              src="/assets/architecture/wide-gallery.png"
              alt=""
              className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-linen/55 mix-blend-multiply pointer-events-none" />
          </div>

          {/* User-Triggered Spatial Motion Backdrop (Active only when user explicitly explores) */}
          {activeGalleryVideo && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 z-0" aria-hidden="true">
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
              <div className="absolute inset-0 bg-linen/50 mix-blend-multiply pointer-events-none" />
            </div>
          )}

          {/* Architectural Colonnade Pier A (Left) - Desktop Only (Figma 3:38) */}
          <div
            className="hidden xl:block absolute left-[60px] top-[40px] bottom-[100px] w-[120px] bg-linen/60 border border-neutral-300 pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Architectural Colonnade Pier B (Right) - Desktop Only (Figma 3:39) */}
          <div
            className="hidden xl:block absolute right-[60px] top-[40px] bottom-[100px] w-[120px] bg-linen/60 border border-neutral-300 pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Desktop Monumental Limestone Plinth Card (Figma 3:40) */}
          <div className="hidden md:flex flex-col justify-between w-full max-w-[540px] bg-paper border border-neutral-300 p-8 rounded-none z-10">
            {/* Top Meta Row (Figma 3:41) */}
            <div className="flex items-center justify-between font-mono text-[11px] pb-4">
              <span className="font-bold text-clay-red uppercase tracking-wider">
                WORKING ENTRY 0{activePlinthIndex + 1} OF 0{GARMENT_CATALOG.length}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-warm-black/55 uppercase tracking-wider">
                  WORKING CATALOG ENTRY · DETAILS UNCONFIRMED
                </span>
                <span className="text-neutral-300">|</span>
                {spatialExperienceMode === 'none' ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('exploration')}
                      className="font-mono text-[9px] uppercase tracking-wider text-indigo-navy hover:text-clay-red transition-colors underline font-bold"
                      title="Activate Chapter 04: The Gallery Vista Colonnade Contemplation"
                    >
                      ▷ CH 04 VISTA
                    </button>
                    <span className="text-neutral-300">·</span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('traversal')}
                      className="font-mono text-[9px] uppercase tracking-wider text-warm-black/70 hover:text-indigo-navy transition-colors underline font-medium"
                      title="Activate Chapter 03: The Collection Corridor Traversal"
                    >
                      ▷ CH 03 CORRIDOR
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-ochre font-bold uppercase tracking-wider">
                      {spatialExperienceMode === 'exploration' ? '● CH 04: VISTA' : '● CH 03: CORRIDOR'}
                    </span>
                    <span className="text-neutral-300">·</span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('none')}
                      className="font-mono text-[9px] uppercase tracking-wider text-clay-red hover:text-warm-black transition-colors underline font-bold"
                      title="Return to static plinth inspection"
                    >
                      ✕ RETURN
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sculptural Garment Canvas (Figma 3:44) */}
            <div className="relative w-full h-[260px] bg-linen/50 border border-neutral-300 flex flex-col items-center justify-center p-4 overflow-hidden group">
              <img
                src={currentGarment.images.primary}
                alt="Unconfirmed working catalog image; product match awaiting Mittka confirmation"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-warm-black/25 pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
                <h3 className="font-serif font-medium text-2xl text-paper">
                  {currentGarment.title}
                </h3>
                <button
                  type="button"
                  onClick={handleInspectCurrentGarment}
                  className="h-[40px] px-5 bg-indigo-navy hover:bg-clay-red active:bg-warm-black text-paper font-mono font-bold text-[11px] uppercase tracking-wider transition-colors border border-indigo-navy hover:border-clay-red rounded-none flex items-center justify-center"
                >
                  INSPECT GARMENT ⊕
                </button>
              </div>
            </div>

            {/* Bottom Meta Row (Figma 3:48) */}
            <div className="flex items-center justify-between pt-5">
              <div className="flex flex-col gap-1">
                <p className="font-sans font-medium text-[13px] text-warm-black">
                  Material details awaiting confirmation
                </p>
                <p className="font-mono text-[11px] text-warm-black/60 tracking-tight">
                  {currentGarment.formattedPrice} · WORKING CATALOG
                </p>
              </div>

              <button
                type="button"
                onClick={handleInspectCurrentGarment}
                className="h-[36px] px-4 bg-linen/50 border border-indigo-navy hover:bg-indigo-navy hover:text-paper text-indigo-navy font-mono font-bold text-[10px] uppercase tracking-wider transition-colors rounded-none flex items-center justify-center"
              >
                DETAILS →
              </button>
            </div>
          </div>

          {/* Mobile Garment Plinth Card (Figma 9:16 / 9:23) */}
          <div className="relative z-10 md:hidden w-full max-w-[360px] bg-paper border border-neutral-300 p-5 flex flex-col gap-3.5 rounded-none">
            {/* Top Row: EXHIBIT 01 OF 05 | Interactive Spatial Explore */}
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="font-bold text-clay-red uppercase tracking-wider">
                WORKING ENTRY 0{activePlinthIndex + 1} OF 0{GARMENT_CATALOG.length}
              </span>
              <div className="flex items-center gap-1.5">
                {spatialExperienceMode === 'none' ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('exploration')}
                      className="font-mono text-[9px] text-indigo-navy font-bold uppercase tracking-wider underline"
                      title="Chapter 04 Vista"
                    >
                      ▷ CH 04
                    </button>
                    <span className="text-neutral-300">·</span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('traversal')}
                      className="font-mono text-[9px] text-warm-black/70 font-medium uppercase tracking-wider underline"
                      title="Chapter 03 Corridor"
                    >
                      ▷ CH 03
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[8px] text-ochre font-bold uppercase tracking-wider">
                      {spatialExperienceMode === 'exploration' ? '● CH 04' : '● CH 03'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSpatialExperienceMode('none')}
                      className="font-mono text-[9px] text-clay-red font-bold uppercase tracking-wider underline"
                    >
                      ✕ RETURN
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Canvas */}
            <div className="relative w-full h-[210px] bg-linen/60 border border-neutral-300 flex flex-col items-center justify-center p-3 overflow-hidden">
              <img
                src={currentGarment.images.primary}
                alt="Unconfirmed working catalog image; product match awaiting Mittka confirmation"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-warm-black/30 pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center gap-2.5 text-center">
                <h3 className="font-serif font-bold text-xl text-paper drop-shadow">
                  {currentGarment.title}
                </h3>
                <button
                  type="button"
                  onClick={handleInspectCurrentGarment}
                  className="h-[40px] px-4 bg-indigo-navy text-paper font-mono font-bold text-[10px] uppercase tracking-wider border border-indigo-navy rounded-none flex items-center justify-center"
                >
                  INSPECT GARMENT ⊕
                </button>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-1">
              <span className="font-mono font-bold text-xs text-indigo-navy">
                {currentGarment.formattedPrice} · WORKING CATALOG
              </span>
              <button
                type="button"
                onClick={handleInspectCurrentGarment}
                className="h-[40px] px-4 bg-linen/60 border border-indigo-navy text-indigo-navy font-mono font-bold text-[10px] uppercase tracking-wider rounded-none"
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

      {/* Gallery Bottom Control Bar (Figma 3:54) */}
      <footer className="w-full bg-paper/95 border-t border-neutral-300 h-[56px] px-6 sm:px-12 flex items-center justify-between z-20">
        {/* Plinth Traversal Controls (Figma 3:55) */}
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <button
            type="button"
            onClick={handlePrevPlinth}
            className="text-warm-black/60 hover:text-indigo-navy font-normal uppercase tracking-wider transition-colors py-2"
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
                    ? 'bg-indigo-navy ring-1 ring-indigo-navy'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
          <span className="text-neutral-300">|</span>
          <button
            type="button"
            onClick={handleNextPlinth}
            className="text-indigo-navy hover:text-clay-red font-bold uppercase tracking-wider transition-colors py-2"
          >
            NEXT PLINTH →
          </button>
        </div>

        {/* View Switcher Controls (Figma 3:59) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setGalleryViewMode('VISTA')}
            className={`h-[32px] px-3 font-mono text-[10px] uppercase tracking-wider transition-colors rounded-none border ${
              galleryViewMode === 'VISTA'
                ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                : 'bg-paper text-warm-black/70 border-neutral-300 hover:border-neutral-400'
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
                ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                : 'bg-paper text-warm-black/70 border-neutral-300 hover:border-neutral-400'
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
                ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                : 'bg-paper text-warm-black/70 border-neutral-300 hover:border-neutral-400'
            }`}
          >
            ▦ INDEX
          </button>
        </div>
      </footer>
    </div>
  );
};
