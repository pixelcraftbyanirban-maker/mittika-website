import React, { useState } from 'react';
import { GARMENT_CATALOG } from '../data/catalog';
import { Garment } from '../types';
import { ExhibitCard } from '../components/04-content/ExhibitCard';
import { WovenBackdrop } from '../components/04-content/WovenBackdrop';

export const LookbookView: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filterChips = [
    { id: 'ALL', label: 'ALL WORKING ENTRIES (05)', count: 5 },
    { id: 'COATS', label: 'WORKING LABEL: COATS (02)', count: 2 },
    { id: 'TUNICS', label: 'WORKING LABEL: TUNICS (02)', count: 2 },
    { id: 'TROUSERS', label: 'WORKING LABEL: TROUSERS (01)', count: 1 },
    { id: 'INDIGO', label: 'WORKING TAG: INDIGO', count: 1 },
    { id: 'MATKA', label: 'WORKING TAG: MATKA', count: 1 },
  ];

  const filteredGarments: Garment[] = GARMENT_CATALOG.filter((garment: Garment) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'COATS') {
      return (
        garment.category === 'COATS' ||
        garment.title.toLowerCase().includes('coat') ||
        garment.title.toLowerCase().includes('trench')
      );
    }
    if (activeFilter === 'TUNICS') {
      return (
        garment.category === 'TUNICS' ||
        garment.title.toLowerCase().includes('tunic') ||
        garment.title.toLowerCase().includes('kurta')
      );
    }
    if (activeFilter === 'TROUSERS') {
      return (
        garment.category === 'TROUSERS' ||
        garment.title.toLowerCase().includes('trouser')
      );
    }
    if (activeFilter === 'INDIGO') {
      return (
        garment.craftDetails.dye.toLowerCase().includes('indigo') ||
        garment.dye.toLowerCase().includes('indigo')
      );
    }
    if (activeFilter === 'MATKA') {
      return (
        garment.textile.toLowerCase().includes('matka') ||
        garment.title.toLowerCase().includes('matka')
      );
    }
    return true;
  });

  return (
    <div className="relative min-h-[calc(100vh-72px)] bg-[#CAB29A] text-[#2C241E] flex flex-col justify-between overflow-hidden">
      <WovenBackdrop textureOpacityClassName="opacity-[0.22]" />

      {/* Header & Filter Bar (Warm Editorial Translucent Linen Glass) */}
      <div className="relative z-10 bg-[#E3DDD5]/[0.86] backdrop-blur-[12px] border-b border-[#2C241E]/15 px-6 sm:px-12 py-6 sm:py-8">
        <div className="max-w-[1344px] mx-auto flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <h2 className="font-serif text-2xl sm:text-[32px] font-bold text-[#2C241E] leading-tight">
              Collection Lookbook Index
            </h2>
            <span className="bg-[#FAFAFA]/[0.88] text-[#2C241E] border border-[#2C241E]/15 border-l-2 border-l-[#993333] px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
              WORKING CATALOG · DETAILS AND ASSET MAPPINGS AWAIT MITTKA CONFIRMATION
            </span>
          </div>

          {/* Filter Chips Bar */}
          <div
            className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-1 scrollbar-none"
            role="toolbar"
            aria-label="Filter Silhouettes and Materials"
          >
            {filterChips.map((chip) => {
              const isActive = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(chip.id)}
                  className={`h-9 px-3.5 sm:px-4 text-[10px] font-mono tracking-wider uppercase transition-colors shrink-0 whitespace-nowrap border ${
                    isActive
                      ? 'bg-[#1C2A39] border-[#1C2A39] text-[#FAFAFA] font-bold'
                      : 'bg-[#FAFAFA] border-[#1C2A39]/20 text-[#2C241E] hover:border-[#993333]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Catalog Editorial Grid matching Figma 5:97 */}
      <main className="relative z-10 flex-1 max-w-[1344px] mx-auto w-full px-6 sm:px-12 py-8">
        {filteredGarments.length === 0 ? (
          <div className="text-center py-16 space-y-4 bg-[#FAFAFA] border border-[#E3DDD5] p-8">
            <h3 className="font-serif text-2xl font-medium text-[#2C241E]">
              No Specimens Match Selected Criteria
            </h3>
            <p className="font-sans text-xs text-[#2C241E]/80 max-w-xs mx-auto">
              Reset your filters to explore the complete five-exhibit curatorial collection.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('ALL')}
              className="font-mono text-xs uppercase underline tracking-wider text-[#993333] font-bold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredGarments.map((garment: Garment) => (
              <ExhibitCard key={garment.id} garment={garment} layout="grid" />
            ))}
          </div>
        )}
      </main>

      {/* Curatorial Ledger Footer (Warm Editorial Translucent Linen Glass) */}
      <footer className="relative z-10 border-t border-[#2C241E]/15 bg-[#E3DDD5]/[0.86] backdrop-blur-[12px] px-6 sm:px-12 py-4 font-mono text-[11px] text-[#2C241E]">
        <div className="max-w-[1344px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>PRODUCT DETAILS ARE UNCONFIRMED</span>
          <span>THIS PREVIEW CATALOG DOES NOT CONFIRM INVENTORY OR PRODUCTION</span>
        </div>
      </footer>
    </div>
  );
};
