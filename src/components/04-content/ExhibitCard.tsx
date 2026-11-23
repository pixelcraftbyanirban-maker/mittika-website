import React from 'react';
import { Garment } from '../../types';
import { useNavigation } from '../../context/NavigationContext';
import { useBag } from '../../context/BagContext';

export interface ExhibitCardProps {
  garment: Garment;
  layout?: 'grid' | 'broadsheet';
  className?: string;
}

export const ExhibitCard: React.FC<ExhibitCardProps> = ({
  garment,
  layout = 'grid',
  className = '',
}) => {
  const { openProductDrawer } = useNavigation();
  const { addItem, isSubmitting } = useBag();

  const handleInspect = () => {
    openProductDrawer(garment);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(garment, '40');
  };

  if (layout === 'broadsheet') {
    return (
      <article
        onClick={handleInspect}
        className={`group bg-paper border border-neutral-300 hover:border-indigo-navy transition-all duration-200 cursor-pointer p-6 flex flex-col md:flex-row gap-8 rounded-none ${className}`}
      >
        <div className="relative w-full md:w-2/5 aspect-[3/4] bg-neutral-100 overflow-hidden">
          <img
            src={garment.images.primary}
            alt="Unconfirmed working catalog image; product match awaiting confirmation"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 bg-indigo-navy text-paper font-mono text-[10px] font-bold px-2 py-0.5">
            WORKING ENTRY · DETAILS UNCONFIRMED
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between font-mono text-xs text-neutral-500 mb-2">
              <span>{garment.accessionNumber}</span>
              <span className="text-clay-red">{garment.status}</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-warm-black mb-3 group-hover:text-indigo-navy transition-colors">
              {garment.title}
            </h3>
            <p className="font-sans text-sm text-warm-black/80 line-clamp-3 mb-4 leading-relaxed">
              Product description awaiting confirmation from Mittka.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-linen/60 text-warm-black font-mono text-[10px] px-2 py-0.5 border border-neutral-300">
                MATERIAL DETAILS UNCONFIRMED
              </span>
              <span className="bg-paper text-warm-black font-mono text-[10px] px-2 py-0.5 border border-neutral-300">
                PRODUCTION DETAILS UNCONFIRMED
              </span>
              <span className="bg-clay-red/10 text-clay-red font-mono text-[10px] px-2 py-0.5 border border-clay-red/30">
                AVAILABILITY UNCONFIRMED
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
                Price status
              </span>
              <span className="font-mono text-base font-bold text-warm-black tracking-tight">
                {garment.pricing.display}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={handleInspect}
                className="h-[36px] px-4 bg-paper border border-neutral-300 hover:border-indigo-navy font-mono font-bold text-[10px] uppercase tracking-wider text-warm-black rounded-none"
              >
                QUICK VIEW ⊕
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleQuickAdd}
                className="h-[36px] px-4 bg-indigo-navy hover:bg-clay-red text-paper font-mono font-bold text-[10px] uppercase tracking-wider rounded-none"
              >
                + ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  {/* Exact Figma Lookbook Card (Figma 5:98) */}
  return (
    <article
      onClick={handleInspect}
      className={`group bg-paper border border-neutral-300 hover:border-indigo-navy transition-all duration-200 cursor-pointer p-6 flex flex-col gap-4 rounded-none ${className}`}
    >
      {/* Upper Framed Canvas Box (Figma 5:99) */}
      <div className="relative w-full aspect-[4/3] bg-linen/60 border border-neutral-300 p-4 flex flex-col justify-between overflow-hidden">
        <img
          src={garment.images.primary}
          alt="Unconfirmed working catalog image; product match awaiting confirmation"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-warm-black/20 pointer-events-none" />

        <div className="relative z-10">
          <span className="font-mono font-bold text-[11px] text-clay-red uppercase">
            WORKING ENTRY · UNCONFIRMED
          </span>
        </div>

        <div className="relative z-10 text-center px-2">
          <p className="font-serif font-medium text-lg text-paper drop-shadow truncate">
            {garment.title}
          </p>
        </div>

        <div className="relative z-10 self-start">
          <button
            type="button"
            onClick={handleInspect}
            className="h-[32px] px-3 bg-indigo-navy hover:bg-clay-red text-paper font-mono font-bold text-[10px] uppercase tracking-wider rounded-none flex items-center justify-center shadow"
          >
            QUICK VIEW ⊕
          </button>
        </div>
      </div>

      {/* Card Details (Figma 5:104) */}
      <div className="space-y-1">
        <h3 className="font-serif font-bold text-[20px] text-warm-black leading-snug truncate group-hover:text-indigo-navy transition-colors">
          {garment.title}
        </h3>
        <p className="font-sans text-[13px] text-warm-black/70 truncate">
          Material details awaiting confirmation
        </p>
      </div>

      {/* Bottom Valuation & Add Action (Figma 5:106) */}
      <div className="pt-2 border-t border-neutral-200 flex items-center justify-between">
        <span className="font-mono font-bold text-[13px] text-indigo-navy">
          {garment.pricing.display}
        </span>
        <button
          type="button"
          onClick={handleQuickAdd}
          className="h-[40px] px-4 bg-indigo-navy hover:bg-clay-red active:bg-warm-black text-paper font-mono font-bold text-[10px] uppercase tracking-wider transition-colors rounded-none flex items-center justify-center"
        >
          + ADD TO BAG
        </button>
      </div>
    </article>
  );
};
