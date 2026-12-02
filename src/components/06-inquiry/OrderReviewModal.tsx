import React from 'react';
import { useBag } from '../../context/BagContext';
import { useNavigation } from '../../context/NavigationContext';
import { Modal } from '../05-overlays/Modal';

export const OrderReviewModal: React.FC = () => {
  const { isOrderReviewOpen, closeOrderReview, openCustomerDetails, openBag } = useNavigation();
  const { items, totalValuation } = useBag();

  const handleBackToBag = () => {
    closeOrderReview();
    openBag();
  };

  const handleProceed = () => {
    closeOrderReview();
    openCustomerDetails();
  };

  return (
    <Modal
      isOpen={isOrderReviewOpen}
      onClose={closeOrderReview}
      title="Review Your Selected Entries"
      subtitle="STEP 01 OF 02 · PREVIEW REVIEW"
      maxWidth="max-w-[720px]"
      footer={
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
          <button
            type="button"
            onClick={handleBackToBag}
            className="w-full sm:w-auto h-[52px] px-6 bg-paper border border-neutral-300 font-mono text-[11px] font-bold text-warm-black uppercase tracking-wider hover:border-neutral-400 transition-colors"
          >
            ← RETURN TO BAG
          </button>
          <button
            type="button"
            onClick={handleProceed}
            className="w-full sm:w-auto h-[52px] px-8 bg-indigo-navy text-paper font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-warm-black transition-colors"
          >
            CONTINUE →
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Specimen Review Table (Card A Paper Surface) */}
        <div className="bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-6 space-y-4 text-[#2C241E]">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#993333] uppercase tracking-wider pb-2 border-b border-[#E3DDD5]">
            <span>SELECTED SPECIMEN</span>
            <span>PRICE STATUS</span>
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={`${item.garment.id}-${item.selectedSize}`}
                className="flex items-start justify-between gap-4"
              >
                <div className="space-y-0.5">
                  <h4 className="font-serif text-lg font-bold text-[#2C241E] leading-snug">
                    {item.garment.title} (Qty: {item.quantity})
                  </h4>
                  <p className="font-sans text-xs text-[#2C241E]/80">
                    Size and material details are unconfirmed · Selected size: {item.selectedSize}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-[#1C2A39] shrink-0">
                  {item.garment.pricing.display}
                </span>
              </div>
            ))}
          </div>

          <div className="h-px bg-[#E3DDD5] pt-1" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 pt-2 font-mono">
            <span className="text-[11px] text-[#2C241E]/80 uppercase">
              TOTAL PRICE STATUS:
            </span>
            <span className="text-base font-bold text-[#993333]">
              {totalValuation}
            </span>
          </div>
        </div>

        {/* Preview status (Card B Warm Linen Information Box) */}
        <div className="bg-[#E3DDD5] border-l-2 border-l-[#993333] p-4 space-y-1.5 text-[#2C241E]">
          <span className="font-mono text-[10px] text-[#993333] font-bold uppercase tracking-wider block">
            PREVIEW STATUS
          </span>
          <p className="font-sans text-xs text-[#2C241E] leading-relaxed">
            This local preview does not send your details to Mittka or reserve products. Product, size, material, price, and availability details are awaiting confirmation.
          </p>
        </div>
      </div>
    </Modal>
  );
};
