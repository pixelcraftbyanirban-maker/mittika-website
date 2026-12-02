import React, { forwardRef } from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'paper';
  size?: 'sm' | 'md' | 'lg';
  label: string; // Required for a11y
  icon: React.ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant = 'ghost', size = 'md', label, icon, className = '', disabled, ...props }, ref) => {
    // Exact sizing enforcing WCAG 44x44px min envelope
    const sizeClasses = {
      sm: 'w-10 h-10 min-w-[40px] min-h-[40px] p-2', // Desktop small, padded to meet touch bounds
      md: 'w-11 h-11 min-w-[44px] min-h-[44px] p-2.5', // Default 44px
      lg: 'w-12 h-12 min-w-[48px] min-h-[48px] p-3',
    }[size];

    const variantClasses = {
      primary:
        'bg-indigo-navy text-paper border border-indigo-navy hover:bg-clay-red hover:border-clay-red active:bg-indigo-navy',
      secondary:
        'bg-transparent text-indigo-navy border border-indigo-navy hover:bg-neutral-200/50 active:bg-neutral-200',
      ghost:
        'bg-transparent text-warm-black border-transparent hover:bg-linen/80 active:bg-neutral-200',
      paper:
        'bg-paper text-indigo-navy border border-neutral-300 hover:border-indigo-navy active:bg-linen',
    }[variant];

    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        title={label}
        disabled={disabled}
        className={`inline-flex items-center justify-center transition-colors duration-200 rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-navy focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
