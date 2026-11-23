import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useBag } from '../../context/BagContext';
import { useAudio } from '../../context/AudioContext';

export const MobileTopBar: React.FC = () => {
  const { navigateTo, openBag } = useNavigation();
  const { itemCount } = useBag();
  const { isMuted, toggleAudio } = useAudio();

  return (
    <header className="md:hidden sticky top-0 z-40 w-full h-[56px] bg-paper/95 backdrop-blur-md border-b border-neutral-300 px-5 flex items-center justify-between">
      {/* Brand (Figma 9:4) */}
      <button
        type="button"
        onClick={() => navigateTo('ENTRANCE')}
        className="font-serif font-bold text-xl text-warm-black tracking-wide focus-visible:outline-none"
      >
        Mittka
      </button>

      {/* Audio & Bag Actions (Figma 9:5) */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggleAudio}
          className="font-mono text-[10px] text-warm-black/65 uppercase tracking-wider py-1 px-1"
          aria-label={isMuted ? 'Atmospheric Audio: Muted' : 'Atmospheric Audio: Active'}
        >
          {isMuted ? '♫ OFF' : '♫ ON'}
        </button>

        <button
          type="button"
          onClick={openBag}
          className="h-[32px] px-3 bg-indigo-navy text-paper font-mono font-bold text-[10px] uppercase tracking-wider border border-indigo-navy flex items-center justify-center rounded-none"
          aria-label={`Inquiry Bag with ${itemCount} items`}
        >
          BAG ({itemCount})
        </button>
      </div>
    </header>
  );
};
