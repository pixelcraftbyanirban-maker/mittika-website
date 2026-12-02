import React from 'react';
import { useBag } from '../../context/BagContext';

export interface CollectionFolioBarProps {
  onOpenFolio: () => void;
}

export const CollectionFolioBar: React.FC<CollectionFolioBarProps> = ({ onOpenFolio }) => {
  const { itemCount } = useBag();

  return (
    <aside
      aria-label="Inquiry Folio Access Bar"
      className="w-full max-w-4xl mx-auto bg-[#E3DDD5]/[0.86] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_2px_10px_rgba(44,36,30,0.08)] p-5 sm:p-6 box-border relative"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-none bg-[#993333] inline-block" />
            <h4 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#2C241E]">
              YOUR INQUIRY FOLIO ({itemCount < 10 ? `0${itemCount}` : itemCount} {itemCount === 1 ? 'ITEM' : 'ITEMS'})
            </h4>
          </div>
          <p className="font-sans text-[11px] sm:text-xs text-[#2C241E]/85">
            Selected working catalog pieces. Pricing and atelier inquiries awaiting formal confirmation.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenFolio}
          className="w-full sm:w-auto min-h-[44px] px-6 bg-[#1C2A39] hover:bg-[#993333] text-[#FAFAFA] font-mono font-bold text-xs uppercase tracking-wider transition-colors duration-200 border border-[#1C2A39] hover:border-[#993333] flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#993333]"
        >
          REVIEW INQUIRY FOLIO →
        </button>
      </div>
    </aside>
  );
};
