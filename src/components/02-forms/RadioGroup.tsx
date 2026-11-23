import React from 'react';
import { Icons } from '../08-icons/Icons';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  label,
  options,
  selectedValue,
  onChange,
  className = '',
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <span className="block font-mono text-xs uppercase tracking-wider text-warm-black mb-1">
          {label}
        </span>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label={label}>
        {options.map((option) => {
          const isSelected = selectedValue === option.value;
          return (
            <label
              key={option.value}
              className={`
                flex flex-col justify-between p-3 cursor-pointer border rounded-none transition-all duration-200
                ${
                  isSelected
                    ? 'border-indigo-navy bg-paper ring-1 ring-indigo-navy text-indigo-navy'
                    : 'border-neutral-300 bg-paper/60 hover:border-neutral-400 text-warm-black'
                }
              `}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider font-medium">
                  {option.label}
                </span>
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onChange(option.value)}
                  className="sr-only"
                />
                <span
                  className={`w-3.5 h-3.5 border flex items-center justify-center rounded-none ${
                    isSelected ? 'border-indigo-navy bg-indigo-navy' : 'border-neutral-300 bg-white'
                  }`}
                >
                  {isSelected && <Icons.Check className="w-2.5 h-2.5 text-paper stroke-[3]" />}
                </span>
              </div>
              {option.description && (
                <span className="mt-1 font-sans text-xs text-neutral-500 leading-snug">
                  {option.description}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
};
