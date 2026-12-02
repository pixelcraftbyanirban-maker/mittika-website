import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { WayfinderMenu } from './WayfinderMenu';

export const MobileBottomDock: React.FC = () => {
  const { currentDestination, navigateTo } = useNavigation();
  const [isWayfinderOpen, setIsWayfinderOpen] = useState(false);

  const getDestinationLabel = () => {
    switch (currentDestination) {
      case 'ENTRANCE':
        return '❖ ENTRANCE ▾';
      case 'GALLERY':
        return '❖ GALLERY ▾';
      case 'TEXTILE_PAVILION':
        return '❖ TEXTILE ▾';
      case 'BRAND_STORY':
        return '❖ STORY ▾';
      case 'LOOKBOOK':
        return '❖ LOOKBOOK ▾';
      default:
        return '❖ MENU ▾';
    }
  };

  return (
    <nav
      aria-label="Mobile Navigation Dock"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper/98 backdrop-blur-md border-t border-neutral-300 h-[56px] px-5 flex items-center justify-between pb-safe"
    >
      {/* Wayfinder Trigger (Figma 9:36) */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsWayfinderOpen(!isWayfinderOpen)}
          aria-expanded={isWayfinderOpen}
          className="h-[36px] px-3.5 bg-linen/50 border border-neutral-300 font-mono font-bold text-[10px] text-indigo-navy uppercase tracking-wider flex items-center justify-center rounded-none"
        >
          {getDestinationLabel()}
        </button>

        <WayfinderMenu isOpen={isWayfinderOpen} onClose={() => setIsWayfinderOpen(false)} />
      </div>

      {/* Direct Lookbook Trigger (Figma 9:38) */}
      <button
        type="button"
        onClick={() => navigateTo('LOOKBOOK')}
        className={`font-mono text-[10px] uppercase tracking-wider transition-colors py-2 px-1 ${
          currentDestination === 'LOOKBOOK'
            ? 'font-bold text-indigo-navy'
            : 'text-warm-black/80 hover:text-warm-black'
        }`}
      >
        ▦ LOOKBOOK
      </button>

      <a
        href="/cinematic"
        aria-label="Switch to the cinematic experience"
        className="h-[36px] px-2 border border-indigo-navy bg-indigo-navy text-paper font-mono font-bold text-[9px] uppercase tracking-wide flex items-center justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-red"
      >
        CINEMATIC →
      </a>
    </nav>
  );
};
