import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'brand' | 'clay' | 'ochre' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 tracking-wider',
    md: 'text-xs px-2.5 py-1 tracking-widest',
  }[size];

  const variantClasses = {
    neutral: 'bg-neutral-200/80 text-warm-black border-transparent',
    brand: 'bg-indigo-navy text-paper border-indigo-navy',
    clay: 'bg-clay-red/10 text-clay-red border-clay-red/30',
    ochre: 'bg-ochre/20 text-ochre border-ochre/40', // strictly on dark grounds or with dark text
    outline: 'bg-transparent text-warm-black border-neutral-300',
  }[variant];

  return (
    <span
      className={`inline-flex items-center font-mono uppercase font-normal rounded-none border ${sizeClasses} ${variantClasses} ${className}`}
    >
      {children}
    </span>
  );
};
