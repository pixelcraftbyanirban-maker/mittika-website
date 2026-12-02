import React from 'react';
import { useBag } from '../../context/BagContext';
import { useNavigation } from '../../context/NavigationContext';
import { Drawer } from '../05-overlays/Drawer';
import { Button } from '../01-actions/Button';
import { Icons } from '../08-icons/Icons';

export interface ShoppingBagDrawerProps {
  onExploreCollection?: () => void;
}

export const ShoppingBagDrawer: React.FC<ShoppingBagDrawerProps> = ({
  onExploreCollection,
}) => {
  const { isBagOpen, closeBag, openOrderReview, navigateTo } = useNavigation();
  const { items, itemCount, removeItem, updateQuantity, totalValuation } = useBag();

  const handleProceedToReview = () => {
    closeBag();
    openOrderReview();
  };

  const handleExplore = () => {
    closeBag();
    if (onExploreCollection) {
      onExploreCollection();
    } else {
      navigateTo('GALLERY');
    }
  };

  return (
    <Drawer
      isOpen={isBagOpen}
      onClose={closeBag}
      title="Your Inquiry Folio"
      subtitle={`YOUR INQUIRY FOLIO (${itemCount < 10 ? `0${itemCount}` : itemCount} ${itemCount === 1 ? 'ITEM' : 'ITEMS'})`}
      footer={
        items.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono">
              <span className="text-xs uppercase text-neutral-500 tracking-wider">
                PRICE STATUS:
              </span>
              <span className="text-base font-bold text-indigo-navy">
                {totalValuation}
              </span>
            </div>
            <button
              type="button"
              onClick={handleProceedToReview}
              className="w-full h-[52px] bg-indigo-navy text-paper font-mono text-xs font-bold uppercase tracking-wider hover:bg-warm-black transition-colors flex items-center justify-center"
            >
              PROCEED TO ORDER REVIEW →
            </button>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="py-12 px-4 text-center space-y-4">
          <div className="w-12 h-12 border border-neutral-300 mx-auto flex items-center justify-center text-neutral-400">
            <Icons.Bag className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-warm-black">
            Your Folio is Unpopulated
          </h3>
          <p className="font-sans text-xs text-warm-black/70 max-w-xs mx-auto leading-relaxed">
            This preview holds your selected working catalog entries in this browser.
            Product details and any inquiry service are awaiting confirmation.
          </p>
          <div className="pt-2">
            <Button variant="primary" size="md" onClick={handleExplore}>
              Explore Central Gallery →
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* List of Inquired Items matching Figma 7:110 */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={`${item.garment.id}-${item.selectedSize}`}
                className="bg-[#FAFAFA] border border-[#E3DDD5] border-l-2 border-l-[#993333] p-4 space-y-3 text-[#2C241E]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-serif text-lg font-bold text-[#2C241E] leading-snug">
                    {item.garment.title}
                  </h4>
                  <span className="font-mono text-sm font-bold text-[#993333] shrink-0">
                    {item.garment.pricing.display}
                  </span>
                </div>

                <p className="font-sans text-xs text-[#2C241E]/80">
                  Selected size: {item.selectedSize} | Material details unconfirmed
                </p>

                <div className="flex items-center justify-between pt-1">
                  {/* Stepper */}
                  <div className="flex items-center bg-[#E3DDD5] border border-[#1C2A39]/20 h-10 px-2 font-mono">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.garment.id, item.selectedSize, item.quantity - 1)}
                      className="w-7 h-full flex items-center justify-center text-[#2C241E] hover:text-[#993333] text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-[#2C241E]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.garment.id, item.selectedSize, item.quantity + 1)}
                      className="w-7 h-full flex items-center justify-center text-[#2C241E] hover:text-[#993333] text-sm font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeItem(item.garment.id, item.selectedSize)}
                    className="font-mono text-[11px] text-[#993333] hover:text-[#1C2A39] hover:underline tracking-wider uppercase font-semibold"
                  >
                    REMOVE ×
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Governance Notice (Card B Warm Linen Box) */}
          <div className="bg-[#E3DDD5] border-l-2 border-l-[#993333] p-4 space-y-1.5 text-[#2C241E]">
            <span className="font-mono text-[10px] text-[#993333] font-bold uppercase tracking-wider block">
              PREVIEW STATUS
            </span>
            <p className="font-sans text-[11px] text-[#2C241E] leading-relaxed">
              Your selections are stored in this browser preview. The current build does not send an inquiry to Mittka. Product, size, material, and price details are unconfirmed.
            </p>
          </div>
        </div>
      )}
    </Drawer>
  );
};
