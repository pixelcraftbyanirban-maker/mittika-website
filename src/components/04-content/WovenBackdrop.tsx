import React from 'react';

interface WovenBackdropProps {
  /** Opacity of the handloom woven textile layer over #CAB29A base */
  textureOpacityClassName?: string;
  /** Optional extra classes for z-index or positioning context */
  className?: string;
}

/**
 * WovenBackdrop — Level 3 & Level 4 fallback ground system for MITTIKA.
 * Renders the warm linen clay base (#CAB29A) with a subtle, non-distracting
 * Jamdani handloom textile weave overlay behind editorial content when no
 * Level 1 video or Level 2 dedicated photograph is present.
 */
export const WovenBackdrop: React.FC<WovenBackdropProps> = ({
  textureOpacityClassName = 'opacity-[0.22]',
  className = 'z-0',
}) => (
  <div
    className={`absolute inset-0 bg-[#CAB29A] pointer-events-none overflow-hidden ${className}`}
    aria-hidden="true"
  >
    <img
      src="/assets/materials/jamdani-weave-macro.jpg"
      alt=""
      loading="lazy"
      decoding="async"
      className={`w-full h-full object-cover object-center select-none ${textureOpacityClassName}`}
    />
  </div>
);
