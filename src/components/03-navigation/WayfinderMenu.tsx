import React, { useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { DestinationId } from '../../types';

export interface WayfinderMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const DESTINATIONS: { id: DestinationId; title: string; subtitle: string; icon: string }[] = [
  {
    id: 'ENTRANCE',
    title: 'Entrance Threshold',
    subtitle: 'Meet Mittka and explore the collection',
    icon: '01',
  },
  {
    id: 'GALLERY',
    title: 'Central Fashion Gallery',
    subtitle: 'Explore the working product catalog',
    icon: '02',
  },
  {
    id: 'TEXTILE_PAVILION',
    title: 'Textile Pavilion',
    subtitle: 'Explore textile details awaiting confirmation',
    icon: '03',
  },
  {
    id: 'BRAND_STORY',
    title: 'Editorial Sanctuary',
    subtitle: 'Read the Mittka brand story',
    icon: '04',
  },
  {
    id: 'LOOKBOOK',
    title: 'Collection Lookbook',
    subtitle: 'Browse the working catalog',
    icon: '05',
  },
];

export const WayfinderMenu: React.FC<WayfinderMenuProps> = ({ isOpen, onClose }) => {
  const { currentDestination, navigateTo, triggerSpatialTransition } = useNavigation();
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        previousFocusRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const closeMenu = () => {
    onClose();
    previousFocusRef.current?.focus();
  };

  const handleSelect = (id: DestinationId) => {
    if (id !== currentDestination) {
      if (id === 'GALLERY' && currentDestination === 'ENTRANCE') {
        triggerSpatialTransition('GALLERY', 'ENTRANCE_DOOR');
      } else if (id !== 'ENTRANCE' && currentDestination !== 'ENTRANCE') {
        triggerSpatialTransition(id, 'INTER_ENVIRONMENT');
      } else {
        navigateTo(id);
      }
    }
    closeMenu();
  };

  return (
    <div
      role="group"
      aria-label="Wayfinder Navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          onClose();
        }
      }}
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[90vw] max-w-xl bg-paper border border-neutral-300 z-50 p-4 transition-all duration-200"
    >
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-200">
        <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
          Spatial Wayfinder Directory
        </span>
        <button
          type="button"
          onClick={closeMenu}
          className="font-mono text-[10px] uppercase text-neutral-400 hover:text-warm-black tracking-wider"
        >
          [ Esc to Close ]
        </button>
      </div>

      <div className="space-y-1">
        {DESTINATIONS.map((dest) => {
          const isActive = currentDestination === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleSelect(dest.id)}
              className={`
                w-full flex items-center justify-between p-3 text-left transition-colors duration-150 rounded-none border
                focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-navy
                ${
                  isActive
                    ? 'bg-linen border-indigo-navy text-indigo-navy'
                    : 'bg-paper border-transparent hover:border-neutral-300 hover:bg-neutral-50 text-warm-black'
                }
              `}
            >
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs text-neutral-400 font-bold">
                  {dest.icon}
                </span>
                <div>
                  <h4 className="font-serif text-base font-medium leading-snug">
                    {dest.title}
                  </h4>
                  <p className="font-sans text-xs text-neutral-500">
                    {dest.subtitle}
                  </p>
                </div>
              </div>
              {isActive ? (
                <span className="font-mono text-[10px] uppercase bg-indigo-navy text-paper px-2 py-0.5 tracking-wider">
                  Current
                </span>
              ) : (
                <span className="font-mono text-xs text-neutral-400">→</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
