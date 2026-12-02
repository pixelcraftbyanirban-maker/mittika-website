import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Drawer } from '../components/05-overlays/Drawer';
import { Badge } from '../components/04-content/Badge';
import { FeedbackNotice } from '../components/07-feedback/FeedbackNotice';
import { GARMENT_CATALOG } from '../data/catalog';
import { TEXTILE_SPECIMENS } from '../data/textiles';
import { Garment } from '../types';
import { AmbientVideo } from '../components/04-content/AmbientVideo';
import { VIDEO_CATALOG, VideoMetadata } from '../data/videos';

export const TextileDetailSheet: React.FC = () => {
  const {
    isTextileDrawerOpen,
    closeTextileDrawer,
    activeTextile,
    activeTextileIndex,
    selectTextileByIndex,
    openProductDrawer,
  } = useNavigation();
  const [isZoomed, setIsZoomed] = useState(false);
  const [displayMode, setDisplayMode] = useState<'optical' | 'motion'>('optical');

  // Reset display mode and zoom when drawer closes or specimen changes
  useEffect(() => {
    if (!isTextileDrawerOpen) {
      setDisplayMode('optical');
      setIsZoomed(false);
    }
  }, [isTextileDrawerOpen, activeTextile?.id]);

  if (!activeTextile) return null;

  // Resolve matching specimen motion video and chapter metadata
  let activeVideo: VideoMetadata | undefined;
  if (activeTextile.id === 'specimen-01') activeVideo = VIDEO_CATALOG.macroWeaveCotton;
  else if (activeTextile.id === 'specimen-02') activeVideo = VIDEO_CATALOG.macroWeaveJamdani;
  else if (activeTextile.id === 'specimen-03') activeVideo = VIDEO_CATALOG.macroWeaveKhadi;
  else if (activeTextile.id === 'specimen-04') activeVideo = VIDEO_CATALOG.macroWeaveKhadi;

  const getChapterInfo = () => {
    switch (activeTextile.id) {
      case 'specimen-01':
        return {
          chapter: 'CH 07',
          title: 'MOTION ASSET MAPPING UNCONFIRMED',
          motionLabel: 'MOTION PREVIEW',
          isSharedAsset: false,
        };
      case 'specimen-02':
        return {
          chapter: 'CH 08',
          title: 'MOTION ASSET MAPPING UNCONFIRMED',
          motionLabel: 'MOTION PREVIEW',
          isSharedAsset: false,
        };
      case 'specimen-03':
        return {
          chapter: 'CH 09',
          title: 'MOTION ASSET MAPPING UNCONFIRMED',
          motionLabel: 'MOTION PREVIEW',
          isSharedAsset: false,
        };
      case 'specimen-04':
        return {
          chapter: 'CH 09A',
          title: 'MOTION ASSET MAPPING UNCONFIRMED',
          motionLabel: 'MOTION PREVIEW',
          isSharedAsset: true,
        };
      default:
        return {
          chapter: 'WEAVE',
          title: 'MOTION ASSET MAPPING UNCONFIRMED',
          motionLabel: 'MOTION PREVIEW',
          isSharedAsset: false,
        };
    }
  };
  const chapterInfo = getChapterInfo();

  // Find garments crafted from this textile
  const relatedGarments: Garment[] = GARMENT_CATALOG.filter((g: Garment) =>
    activeTextile.linkedGarmentIds.includes(g.id)
  );

  const handleInspectGarment = (garmentId: string) => {
    const garment = GARMENT_CATALOG.find((g: Garment) => g.id === garmentId);
    if (garment) {
      closeTextileDrawer();
      openProductDrawer(garment);
    }
  };

  const handlePrevWeave = () => {
    setDisplayMode('optical');
    setIsZoomed(false);
    selectTextileByIndex(activeTextileIndex - 1);
  };

  const handleNextWeave = () => {
    setDisplayMode('optical');
    setIsZoomed(false);
    selectTextileByIndex(activeTextileIndex + 1);
  };

  return (
    <Drawer
      isOpen={isTextileDrawerOpen}
      onClose={closeTextileDrawer}
      title="Working Textile Entry"
      subtitle="WORKING TEXTILE ENTRY · DETAILS UNCONFIRMED"
      footer={
        <div className="flex items-center justify-between font-mono text-xs w-full">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrevWeave}
              className="text-warm-black/70 hover:text-indigo-navy uppercase tracking-wider text-[11px]"
            >
              ← PREV WEAVE
            </button>
            <span className="text-neutral-300">|</span>
            <button
              type="button"
              onClick={handleNextWeave}
              className="text-indigo-navy hover:text-clay-red font-bold uppercase tracking-wider text-[11px]"
            >
              NEXT WEAVE →
            </button>
          </div>
          <button
            type="button"
            onClick={closeTextileDrawer}
            className="h-10 px-4 bg-[#E3DDD5]/50 border border-neutral-300 font-mono text-[10px] font-bold text-warm-black uppercase hover:border-neutral-400 transition-colors"
          >
            × Close Dossier
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <FeedbackNotice variant="advisory">
          Textile names, specifications, image/video assignments, and related product links shown here have not been confirmed by Mittka.
        </FeedbackNotice>
        {/* Specimen Selector Tabs */}
        <div className="flex items-center gap-1.5 pb-2 border-b border-neutral-200 overflow-x-auto scrollbar-none" role="tablist" aria-label="Textile Specimen Switcher">
          {TEXTILE_SPECIMENS.map((specimen, idx) => {
            const isSelected = activeTextile.id === specimen.id;
            return (
              <button
                key={specimen.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setDisplayMode('optical');
                  setIsZoomed(false);
                  selectTextileByIndex(idx);
                }}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors shrink-0 border ${
                  isSelected
                    ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                    : 'bg-paper text-warm-black/70 border-neutral-300 hover:border-neutral-400'
                }`}
              >
                {specimen.specimenNumber}
              </button>
            );
          })}
        </div>

        {/* Header Dossier Tag & Title */}
        <div className="border-b border-neutral-200 pb-4">
          <span className="font-mono text-[11px] text-clay-red font-bold uppercase tracking-wider block mb-1">
            WORKING TEXTILE ENTRY · {activeTextile.specimenNumber}
          </span>
          <h2 className="font-serif text-2xl sm:text-[30px] font-bold text-warm-black leading-tight">
            Textile details awaiting confirmation
          </h2>
        </div>

        {/* Macro Weave View with Loupe & Motion Toggle */}
        <div className="space-y-2">
          <div className="relative aspect-square bg-neutral-100 border border-neutral-300 overflow-hidden group">
            {displayMode === 'motion' && activeVideo ? (
              <div className="relative w-full h-full">
                <AmbientVideo
                  key={activeVideo.canonicalPath}
                  src={activeVideo.canonicalPath}
                  fallbackSrc={activeVideo.originalPath}
                  poster={activeTextile.images.macro}
                  className="w-full h-full"
                  objectFit="cover"
                  preload="none"
                  isActive={isTextileDrawerOpen && displayMode === 'motion'}
                  ariaLabel={`${chapterInfo.title} dynamic weave macro motion sequence`}
                />
                <div className="absolute top-3 left-3 right-3 z-10 pointer-events-none">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#FAFAFA] font-bold bg-[#1C2A39] px-2.5 py-1 border-l-2 border-[#993333] block text-center">
                    ● {chapterInfo.title}
                  </span>
                </div>
              </div>
            ) : (
              <img
                src={activeTextile.images.macro}
                alt="Unconfirmed textile image; material identification awaiting confirmation"
                className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              />
            )}

            {/* Specimen Tag */}
            {displayMode !== 'motion' && (
              <div className="absolute top-3 left-3 z-10 pointer-events-none">
                <Badge variant="brand" size="sm">
                  ENTRY DETAILS UNCONFIRMED
                </Badge>
              </div>
            )}

            {/* Mode Switcher & Loupe Controls Overlay */}
            <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDisplayMode('optical')}
                  aria-pressed={displayMode === 'optical'}
                className={`h-7 px-2.5 font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                  displayMode === 'optical'
                    ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                    : 'bg-paper/95 text-warm-black border-neutral-400 hover:border-indigo-navy'
                }`}
              >
                OPTICAL LOUPE
              </button>

              {activeVideo && (
                <button
                  type="button"
                  onClick={() => setDisplayMode('motion')}
                  aria-pressed={displayMode === 'motion'}
                  className={`h-7 px-2.5 font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                    displayMode === 'motion'
                      ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                      : 'bg-paper/95 text-warm-black border-neutral-400 hover:border-indigo-navy'
                  }`}
                >
                  {chapterInfo.motionLabel}
                </button>
              )}

              {displayMode === 'optical' && (
                <button
                  type="button"
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="h-7 px-2 bg-paper/95 text-warm-black font-mono text-[10px] uppercase tracking-wider border border-neutral-400 hover:border-indigo-navy transition-colors"
                >
                  {isZoomed ? '1.0x' : '2.0x'}
                </button>
              )}
            </div>
          </div>

          {/* Curatorial Distinction for Specimen 04 (Shared Base Cloth Asset) */}
          {activeTextile.id === 'specimen-04' && displayMode === 'motion' && (
            <div className="p-3 bg-linen/70 border border-neutral-300 font-sans text-xs text-warm-black/85 leading-relaxed">
              <strong className="font-mono text-[10px] uppercase tracking-wider text-indigo-navy block mb-0.5">
                MOTION ASSET MAPPING UNCONFIRMED
              </strong>
              This video-to-textile mapping has not been confirmed by Mittka. Switch to <button type="button" onClick={() => setDisplayMode('optical')} className="font-semibold text-indigo-navy underline decoration-1">Optical Loupe</button> to view the existing image instead.
            </div>
          )}

          <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500 px-1">
            <span>TEXTILE SPECIFICATIONS AWAITING CONFIRMATION</span>
            <span>
              {displayMode === 'motion'
                ? '● 1080P MACRO MOTION ACTIVE'
                : isZoomed
                ? 'LOUPE ENGAGED (2.0x)'
                : 'OPTICAL RESOLUTION (1.0x)'}
            </span>
          </div>
        </div>

        {/* Narrative Description */}
        <p className="font-sans text-sm text-warm-black/90 leading-relaxed">
          Textile description awaiting confirmation from Mittka.
        </p>

        {/* Technical Ledger (Card B Warm Linen Information Box) */}
        <div className="bg-[#E3DDD5] border border-[#1C2A39]/15 border-l-2 border-l-[#993333] p-4 space-y-2.5 font-mono text-xs text-[#2C241E]">
          <div className="flex items-center justify-between py-1 border-b border-[#2C241E]/15">
            <span className="text-[10px] uppercase text-[#993333] font-bold">ORIGIN &amp; LOOM</span>
            <span className="font-sans text-[11px] font-medium text-[#2C241E] text-right">
              Awaiting confirmation
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-b border-[#2C241E]/15">
            <span className="text-[10px] uppercase text-[#993333] font-bold">FIBER &amp; WEIGHT</span>
            <span className="font-sans text-[11px] font-medium text-[#2C241E] text-right">
              Awaiting confirmation
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-b border-[#2C241E]/15">
            <span className="text-[10px] uppercase text-[#993333] font-bold">DYE PROCESS</span>
            <span className="font-sans text-[11px] font-medium text-[#2C241E] text-right">
              Awaiting confirmation
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-[10px] uppercase text-[#993333] font-bold">ARTISAN LEAD</span>
            <span className="font-sans text-[11px] font-medium text-[#2C241E] text-right">
              Awaiting confirmation
            </span>
          </div>
        </div>

        {/* Tailored Manifestations matching Figma 7:94 */}
        <div className="space-y-3 pt-2">
          <h4 className="font-mono text-[11px] uppercase tracking-wider font-bold text-indigo-navy">
            RELATED CATALOG LINKS · UNCONFIRMED:
          </h4>
          <div className="space-y-3">
            {relatedGarments.map((garment: Garment) => (
              <div
                key={garment.id}
                onClick={() => handleInspectGarment(garment.id)}
                className="flex items-center justify-between p-3.5 border border-neutral-300 hover:border-indigo-navy bg-paper cursor-pointer transition-colors"
              >
                <div className="space-y-1">
                  <h5 className="font-serif text-base font-bold text-warm-black">
                    {garment.title}
                  </h5>
                  <p className="font-mono text-[11px] text-clay-red">
                    {garment.pricing.display} · LINK AWAITING CONFIRMATION
                  </p>
                </div>
                <button
                  type="button"
                  className="h-9 px-3.5 bg-indigo-navy text-paper font-mono text-[10px] font-bold uppercase tracking-wider hover:bg-warm-black transition-colors shrink-0"
                >
                  VIEW ENTRY →
                </button>
              </div>
            ))}
          </div>
        </div>

        <FeedbackNotice variant="advisory">
          Physical swatch availability has not been confirmed by Mittka.
        </FeedbackNotice>
      </div>
    </Drawer>
  );
};
