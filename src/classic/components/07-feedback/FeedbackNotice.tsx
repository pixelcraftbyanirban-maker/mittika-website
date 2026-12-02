import React from 'react';
import { Icons } from '../08-icons/Icons';

export interface FeedbackNoticeProps {
  title?: string;
  children: React.ReactNode;
  variant?: 'advisory' | 'warning' | 'error' | 'receipt';
  className?: string;
}

export const FeedbackNotice: React.FC<FeedbackNoticeProps> = ({
  title,
  children,
  variant = 'advisory',
  className = '',
}) => {
  const variantStyles = {
    advisory: 'bg-linen/60 border-indigo-navy text-warm-black',
    warning: 'bg-ochre/10 border-ochre text-warm-black',
    error: 'bg-clay-red/10 border-clay-red text-warm-black',
    receipt: 'bg-paper border-clay-red text-warm-black',
  }[variant];

  const iconVariants = {
    advisory: <Icons.Info className="w-4 h-4 text-indigo-navy flex-shrink-0 mt-0.5" />,
    warning: <Icons.Info className="w-4 h-4 text-ochre flex-shrink-0 mt-0.5" />,
    error: <Icons.Info className="w-4 h-4 text-clay-red flex-shrink-0 mt-0.5" />,
    receipt: <Icons.Check className="w-4 h-4 text-clay-red flex-shrink-0 mt-0.5" />,
  }[variant];

  return (
    <div
      role="region"
      aria-label={title || 'Advisory Notice'}
      className={`p-4 border-l-2 border rounded-none transition-all flex items-start space-x-3 ${variantStyles} ${className}`}
    >
      {iconVariants}
      <div className="flex-1 space-y-1">
        {title && (
          <h4 className="font-mono text-xs uppercase tracking-wider font-semibold">
            {title}
          </h4>
        )}
        <div className="font-sans text-xs leading-relaxed text-warm-black/90">
          {children}
        </div>
      </div>
    </div>
  );
};
