import React from 'react';
import { GalleryViewMode } from '../../types';

export interface TabsProps {
  activeMode: GalleryViewMode;
  onChange: (mode: GalleryViewMode) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ activeMode, onChange, className = '' }) => {
  const tabs: { mode: GalleryViewMode; label: string; icon: string }[] = [
    { mode: 'VISTA', label: 'Vista', icon: '❖' },
    { mode: 'BROADSHEET', label: 'Broadsheet', icon: '▤' },
    { mode: 'INDEX', label: 'Index', icon: '▦' },
  ];

  return (
    <div
      role="tablist"
      aria-label="Gallery View Mode"
      className={`inline-flex border border-neutral-300 bg-paper p-0.5 rounded-none ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeMode === tab.mode;
        return (
          <button
            key={tab.mode}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onChange(tab.mode)}
            className={`
              inline-flex items-center space-x-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider
              transition-all duration-150 rounded-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-navy
              ${
                isActive
                  ? 'bg-indigo-navy text-paper font-semibold'
                  : 'text-warm-black/70 hover:text-warm-black hover:bg-neutral-100'
              }
            `}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
