import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <line x1="13" y1="8" x2="3" y2="8" />
    <polyline points="7 4 3 8 7 12" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <line x1="3" y1="8" x2="13" y2="8" />
    <polyline points="9 4 13 8 9 12" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <polyline points="4 6 8 10 12 6" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <line x1="4" y1="4" x2="12" y2="12" />
    <line x1="12" y1="4" x2="4" y2="12" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <circle cx="7" cy="7" r="4.5" />
    <line x1="10.5" y1="10.5" x2="14" y2="14" />
  </svg>
);

export const BagIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <rect x="3" y="5" width="10" height="9" />
    <path d="M5.5 5V3.5C5.5 2.12 6.62 1 8 1C9.38 1 10.5 2.12 10.5 3.5V5" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <line x1="2" y1="4" x2="14" y2="4" />
    <line x1="2" y1="8" x2="14" y2="8" />
    <line x1="2" y1="12" x2="14" y2="12" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <line x1="8" y1="3" x2="8" y2="13" />
    <line x1="3" y1="8" x2="13" y2="8" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <line x1="3" y1="8" x2="13" y2="8" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className={className} {...props}>
    <polyline points="3 8 6.5 11.5 13 4" />
  </svg>
);

export const ExternalIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <path d="M12 9V13H3V4H7" />
    <polyline points="9 2 14 2 14 7" />
    <line x1="7" y1="9" x2="14" y2="2" />
  </svg>
);

export const InfoIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <circle cx="8" cy="8" r="6" />
    <line x1="8" y1="7" x2="8" y2="11" />
    <circle cx="8" cy="4.5" r="0.5" fill="currentColor" />
  </svg>
);

export const FilterIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <polygon points="2 3 14 3 9.5 8.5 9.5 13 6.5 11 6.5 8.5 2 3" />
  </svg>
);

export const VolumeIcon: React.FC<IconProps & { isPlaying?: boolean }> = ({ isPlaying = true, size = 16, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className={className} {...props}>
    <polygon points="2 5 5 5 9 2 9 14 5 11 2 11 2 5" fill="currentColor" fillOpacity="0.1" />
    {isPlaying ? (
      <path d="M12 5C12.8 6 13.2 7 13.2 8C13.2 9 12.8 10 12 11" />
    ) : (
      <line x1="11.5" y1="5.5" x2="14.5" y2="10.5" />
    )}
  </svg>
);

export const Icons = {
  ArrowLeft: ArrowLeftIcon,
  ArrowRight: ArrowRightIcon,
  ChevronDown: ChevronDownIcon,
  Close: CloseIcon,
  Search: SearchIcon,
  Bag: BagIcon,
  Menu: MenuIcon,
  Plus: PlusIcon,
  Minus: MinusIcon,
  Check: CheckIcon,
  External: ExternalIcon,
  Info: InfoIcon,
  Filter: FilterIcon,
  Volume: VolumeIcon,
};
