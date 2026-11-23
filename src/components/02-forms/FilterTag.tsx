import React from 'react';

export interface FilterTagProps {
  label: string;
  count?: number;
  isActive: boolean;
  onClick: () => void;
  className?: string;
}

export const FilterTag: React.FC<FilterTagProps> = ({
  label,
  count,
  isActive,
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider
        border rounded-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-indigo-navy focus-visible:ring-offset-1 select-none min-h-[36px]
        ${
          isActive
            ? 'bg-indigo-navy text-paper border-indigo-navy'
            : 'bg-paper text-warm-black border-neutral-300 hover:border-neutral-500 hover:bg-neutral-50'
        }
        ${className}
      `}
    >
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={`text-[10px] px-1 py-0.2 border ${
            isActive ? 'border-paper/40 text-paper' : 'border-neutral-300 text-neutral-500'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};
