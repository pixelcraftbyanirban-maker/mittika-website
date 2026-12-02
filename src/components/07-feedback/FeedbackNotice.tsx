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
    advisory: 'bg-[#E3DDD5] border-[#993333] text-[#2C241E]',
    warning: 'bg-[#E8A365]/25 border-[#993333] text-[#2C241E]',
    error: 'bg-[#993333]/15 border-[#993333] text-[#2C241E]',
    receipt: 'bg-[#FAFAFA] border-[#993333] text-[#2C241E]',
  }[variant];

  const iconVariants = {
    advisory: <Icons.Info className="w-4 h-4 text-[#993333] flex-shrink-0 mt-0.5" />,
    warning: <Icons.Info className="w-4 h-4 text-[#993333] flex-shrink-0 mt-0.5" />,
    error: <Icons.Info className="w-4 h-4 text-[#993333] flex-shrink-0 mt-0.5" />,
    receipt: <Icons.Check className="w-4 h-4 text-[#993333] flex-shrink-0 mt-0.5" />,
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
        <div className="font-sans text-xs leading-relaxed text-[#2C241E]">
          {children}
        </div>
      </div>
    </div>
  );
};
