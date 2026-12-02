import React, { useState } from 'react';
import { Garment } from '../../types';

export interface CollectionSpecimenCardProps {
  garment: Garment;
  onAddToFolio: (garment: Garment, size: string) => void;
  manualReducedMotion?: boolean;
}

export const CollectionSpecimenCard: React.FC<CollectionSpecimenCardProps> = ({
  garment,
  onAddToFolio,
  manualReducedMotion = false,
}) => {
  const initialSize = garment.availableSizes && garment.availableSizes.length > 0
    ? garment.availableSizes[0]
    : '40';
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  const handleAdd = () => {
    onAddToFolio(garment, selectedSize);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const primaryImage = garment.images?.primary || garment.image;

  return (
    <article
      aria-label={`${garment.title} specimen card`}
      className="group bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-6 flex flex-col justify-between text-[#2C241E] box-border w-full transition-colors duration-300"
    >
      <div className="space-y-4">
        {/* Plaque Header: Specimen code & category */}
        <header className="flex items-center justify-between border-b border-[#E3DDD5] pb-3 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#2C241E]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-none bg-[#993333] inline-block" />
            <span className="font-bold text-[#2C241E] tracking-wider">
              {garment.specimenNumber || `EXHIBIT ${garment.exhibitNumber}`}
            </span>
            <span className="text-[#2C241E]/40">·</span>
            <span className="text-[#2C241E]/80">{garment.accessionNumber || garment.heritageNo}</span>
          </div>
          <span className="px-2 py-0.5 bg-[#E3DDD5] text-[#2C241E] font-semibold text-[8px] sm:text-[9px] tracking-wider border-l-2 border-l-[#993333]">
            {garment.category}
          </span>
        </header>

        {/* Primary Visual Plate with uncropped object-contain proportion fidelity */}
        <div className="relative w-full aspect-[2/3] bg-[#E3DDD5]/65 border border-[#E3DDD5] p-2 sm:p-3 overflow-hidden flex items-center justify-center">
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={`${garment.title} (working catalog photograph)`}
              className={`w-full h-full object-contain object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out ${
                manualReducedMotion ? '' : 'group-hover:scale-[1.015]'
              }`}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#2C241E]">
              IMAGE PENDING
            </div>
          )}

          {/* Restrained Warm Paper Glass Notice Plaque */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-start pointer-events-none z-10">
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#FAFAFA]/[0.86] backdrop-blur-[10px] text-[#2C241E] px-2.5 py-1 font-bold border border-[#2C241E]/15 border-l-2 border-l-[#993333] flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-none bg-[#993333] inline-block" />
              <span>WORKING CATALOG IMAGE · DETAILS UNCONFIRMED</span>
            </span>
          </div>
        </div>

        {/* Title, Silhouette & Narrative */}
        <div className="space-y-1.5 pt-1">
          <h3 className="font-serif font-normal text-xl sm:text-2xl text-[#2C241E] leading-snug tracking-tight">
            {garment.title}
          </h3>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#993333] font-bold">
            {garment.silhouette || garment.category}
          </p>
          <p className="font-sans text-xs text-[#2C241E]/85 leading-relaxed pt-1">
            Product description and craft specifications awaiting formal confirmation from Mittka atelier.
          </p>
        </div>

        {/* Card B — Material Baseline & Telemetry */}
        <div className="bg-[#E3DDD5] border-l-2 border-l-[#993333] px-3 py-2.5 space-y-1.5 font-mono text-[9px] sm:text-[10px] text-[#2C241E]">
          <div className="flex justify-between items-center gap-2">
            <span className="uppercase text-[#2C241E]/80">Material Baseline:</span>
            <span className="text-[#2C241E] font-bold text-right">
              {garment.cloth || 'Handloom cloth unconfirmed'}
            </span>
          </div>
          {garment.craftDetails?.textileSpecimenId && (
            <div className="pt-0.5">
              <a
                href="#act-03"
                className="inline-flex items-center gap-1.5 text-[#1C2A39] hover:text-[#993333] uppercase tracking-wider underline text-[9px] font-bold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1C2A39] transition-colors"
              >
                <span>↑</span>
                <span>Examine Parent Textile in Act 03</span>
              </a>
            </div>
          )}
        </div>

        {/* Size Selection (Only if supported by availableSizes) */}
        {garment.availableSizes && garment.availableSizes.length > 0 && (
          <div className="pt-1 space-y-2">
            <span
              id={`size-label-${garment.id}`}
              className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#2C241E] block"
            >
              SIZE OPTION (UNCONFIRMED):
            </span>
            <div
              role="group"
              aria-labelledby={`size-label-${garment.id}`}
              className="flex flex-wrap gap-2"
            >
              {garment.availableSizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-[44px] min-w-[44px] px-3.5 flex items-center justify-center font-mono text-xs border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#993333] ${
                      isSelected
                        ? 'bg-[#1C2A39] border-[#1C2A39] text-[#FAFAFA] font-bold'
                        : 'bg-[#FAFAFA] border-[#E3DDD5] text-[#2C241E] hover:border-[#993333] font-medium'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Card Footer: Pricing Safeguard & Card C Action CTA */}
      <footer className="border-t border-[#E3DDD5] pt-4 mt-6 space-y-3">
        <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px]">
          <span className="text-[#2C241E]/80 uppercase">PRICE STATUS:</span>
          <span className="font-bold text-[#993333] uppercase tracking-wider">
            PRICE AWAITING CONFIRMATION
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`w-full min-h-[44px] font-mono font-bold text-xs uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C2A39] ${
            addedToast
              ? 'bg-[#993333] border-[#993333] text-[#FAFAFA]'
              : 'bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] border-[#1C2A39] hover:border-[#993333]'
          }`}
        >
          {addedToast ? 'ADDED TO FOLIO ✓' : '+ ADD TO INQUIRY FOLIO'}
        </button>
      </footer>
    </article>
  );
};
