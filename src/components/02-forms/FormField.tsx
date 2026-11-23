import React, { forwardRef } from 'react';

export interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  isTextarea?: boolean;
  rows?: number;
}

export const FormField = forwardRef<HTMLInputElement | HTMLTextAreaElement, FormFieldProps>(
  ({ label, id, error, helperText, isTextarea = false, rows = 4, required, className = '', ...props }, ref) => {
    const inputId = id || `field-${label.toLowerCase().replace(/\s+/g, '-')}`;

    const baseInputStyles = `
      w-full bg-paper text-warm-black rounded-none border transition-colors duration-200
      px-3.5 py-2.5 text-sm font-sans placeholder:text-neutral-400
      focus:outline-none focus:ring-1 focus:ring-indigo-navy focus:border-indigo-navy
      disabled:bg-neutral-100 disabled:text-neutral-400 disabled:cursor-not-allowed
      ${error ? 'border-clay-red ring-1 ring-clay-red' : 'border-neutral-300 hover:border-neutral-400'}
    `;

    return (
      <div className={`flex flex-col space-y-1.5 ${className}`}>
        <div className="flex items-baseline justify-between">
          <label htmlFor={inputId} className="font-mono text-xs uppercase tracking-wider text-warm-black">
            {label} {required && <span className="text-clay-red">*</span>}
          </label>
          {error && (
            <span role="alert" className="font-mono text-[11px] text-clay-red tracking-tight">
              {error}
            </span>
          )}
        </div>

        {isTextarea ? (
          <textarea
            id={inputId}
            ref={ref as React.ForwardedRef<HTMLTextAreaElement>}
            rows={rows}
            required={required}
            className={`${baseInputStyles} resize-y min-h-[96px]`}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={inputId}
            ref={ref as React.ForwardedRef<HTMLInputElement>}
            required={required}
            className={baseInputStyles}
            {...props}
          />
        )}

        {helperText && !error && (
          <p className="font-mono text-[11px] text-neutral-500 tracking-tight">{helperText}</p>
        )}
      </div>
    );
  }
);

FormField.displayName = 'FormField';
