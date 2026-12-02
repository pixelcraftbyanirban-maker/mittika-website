import React, { forwardRef } from 'react';
import { Icons } from '../08-icons/Icons';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, error, checked, className = '', ...props }, ref) => {
    const inputId = id || `check-${Math.random().toString(36).substring(2, 9)}`;

    return (
      <div className={`flex flex-col space-y-1 ${className}`}>
        <label htmlFor={inputId} className="inline-flex items-start cursor-pointer select-none group">
          <div className="relative flex items-center justify-center mt-0.5">
            <input
              id={inputId}
              ref={ref}
              type="checkbox"
              checked={checked}
              className="sr-only"
              {...props}
            />
            <div
              className={`
                w-4 h-4 border transition-colors rounded-none flex items-center justify-center
                group-focus-within:ring-2 group-focus-within:ring-indigo-navy group-focus-within:ring-offset-1
                ${
                  checked
                    ? 'border-indigo-navy bg-indigo-navy text-paper'
                    : error
                    ? 'border-clay-red bg-paper'
                    : 'border-neutral-400 bg-paper group-hover:border-indigo-navy'
                }
              `}
            >
              {checked && <Icons.Check className="w-3 h-3 stroke-[3]" />}
            </div>
          </div>
          <span className="ml-2.5 font-sans text-xs text-warm-black leading-relaxed">
            {label}
          </span>
        </label>
        {error && (
          <span role="alert" className="font-mono text-[11px] text-clay-red tracking-tight ml-6">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
