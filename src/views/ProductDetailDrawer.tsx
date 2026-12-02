import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useBag } from '../context/BagContext';
import { Drawer } from '../components/05-overlays/Drawer';
import { Badge } from '../components/04-content/Badge';
import { Accordion } from '../components/04-content/Accordion';
import { TEXTILE_SPECIMENS } from '../data/textiles';
import { TextileSpecimen } from '../types';
import { AmbientVideo } from '../components/04-content/AmbientVideo';
import { VIDEO_CATALOG } from '../data/videos';

export const ProductDetailDrawer: React.FC = () => {
  const { isProductDrawerOpen, closeProductDrawer, activeGarment, openTextileDrawer } =
    useNavigation();
  const { addItem, isSubmitting } = useBag();

  const [selectedSize, setSelectedSize] = useState<string>('40');
  const [activeImageKey, setActiveImageKey] = useState<'primary' | 'detail' | 'model' | 'motion'>(
    'primary'
  );
  const [addedToast, setAddedToast] = useState<boolean>(false);

  // Reset to primary static image when drawer closes
  useEffect(() => {
    if (!isProductDrawerOpen) {
      setActiveImageKey('primary');
      setAddedToast(false);
    }
  }, [isProductDrawerOpen]);

  if (!activeGarment) return null;

  const handleAddToFolio = () => {
    addItem(activeGarment, selectedSize);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleInspectTextile = () => {
    const linkedSpecimen = TEXTILE_SPECIMENS.find(
      (t: TextileSpecimen) => t.id === activeGarment.craftDetails.textileSpecimenId
    );
    if (linkedSpecimen) {
      closeProductDrawer();
      openTextileDrawer(linkedSpecimen);
    }
  };

  const accordionItems = [
    {
      id: 'narrative',
      title: 'Product Details',
      content: (
        <div className="space-y-3">
          <p>Product description and construction details are awaiting confirmation from Mittka.</p>
          <div className="pt-2 border-t border-neutral-200 text-xs font-mono text-neutral-600">
            <span>Product details are awaiting confirmation.</span>
          </div>
        </div>
      ),
    },
    {
      id: 'textile',
      title: 'Material Details',
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div>
              <span className="text-neutral-500 block">Weave Technique</span>
              <span className="font-semibold text-warm-black">Awaiting confirmation</span>
            </div>
            <div>
              <span className="text-neutral-500 block">Dye Chemistry</span>
              <span className="font-semibold text-warm-black">Awaiting confirmation</span>
            </div>
            <div>
              <span className="text-neutral-500 block">Weaving Region</span>
              <span className="font-semibold text-warm-black">Awaiting confirmation</span>
            </div>
            <div>
              <span className="text-neutral-500 block">Production Timing</span>
              <span className="font-semibold text-warm-black">
                Awaiting confirmation
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleInspectTextile}
            className="mt-2 text-xs font-mono uppercase text-indigo-navy hover:text-clay-red underline decoration-1 underline-offset-4"
          >
            → Examine Macro Cloth in Textile Pavilion
          </button>
        </div>
      ),
    },
    {
      id: 'curation',
      title: 'Production Details',
      content: (
        <p>
          Production, maker, and origin information is awaiting confirmation from Mittka.
        </p>
      ),
    },
    {
      id: 'sizing',
      title: 'Size Details',
      content: (
        <div className="space-y-2 text-xs">
          <p>
            Size options shown in this preview are unverified and require confirmation from Mittka.
          </p>
          <p>
            No tailoring or custom-sizing details have been confirmed for this catalog entry.
          </p>
        </div>
      ),
    },
  ];

  const currentImageSrc =
    activeImageKey === 'motion'
      ? activeGarment.images.primary
      : activeGarment.images[activeImageKey] || activeGarment.images.primary;

  return (
    <Drawer
      isOpen={isProductDrawerOpen}
      onClose={closeProductDrawer}
      title={activeGarment.title}
      subtitle="WORKING CATALOG ENTRY · DETAILS UNCONFIRMED"
      footer={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono">
            <div>
              <span className="block text-[10px] text-neutral-500 uppercase tracking-widest">
                PRICE DETAILS
              </span>
              <span className="text-xl font-bold text-indigo-navy tracking-tight font-mono">
                {activeGarment.pricing.display}
              </span>
            </div>
            <span className="text-[11px] text-neutral-500 font-mono">
              Product details awaiting confirmation
            </span>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleAddToFolio}
            className={`w-full h-[52px] font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center disabled:opacity-50 ${
              addedToast
                ? 'bg-clay-red text-paper'
                : 'bg-indigo-navy text-paper hover:bg-warm-black'
            }`}
          >
            {addedToast ? '✓ ADDED TO INQUIRY FOLIO' : '+ ADD TO INQUIRY FOLIO →'}
          </button>
          <p className="font-sans text-[11px] text-neutral-500 leading-tight text-center">
            Product, image, material, sizing, price, and availability details shown here have not been confirmed by Mittka.
          </p>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Header Specimen & Price Callout */}
        <div className="border-b border-neutral-200 pb-4">
          <span className="font-mono text-[11px] text-clay-red font-bold uppercase tracking-wider block mb-1">
            {activeGarment.specimenNumber} OF 05 · SPECIMEN FOLIO
          </span>
          <h2 className="font-serif text-2xl sm:text-[30px] font-bold text-warm-black leading-tight">
            {activeGarment.title}
          </h2>
          <p className="font-mono text-sm font-bold text-indigo-navy mt-1">
            {activeGarment.status}
          </p>
        </div>

        {/* Photography & Motion Showcase */}
        <div className="space-y-3">
          <div className="relative aspect-[2/3] bg-[#E3DDD5]/65 border border-[#E3DDD5] p-2 overflow-hidden flex items-center justify-center">
            {activeImageKey === 'motion' ? (
              <AmbientVideo
                src={VIDEO_CATALOG.garmentApproach.canonicalPath}
                fallbackSrc={VIDEO_CATALOG.garmentApproach.originalPath}
                poster={activeGarment.images.detail || activeGarment.images.primary}
                className="w-full h-full"
                objectFit="cover"
                preload="none"
                isActive={isProductDrawerOpen && activeImageKey === 'motion'}
                ariaLabel="Working catalog product motion preview"
              />
            ) : (
              <img
                src={currentImageSrc}
                alt={`Unconfirmed working catalog image, ${activeImageKey} view`}
                className={`w-full h-full ${
                  activeImageKey === 'detail' ? 'object-cover' : 'object-contain'
                } object-center transition-all duration-300`}
              />
            )}
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <Badge variant="brand" size="sm">
                Working catalog image
              </Badge>
            </div>
            {activeImageKey === 'motion' && (
              <div className="absolute bottom-3 left-3 right-3 z-10 pointer-events-none">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#FAFAFA] font-bold bg-[#1C2A39] px-2.5 py-1 border-l-2 border-[#993333] block text-center">
                  ● CHAPTER 05 · THE GARMENT IN SPACE · ARCHITECTURAL SCALE SHIFT
                </span>
              </div>
            )}
          </div>

          {/* Perspective Selector Buttons (Primary, Detail, Model, Motion) */}
          <div role="group" aria-label="Perspective options" className="grid grid-cols-4 gap-2">
            {(['primary', 'detail', 'model'] as const).map((key) => {
              if (!activeGarment.images[key]) return null;
              const isSelected = activeImageKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveImageKey(key)}
                  className={`
                    relative aspect-[3/4] bg-neutral-100 border transition-all duration-150 overflow-hidden
                    ${
                      isSelected
                        ? 'border-indigo-navy ring-1 ring-indigo-navy'
                        : 'border-neutral-300 opacity-70 hover:opacity-100 hover:border-neutral-400'
                    }
                  `}
                >
                  <img
                    src={activeGarment.images[key]}
                    alt={`Unconfirmed working catalog image, ${key} view`}
                    className={`w-full h-full ${
                      key === 'detail' ? 'object-cover' : 'object-contain p-0.5'
                    } object-center`}
                  />
                  <span className="absolute bottom-1 left-1 font-mono text-[9px] uppercase bg-paper/90 px-1 text-warm-black font-semibold">
                    {key}
                  </span>
                </button>
              );
            })}

            {/* Motion Perspective Tab (Chapter 05) */}
            <button
              type="button"
              onClick={() => setActiveImageKey('motion')}
              aria-label="View Chapter 05 Garment Motion Perspective"
              aria-pressed={activeImageKey === 'motion'}
              className={`
                relative aspect-[3/4] bg-neutral-900 border transition-all duration-150 overflow-hidden
                ${
                  activeImageKey === 'motion'
                    ? 'border-indigo-navy ring-1 ring-indigo-navy'
                    : 'border-neutral-300 opacity-70 hover:opacity-100 hover:border-neutral-400'
                }
              `}
            >
              <img
                src={activeGarment.images.detail || activeGarment.images.primary}
                alt="Unconfirmed working catalog motion poster"
                className="w-full h-full object-cover filter brightness-90"
              />
              <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="w-6 h-6 border border-paper bg-warm-black/50 text-paper text-[10px] flex items-center justify-center font-mono">
                  ▷
                </span>
              </span>
              <span className="absolute bottom-1 left-1 font-mono text-[8px] uppercase bg-paper/90 px-1 text-warm-black font-bold">
                MOTION PREVIEW
              </span>
            </button>
          </div>
        </div>

        {/* Short Summary Description */}
        <p className="font-sans text-sm text-warm-black/85 leading-relaxed">
          Product description awaiting confirmation from Mittka.
        </p>

        {/* Size Selection matching Figma 7:57 */}
        <div className="space-y-2.5 pt-2 border-t border-neutral-200">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-warm-black/80 block">
            SIZE OPTION (UNCONFIRMED):
          </span>
          <div role="group" aria-label="Garment size selection" className="grid grid-cols-4 gap-2">
            {['38', '40', '42', '44'].map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSize(size)}
                  className={`
                    h-11 flex items-center justify-center font-mono text-xs border transition-colors
                    ${
                      isSelected
                        ? 'bg-indigo-navy border-indigo-navy text-paper font-bold'
                        : 'bg-[#E3DDD5] border-neutral-300 text-warm-black hover:border-neutral-400 font-medium'
                    }
                  `}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical & Craft Accordion */}
        <Accordion items={accordionItems} defaultOpenId="narrative" />
      </div>
    </Drawer>
  );
};
