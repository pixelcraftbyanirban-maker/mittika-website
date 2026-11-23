import React from 'react';
import { TextileSpecimen } from '../../types';
import { Badge } from './Badge';
import { Button } from '../01-actions/Button';
import { useNavigation } from '../../context/NavigationContext';

export interface TextileCardProps {
  specimen: TextileSpecimen;
  className?: string;
}

export const TextileCard: React.FC<TextileCardProps> = ({ specimen, className = '' }) => {
  const { openTextileDrawer } = useNavigation();

  return (
    <article
      onClick={() => openTextileDrawer(specimen)}
      className={`group bg-paper border border-neutral-300 hover:border-indigo-navy transition-all duration-200 cursor-pointer flex flex-col rounded-none ${className}`}
    >
      <div className="relative aspect-square bg-neutral-100 overflow-hidden border-b border-neutral-300">
        <img
          src={specimen.images.macro}
          alt="Unconfirmed textile image; material identification awaiting confirmation"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="brand" size="sm">
            {specimen.specimenNumber}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="bg-paper/95 text-warm-black font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-neutral-300">
            DETAILS UNCONFIRMED
          </span>
          <span className="bg-indigo-navy text-paper font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            View Entry
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500 mb-1.5">
            <span>{specimen.accessionNumber}</span>
            <span className="text-clay-red">DETAILS UNCONFIRMED</span>
          </div>
          <h3 className="font-serif text-lg font-medium text-warm-black leading-snug mb-2 group-hover:text-indigo-navy transition-colors">
            Textile details awaiting confirmation
          </h3>
          <p className="font-sans text-xs text-warm-black/80 line-clamp-2 mb-3 leading-relaxed">
            Textile description awaiting confirmation from Mittka.
          </p>
        </div>

        <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
          <span className="font-mono text-[11px] text-neutral-500">
            Material specifications awaiting confirmation
          </span>
          <Button
            variant="text"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              openTextileDrawer(specimen);
            }}
          >
            View Working Entry →
          </Button>
        </div>
      </div>
    </article>
  );
};
