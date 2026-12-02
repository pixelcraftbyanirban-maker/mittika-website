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
    <div className="relative min-h-[calc(100vh-72px)] bg-[#CAB29A] text-[#2C241E] flex flex-col justify-between py-6 sm:py-10 px-4 overflow-hidden">
      {/* Static Pavilion Rotunda Architectural Backdrop (clean photography, no opaque scrim) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 z-0" aria-hidden="true">
        <img
          src="/assets/architecture/rotunda-pavilion.png"
          alt=""
          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02]"
        />
      </div>

      {/* User-Triggered Pavilion Spatial Motion Backdrop */}
      {isPavilionMotionActive && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45 z-0" aria-hidden="true">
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
        </div>
      )}

      {/* Architectural Pavilion Sanctuary Floor Datum */}
      <div
        className="hidden lg:block absolute inset-x-10 top-6 bottom-6 border border-[#2C241E]/20 pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Main Center Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        {/* Desktop Textile Swatch & Loupe Monolith (Card A Paper + Clay Accent) */}
        <div className="hidden md:flex flex-col justify-between w-full max-w-[620px] bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-8 rounded-none text-[#2C241E]">
          {/* Header */}
          <div className="flex items-center justify-between font-mono text-[11px] pb-4 border-b border-[#E3DDD5]">
            <span className="font-bold text-[#993333] uppercase tracking-wider">
              TEXTILE ENTRY 0{activeTextileIndex + 1} OF 0{TEXTILE_SPECIMENS.length} · DETAILS UNCONFIRMED
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[#2C241E]/80 uppercase tracking-wider">
                MATERIAL DETAILS UNCONFIRMED
              </span>
              <span className="text-[#2C241E]/30">|</span>
              {!isPavilionMotionActive ? (
                <button
                  type="button"
                  onClick={() => setIsPavilionMotionActive(true)}
                  className="font-mono text-[9px] uppercase tracking-wider text-[#1C2A39] hover:text-[#993333] transition-colors underline font-bold"
                  title="Activate Chapter 06: Pavilion Spatial Environment Motion"
                >
                  ▷ CH 06 PAVILION VISTA
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9px] text-[#993333] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                    CH 06 ACTIVE
                  </span>
                  <span className="text-[#2C241E]/30">·</span>
                  <button
                    type="button"
                    onClick={() => setIsPavilionMotionActive(false)}
                    className="font-mono text-[9px] uppercase tracking-wider text-[#1C2A39] hover:text-[#993333] transition-colors underline font-bold"
                    title="Exit Pavilion Motion"
                  >
                    ✕ EXIT
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Tactile Fabric Weave Texture Canvas */}
          <div className="relative w-full h-[250px] bg-[#CAB29A] p-5 mt-4 flex flex-col justify-between overflow-hidden group">
            {/* Background Texture Image with Loupe Zoom */}
            <img
              src={activeSpecimen.images.macro}
              alt="Unconfirmed textile image; material identification awaiting confirmation"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                isZoomed ? 'scale-175' : 'scale-100'
              }`}
            />

            {/* Top Indicator (Warm Paper Glass) */}
            <div className="relative z-10 self-start bg-[#FAFAFA]/[0.86] backdrop-blur-[10px] border border-[#2C241E]/15 border-l-2 border-l-[#993333] px-2.5 py-1 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#993333] inline-block" aria-hidden="true" />
              <span className="font-mono text-[10px] text-[#2C241E] uppercase tracking-wider font-bold">
                {isZoomed ? '2.0x OPTICAL MACRO LOUPE ACTIVE' : '1.0x OPTICAL FIELD RESOLUTION'}
              </span>
            </div>

            {/* Center Title (Warm Editorial Glass) */}
            <div className="relative z-10 self-center bg-[#FAFAFA]/[0.86] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] px-4 py-2 text-center">
              <h3 className="font-serif font-medium text-xl lg:text-2xl text-[#2C241E] leading-tight">
                Textile details awaiting confirmation
              </h3>
            </div>

            {/* Footer Details & Zoom Buttons */}
            <div className="relative z-10 flex items-center justify-between pt-2">
              <span className="bg-[#FAFAFA]/[0.86] backdrop-blur-[10px] border border-[#2C241E]/15 px-2.5 py-1 font-mono text-[10px] text-[#2C241E] tracking-wider">
                Textile details awaiting confirmation
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  className={`h-[36px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors rounded-none ${
                    isZoomed
                      ? 'bg-[#993333] text-[#FAFAFA] font-bold'
                      : 'bg-[#FAFAFA] text-[#2C241E] border border-[#1C2A39]/30 hover:border-[#993333]'
                  }`}
                >
                  + 2.0x ZOOM
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  className={`h-[36px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors rounded-none ${
                    !isZoomed
                      ? 'bg-[#993333] text-[#FAFAFA] font-bold'
                      : 'bg-[#FAFAFA] text-[#2C241E] border border-[#1C2A39]/30 hover:border-[#993333]'
                  }`}
                >
                  1.0x RESET
                </button>
              </div>
            </div>
          </div>

          {/* Footer Metadata & Trigger */}
          <div className="flex items-center justify-between pt-5">
            <div className="flex flex-col gap-1">
              <p className="font-sans font-medium text-[13px] text-[#2C241E]">
                Textile details awaiting confirmation
              </p>
              <p className="font-mono text-[11px] text-[#993333] font-bold uppercase tracking-tight">
                RELATED CATALOG LINKS AWAITING CONFIRMATION
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenDossier}
              className="h-[44px] px-5 bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider transition-colors border border-[#1C2A39] hover:border-[#993333] rounded-none flex items-center justify-center"
            >
              VIEW TEXTILE ENTRY →
            </button>
          </div>
        </div>

        {/* Mobile Textile Card (Card A Paper + Clay Accent) */}
        <div className="md:hidden w-full max-w-[360px] bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 flex flex-col gap-4 rounded-none text-[#2C241E]">
          {/* Header */}
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="font-bold text-[#993333] uppercase tracking-wider">
              WORKING TEXTILE ENTRY 0{activeTextileIndex + 1} OF 0{TEXTILE_SPECIMENS.length}
            </span>
            <div className="flex items-center gap-1.5">
              {!isPavilionMotionActive ? (
                <button
                  type="button"
                  onClick={() => setIsPavilionMotionActive(true)}
                  className="font-mono text-[9px] text-[#1C2A39] font-bold uppercase tracking-wider underline"
                >
                  ▷ CH 06 VISTA
                </button>
              ) : (
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[8px] text-[#993333] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                    CH 06
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPavilionMotionActive(false)}
                    className="font-mono text-[9px] text-[#1C2A39] font-bold uppercase tracking-wider underline"
                  >
                    ✕ EXIT
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Canvas */}
          <div className="relative w-full h-[220px] bg-[#CAB29A] p-4 flex flex-col justify-between overflow-hidden">
            <img
              src={activeSpecimen.images.macro}
              alt="Unconfirmed textile image; material identification awaiting confirmation"
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
                isZoomed ? 'scale-175' : 'scale-100'
              }`}
            />

            <span className="relative z-10 self-start bg-[#FAFAFA]/[0.86] backdrop-blur-[10px] border border-[#2C241E]/15 border-l-2 border-l-[#993333] px-2 py-0.5 font-mono text-[10px] text-[#2C241E] uppercase inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#993333] inline-block" aria-hidden="true" />
              {isZoomed ? '2.0x MACRO LOUPE (TOUCH PAN)' : '1.0x OPTICAL FIELD'}
            </span>

            <h3 className="relative z-10 self-center bg-[#FAFAFA]/[0.86] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] px-3 py-1.5 font-serif font-bold text-base text-[#2C241E] leading-tight">
              Textile details awaiting confirmation
            </h3>

            <div className="relative z-10 flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className={`h-[36px] px-3 font-mono text-[10px] uppercase tracking-wider rounded-none ${
                  isZoomed ? 'bg-[#993333] text-[#FAFAFA] font-bold' : 'bg-[#FAFAFA] text-[#2C241E] border border-[#1C2A39]/30'
                }`}
              >
                + 2.0x ZOOM
              </button>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className={`h-[36px] px-3 font-mono text-[10px] uppercase tracking-wider rounded-none ${
                  !isZoomed ? 'bg-[#993333] text-[#FAFAFA] font-bold' : 'bg-[#FAFAFA] text-[#2C241E] border border-[#1C2A39]/30'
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
            className="w-full h-[48px] bg-[#1C2A39] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider border border-[#1C2A39] flex items-center justify-center rounded-none hover:bg-[#993333] hover:border-[#993333]"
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
