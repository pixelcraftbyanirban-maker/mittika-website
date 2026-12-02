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
        className={`group bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] transition-colors duration-200 cursor-pointer p-6 flex flex-col md:flex-row gap-8 rounded-none text-[#2C241E] ${className}`}
      >
        <div className="relative w-full md:w-2/5 aspect-[2/3] bg-[#E3DDD5]/65 border border-[#E3DDD5] p-2 sm:p-3 overflow-hidden flex items-center justify-center">
          <img
            src={garment.images.primary}
            alt="Unconfirmed working catalog image; product match awaiting confirmation"
            className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 bg-[#FAFAFA]/[0.86] backdrop-blur-[10px] text-[#2C241E] font-mono text-[10px] font-bold px-2.5 py-1 border border-[#2C241E]/15 border-l-2 border-l-[#993333]">
            WORKING ENTRY · DETAILS UNCONFIRMED
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between font-mono text-xs text-[#2C241E]/80 mb-2">
              <span>{garment.accessionNumber}</span>
              <span className="text-[#993333] font-bold">{garment.status}</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#2C241E] mb-3 transition-colors">
              {garment.title}
            </h3>
            <p className="font-sans text-sm text-[#2C241E]/85 line-clamp-3 mb-4 leading-relaxed">
              Product description awaiting confirmation from Mittka.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-mono text-[10px] font-bold px-2 py-0.5">
                MATERIAL DETAILS UNCONFIRMED
              </span>
              <span className="bg-[#E3DDD5] text-[#2C241E] font-mono text-[10px] font-bold px-2 py-0.5">
                PRODUCTION DETAILS UNCONFIRMED
              </span>
              <span className="bg-[#E3DDD5] text-[#2C241E] font-mono text-[10px] font-bold px-2 py-0.5">
                AVAILABILITY UNCONFIRMED
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E3DDD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block font-mono text-[10px] text-[#2C241E]/75 uppercase tracking-widest">
                Price status
              </span>
              <span className="font-mono text-base font-bold text-[#993333] tracking-tight">
                {garment.pricing.display}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={handleInspect}
                className="h-[36px] px-4 bg-[#FAFAFA] border border-[#1C2A39]/30 hover:border-[#993333] font-mono font-bold text-[10px] uppercase tracking-wider text-[#2C241E] rounded-none transition-colors"
              >
                QUICK VIEW ⊕
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleQuickAdd}
                className="h-[36px] px-4 bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider rounded-none transition-colors"
              >
                + ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  {/* Lookbook Card */}
  return (
    <article
      onClick={handleInspect}
      className={`group bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] transition-colors duration-200 cursor-pointer p-5 sm:p-6 flex flex-col justify-between gap-4 rounded-none text-[#2C241E] ${className}`}
    >
        <div className="relative w-full aspect-[3/4] bg-[#E3DDD5]/65 border border-[#E3DDD5] p-2 sm:p-3 flex items-center justify-center overflow-hidden">
          <img
            src={garment.images.primary}
            alt="Unconfirmed working catalog image; product match awaiting confirmation"
            className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            loading="lazy"
          />

          <div className="absolute top-2.5 left-2.5 z-10 bg-[#FAFAFA]/[0.86] backdrop-blur-[10px] px-2.5 py-1 border border-[#2C241E]/15 border-l-2 border-l-[#993333]">
            <span className="font-mono font-bold text-[10px] text-[#2C241E] uppercase tracking-wider">
              WORKING ENTRY · UNCONFIRMED
            </span>
          </div>
        </div>

      {/* Card Details */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif font-bold text-[19px] text-[#2C241E] leading-snug truncate">
            {garment.title}
          </h3>
          <button
            type="button"
            onClick={handleInspect}
            className="h-[32px] px-3 bg-[#E3DDD5] hover:bg-[#993333] text-[#2C241E] hover:text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider rounded-none flex items-center justify-center shrink-0 transition-colors"
          >
            QUICK VIEW ⊕
          </button>
        </div>
        <p className="font-sans text-[13px] text-[#2C241E]/80 truncate">
          Material details awaiting confirmation
        </p>
      </div>

      {/* Bottom Valuation & Add Action */}
      <div className="pt-2 border-t border-[#E3DDD5] flex items-center justify-between">
        <span className="font-mono font-bold text-[13px] text-[#993333]">
          {garment.pricing.display}
        </span>
        <button
          type="button"
          onClick={handleQuickAdd}
          className="h-[40px] px-4 bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-[10px] uppercase tracking-wider transition-colors rounded-none flex items-center justify-center"
        >
          + ADD TO BAG
        </button>
      </div>
    </article>
  );
};
