import React from 'react';

export interface BrandLogoProps {
  /** Retained for backwards call-site compatibility; always renders the single official original logo. */
  variant?: 'original' | 'white';
  className?: string;
  alt?: string;
}

/**
 * BrandLogo — Single official MITTIKA logo asset preserving exact charkha + wordmark proportions (528:143).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-7 w-auto',
  alt = 'MITTIKA',
}) => (
  <img
    src="/assets/brand/mittika-logo-original.png"
    alt={alt}
    width={528}
    height={143}
    decoding="async"
    className={`block shrink-0 object-contain select-none ${className}`}
  />
);
