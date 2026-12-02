import React, { useState, useRef, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useBag } from '../../context/BagContext';
import { useAudio } from '../../context/AudioContext';
import { WayfinderMenu } from './WayfinderMenu';
import { BrandLogo } from '../../../components/04-content/BrandLogo';

export const PersistentHUD: React.FC = () => {
  const { currentDestination, navigateTo, openBag } = useNavigation();
  const { itemCount } = useBag();
  const { isMuted, toggleAudio } = useAudio();
  const [isWayfinderOpen, setIsWayfinderOpen] = useState(false);
  const wayfinderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wayfinderRef.current && !wayfinderRef.current.contains(event.target as Node)) {
        setIsWayfinderOpen(false);
      }
    };
    if (isWayfinderOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isWayfinderOpen]);

  const getDestinationLabel = () => {
    switch (currentDestination) {
      case 'ENTRANCE':
        return '❖ ENTRANCE ▾';
      case 'GALLERY':
        return '❖ CENTRAL GALLERY ▾';
      case 'TEXTILE_PAVILION':
        return '❖ TEXTILE PAVILION ▾';
      case 'BRAND_STORY':
        return '❖ BRAND STORY ▾';
      case 'LOOKBOOK':
        return '❖ LOOKBOOK INDEX ▾';
      default:
        return '❖ WAYFINDER ▾';
    }
  };

  return (
    <header className="hidden md:flex sticky top-0 z-40 w-full h-[72px] bg-paper/95 backdrop-blur-md border-b border-neutral-300 px-8 lg:px-12 items-center justify-between">
      {/* Left: Brand Identity & Audio State (Figma 46:3) */}
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => navigateTo('ENTRANCE')}
          aria-label="MITTKA Home"
          className="hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-red"
        >
          <BrandLogo className="h-7 lg:h-8 w-auto" />
        </button>

        <div className="w-px h-4 bg-neutral-300" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleAudio}
          className="font-mono text-[11px] text-warm-black/70 hover:text-warm-black uppercase transition-colors"
          title={isMuted ? 'Atmospheric Audio: Muted' : 'Atmospheric Audio: Active'}
        >
          {isMuted ? '♫ AUDIO: OFF' : '♫ AUDIO: ON'}
        </button>
      </div>

      {/* Center: Wayfinder Trigger & Dropdown (Figma 46:7) */}
      <div className="relative" ref={wayfinderRef}>
        <button
          type="button"
          onClick={() => setIsWayfinderOpen(!isWayfinderOpen)}
          aria-expanded={isWayfinderOpen}
          className={`
            h-[40px] px-4 font-mono text-xs uppercase tracking-wider border transition-colors rounded-none flex items-center gap-2
            ${
              isWayfinderOpen
                ? 'bg-indigo-navy text-paper border-indigo-navy font-bold'
                : 'bg-linen/40 text-indigo-navy border-neutral-300 hover:border-neutral-400'
            }
          `}
        >
          <span>{getDestinationLabel()}</span>
        </button>

        <WayfinderMenu isOpen={isWayfinderOpen} onClose={() => setIsWayfinderOpen(false)} />
      </div>

      {/* Right: Experience Switch, Lookbook Link & Bag Drawer Trigger */}
      <div className="flex items-center gap-3 lg:gap-6">
        <a
          href="/cinematic"
          aria-label="Switch to the cinematic experience"
          className="h-[40px] px-3 bg-linen/40 text-indigo-navy border border-neutral-300 hover:border-indigo-navy hover:bg-linen/80 font-mono text-[10px] lg:text-xs uppercase tracking-wider transition-colors flex items-center justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-red"
        >
          CINEMATIC →
        </a>

        <button
          type="button"
          onClick={() => navigateTo('LOOKBOOK')}
          className={`font-mono text-xs uppercase tracking-wider transition-colors ${
            currentDestination === 'LOOKBOOK'
              ? 'text-indigo-navy font-bold'
              : 'text-warm-black/80 hover:text-warm-black'
          }`}
        >
          ▦ LOOKBOOK INDEX
        </button>

        <button
          type="button"
          onClick={openBag}
          aria-label={`Inquiry Bag with ${itemCount} items`}
          className="h-[40px] px-4 bg-indigo-navy hover:bg-clay-red active:bg-warm-black text-paper font-mono font-bold text-[11px] uppercase tracking-wider transition-colors border border-indigo-navy hover:border-clay-red flex items-center justify-center rounded-none"
        >
          BAG ({itemCount})
        </button>
      </div>
    </header>
  );
};
