import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Drawer } from '../components/05-overlays/Drawer';
import { Badge } from '../components/04-content/Badge';
import { FeedbackNotice } from '../components/07-feedback/FeedbackNotice';
import { GARMENT_CATALOG } from '../data/catalog';
import { TEXTILE_SPECIMENS } from '../data/textiles';
import { Garment } from '../types';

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

  // Reset zoom when drawer closes or specimen changes
  useEffect(() => {
    if (!isTextileDrawerOpen) {
      setIsZoomed(false);
    }
  }, [isTextileDrawerOpen, activeTextile?.id]);

  if (!activeTextile) return null;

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
    setIsZoomed(false);
    selectTextileByIndex(activeTextileIndex - 1);
  };

  const handleNextWeave = () => {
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

        {/* Macro Weave View with Loupe */}
        <div className="space-y-2">
          <div className="relative aspect-square bg-neutral-100 border border-neutral-300 overflow-hidden group">
            <img
              src={activeTextile.images.macro}
              alt="Unconfirmed textile image; material identification awaiting confirmation"
              className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            />

            {/* Specimen Tag */}
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <Badge variant="brand" size="sm">
                ENTRY DETAILS UNCONFIRMED
              </Badge>
            </div>

            {/* Loupe Controls Overlay */}
            <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsZoomed(!isZoomed)}
                className="h-7 px-2 bg-paper/95 text-warm-black font-mono text-[10px] uppercase tracking-wider border border-neutral-400 hover:border-indigo-navy transition-colors"
              >
                {isZoomed ? '1.0x' : '2.0x'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500 px-1">
            <span>TEXTILE SPECIFICATIONS AWAITING CONFIRMATION</span>
            <span>
              {isZoomed ? 'LOUPE ENGAGED (2.0x)' : 'OPTICAL RESOLUTION (1.0x)'}
            </span>
          </div>
        </div>

        {/* Narrative Description */}
        <p className="font-sans text-sm text-warm-black/90 leading-relaxed">
          Textile description awaiting confirmation from Mittka.
        </p>

        {/* Technical Ledger matching Figma 7:81 */}
        <div className="bg-[#E3DDD5]/40 border border-neutral-300 p-4 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between py-1 border-b border-neutral-200">
            <span className="text-[10px] uppercase text-neutral-500">ORIGIN &amp; LOOM</span>
            <span className="font-sans text-[11px] font-medium text-warm-black text-right">
              Awaiting confirmation
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-b border-neutral-200">
            <span className="text-[10px] uppercase text-neutral-500">FIBER &amp; WEIGHT</span>
            <span className="font-sans text-[11px] font-medium text-warm-black text-right">
              Awaiting confirmation
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-b border-neutral-200">
            <span className="text-[10px] uppercase text-neutral-500">DYE PROCESS</span>
            <span className="font-sans text-[11px] font-medium text-warm-black text-right">
              Awaiting confirmation
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-[10px] uppercase text-neutral-500">ARTISAN LEAD</span>
            <span className="font-sans text-[11px] font-medium text-warm-black text-right">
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
