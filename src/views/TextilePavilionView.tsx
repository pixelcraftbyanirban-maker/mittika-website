import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { TEXTILE_SPECIMENS } from '../data/textiles';
import { TextileSpecimen } from '../types';
import { AmbientVideo } from '../components/04-content/AmbientVideo';
import { VIDEO_CATALOG } from '../data/videos';

export const TextilePavilionView: React.FC = () => {
  const {
    openTextileDrawer,
    activeTextileIndex,
    selectTextileByIndex,
    isAnyOverlayOpen,
    isSpatialTransitioning,
  } = useNavigation();
  const [isZoomed, setIsZoomed] = useState<boolean>(true);
  const [isPavilionMotionActive, setIsPavilionMotionActive] = useState<boolean>(false);

  const activeSpecimen: TextileSpecimen =
    TEXTILE_SPECIMENS[activeTextileIndex] || TEXTILE_SPECIMENS[0];

  const handleNextSpecimen = () => {
    setIsPavilionMotionActive(false);
    selectTextileByIndex(activeTextileIndex + 1);
  };

  const handlePrevSpecimen = () => {
    setIsPavilionMotionActive(false);
    selectTextileByIndex(activeTextileIndex - 1);
  };

  // Keyboard navigation for Textile Specimen (ArrowLeft / ArrowRight)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNextSpecimen();
      } else if (e.key === 'ArrowLeft') {
        handlePrevSpecimen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTextileIndex]);

  const handleOpenDossier = () => {
    setIsPavilionMotionActive(false);
    openTextileDrawer(activeSpecimen);
  };

  return (
    <div className="relative min-h-[calc(100vh-72px)] bg-linen text-warm-black flex flex-col justify-between py-6 sm:py-10 px-4 overflow-hidden">
      {/* Static Pavilion Rotunda Architectural Backdrop by Default */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0" aria-hidden="true">
        <img
          src="/assets/architecture/rotunda-pavilion.png"
          alt=""
          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
        />
        <div className="absolute inset-0 bg-linen/55 mix-blend-multiply pointer-events-none" />
      </div>

      {/* User-Triggered Pavilion Spatial Motion Backdrop (ENV-03 Contextual Experience) */}
      {isPavilionMotionActive && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 z-0" aria-hidden="true">
          <AmbientVideo
            key={VIDEO_CATALOG.textilePavilion.canonicalPath}
            src={VIDEO_CATALOG.textilePavilion.canonicalPath}
            fallbackSrc={VIDEO_CATALOG.textilePavilion.originalPath}
            poster={VIDEO_CATALOG.textilePavilion.poster}
            className="w-full h-full"
            objectFit="cover"
            preload="metadata"
            isActive={isPavilionMotionActive && !isAnyOverlayOpen && !isSpatialTransitioning}
            ariaLabel="Chapter 06: Textile Pavilion in Fashion Gallery Rotunda Material Contemplation"
          />
          <div className="absolute inset-0 bg-linen/50 mix-blend-multiply pointer-events-none" />
        </div>
      )}

      {/* 14m Circular Oculus Beam Background (Figma 5:15) */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[40px] w-[500px] sm:w-[650px] md:w-[720px] aspect-square pointer-events-none opacity-60 z-[1]"
        style={{
          background:
            'radial-gradient(circle, rgba(250,250,250,0.85) 0%, rgba(227,221,213,0.3) 60%, rgba(227,221,213,0) 80%)',
        }}
        aria-hidden="true"
      />

      {/* Main Center Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        {/* Desktop Textile Swatch & Loupe Monolith (Figma 5:16) */}
        <div className="hidden md:flex flex-col justify-between w-full max-w-[620px] bg-paper border border-neutral-300 p-8 rounded-none">
          {/* Header (Figma 5:17) */}
          <div className="flex items-center justify-between font-mono text-[11px] pb-4">
            <span className="font-bold text-clay-red uppercase tracking-wider">
              TEXTILE ENTRY 0{activeTextileIndex + 1} OF 0{TEXTILE_SPECIMENS.length} · DETAILS UNCONFIRMED
            </span>
            <div className="flex items-center gap-2">
              <span className="text-warm-black/55 uppercase tracking-wider">
                MATERIAL DETAILS UNCONFIRMED
              </span>
              <span className="text-neutral-300">|</span>
              {!isPavilionMotionActive ? (
                <button
                  type="button"
                  onClick={() => setIsPavilionMotionActive(true)}
                  className="font-mono text-[9px] uppercase tracking-wider text-indigo-navy hover:text-clay-red transition-colors underline font-bold"
                  title="Activate Chapter 06: Pavilion Spatial Environment Motion"
                >
                  ▷ CH 06 PAVILION VISTA
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9px] text-ochre font-bold uppercase tracking-wider">
                    ● CH 06 ACTIVE
                  </span>
                  <span className="text-neutral-300">·</span>
                  <button
                    type="button"
                    onClick={() => setIsPavilionMotionActive(false)}
                    className="font-mono text-[9px] uppercase tracking-wider text-clay-red hover:text-warm-black transition-colors underline font-bold"
                    title="Exit Pavilion Motion"
                  >
                    ✕ EXIT
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Tactile Fabric Weave Texture Canvas (Figma 5:20) */}
          <div className="relative w-full h-[250px] bg-indigo-navy border border-neutral-300 p-5 flex flex-col justify-between overflow-hidden shadow-inner group">
            {/* Background Texture Image with Loupe Zoom */}
            <img
              src={activeSpecimen.images.macro}
              alt="Unconfirmed textile image; material identification awaiting confirmation"
              className={`absolute inset-0 w-full h-full object-cover object-center opacity-70 transition-transform duration-700 ease-out ${
                isZoomed ? 'scale-175' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-indigo-navy/40 pointer-events-none" />

            {/* Top Indicator */}
            <div className="relative z-10">
              <span className="font-mono text-[11px] text-ochre uppercase tracking-wider">
                {isZoomed ? '● 2.0x OPTICAL MACRO LOUPE ACTIVE' : '○ 1.0x OPTICAL FIELD RESOLUTION'}
              </span>
            </div>

            {/* Center Title */}
            <div className="relative z-10 text-center px-4">
              <h3 className="font-serif font-medium text-2xl lg:text-[28px] text-paper leading-tight">
                Textile details awaiting confirmation
              </h3>
            </div>

            {/* Footer Details & Zoom Buttons */}
            <div className="relative z-10 flex items-center justify-between pt-2 border-t border-paper/20">
              <span className="font-mono text-[10px] text-paper/70 tracking-wider">
                Textile details awaiting confirmation
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  className={`h-[36px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors rounded-none ${
                    isZoomed
                      ? 'bg-paper text-indigo-navy font-bold'
                      : 'bg-paper/20 text-paper border border-paper/40 hover:bg-paper/30'
                  }`}
                >
                  + 2.0x ZOOM
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  className={`h-[36px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors rounded-none ${
                    !isZoomed
                      ? 'bg-paper text-indigo-navy font-bold'
                      : 'bg-paper/20 text-paper border border-paper/40 hover:bg-paper/30'
                  }`}
                >
                  1.0x RESET
                </button>
              </div>
            </div>
          </div>

          {/* Footer Metadata & Trigger (Figma 5:30) */}
          <div className="flex items-center justify-between pt-5">
            <div className="flex flex-col gap-1">
              <p className="font-sans font-medium text-[13px] text-warm-black">
                Textile details awaiting confirmation
              </p>
              <p className="font-mono text-[11px] text-warm-black/60 uppercase tracking-tight">
                RELATED CATALOG LINKS AWAITING CONFIRMATION
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenDossier}
              className="h-[44px] px-5 bg-indigo-navy hover:bg-clay-red active:bg-warm-black text-paper font-mono font-bold text-[10px] uppercase tracking-wider transition-colors border border-indigo-navy hover:border-clay-red rounded-none flex items-center justify-center"
            >
              VIEW TEXTILE ENTRY →
            </button>
          </div>
        </div>

        {/* Mobile Textile Card (Figma 10:2 / 10:9) */}
        <div className="md:hidden w-full max-w-[360px] bg-paper border border-neutral-300 p-5 flex flex-col gap-4 rounded-none">
          {/* Header */}
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-bold text-clay-red uppercase tracking-wider">
              WORKING TEXTILE ENTRY 0{activeTextileIndex + 1} OF 0{TEXTILE_SPECIMENS.length}
            </span>
            <div className="flex items-center gap-1.5">
              {!isPavilionMotionActive ? (
                <button
                  type="button"
                  onClick={() => setIsPavilionMotionActive(true)}
                  className="font-mono text-[9px] text-indigo-navy font-bold uppercase tracking-wider underline"
                >
                  ▷ CH 06 VISTA
                </button>
              ) : (
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[8px] text-ochre font-bold uppercase tracking-wider">
                    ● CH 06
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPavilionMotionActive(false)}
                    className="font-mono text-[9px] text-clay-red font-bold uppercase tracking-wider underline"
                  >
                    ✕ EXIT
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Canvas */}
          <div className="relative w-full h-[220px] bg-indigo-navy border border-neutral-300 p-4 flex flex-col justify-between overflow-hidden">
            <img
              src={activeSpecimen.images.macro}
              alt="Unconfirmed textile image; material identification awaiting confirmation"
              className={`absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-500 ${
                isZoomed ? 'scale-175' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-indigo-navy/40 pointer-events-none" />

            <span className="relative z-10 font-mono text-[10px] text-ochre uppercase">
              {isZoomed ? '● 2.0x MACRO LOUPE (TOUCH PAN)' : '○ 1.0x OPTICAL FIELD'}
            </span>

            <h3 className="relative z-10 font-serif font-bold text-lg text-paper leading-tight drop-shadow">
              Textile details awaiting confirmation
            </h3>

            <div className="relative z-10 flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className={`h-[36px] px-3 font-mono text-[10px] uppercase tracking-wider rounded-none ${
                  isZoomed ? 'bg-paper text-indigo-navy font-bold' : 'bg-paper/20 text-paper border border-paper/40'
                }`}
              >
                + 2.0x ZOOM
              </button>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className={`h-[36px] px-3 font-mono text-[10px] uppercase tracking-wider rounded-none ${
                  !isZoomed ? 'bg-paper text-indigo-navy font-bold' : 'bg-paper/20 text-paper border border-paper/40'
                }`}
              >
                1.0x RESET
              </button>
            </div>
          </div>

          {/* Mobile Footer CTA */}
          <button
            type="button"
            onClick={handleOpenDossier}
            className="w-full h-[48px] bg-indigo-navy text-paper font-mono font-bold text-[10px] uppercase tracking-wider border border-indigo-navy flex items-center justify-center rounded-none"
          >
            VIEW WORKING TEXTILE ENTRY →
          </button>
        </div>
      </div>

      {/* Traversal Controls at Bottom */}
      <footer className="w-full max-w-[620px] mx-auto flex items-center justify-between font-mono text-xs pt-4 z-10">
        <button
          type="button"
          onClick={handlePrevSpecimen}
          className="text-warm-black/60 hover:text-indigo-navy font-normal uppercase tracking-wider transition-colors py-2"
        >
          ← PREV WEAVE
        </button>

        <div className="flex items-center gap-1.5" aria-label="Weave indicators">
          {TEXTILE_SPECIMENS.map((specimen, idx) => (
            <button
              key={specimen.id}
              type="button"
              aria-label={`Jump to Weave 0${idx + 1}`}
              onClick={() => {
                setIsPavilionMotionActive(false);
                selectTextileByIndex(idx);
              }}
              className={`w-2.5 h-2.5 transition-colors ${
                activeTextileIndex === idx
                  ? 'bg-indigo-navy ring-1 ring-indigo-navy'
                  : 'bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNextSpecimen}
          className="text-indigo-navy hover:text-clay-red font-bold uppercase tracking-wider transition-colors py-2"
        >
          NEXT WEAVE →
        </button>
      </footer>
    </div>
  );
};
