import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'text';
export type ButtonSize = 'default' | 'small' | 'large' | 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'default',
  fullWidth = false,
  disabled = false,
  className = '',
  children,
  ...props
}) => {
  const baseStyles =
    'font-mono uppercase font-bold tracking-wider inline-flex items-center justify-center transition-colors duration-200 select-none cursor-pointer border rounded-none min-h-[44px]';

  const sizeStyles = {
    small: 'text-[10px] px-4 py-2 h-[36px]',
    sm: 'text-[10px] px-4 py-2 h-[36px]',
    default: 'text-[11px] px-6 py-3 h-[48px]',
    md: 'text-[11px] px-6 py-3 h-[48px]',
    large: 'text-[12px] px-8 py-4 h-[52px]',
    lg: 'text-[12px] px-8 py-4 h-[52px]',
  }[size];

  const variantStyles = {
    primary: disabled
      ? 'bg-neutral-300 text-neutral-500 border-neutral-300 cursor-not-allowed'
      : 'bg-indigo-navy text-paper border-indigo-navy hover:bg-clay-red hover:border-clay-red active:bg-warm-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-navy',
    secondary: disabled
      ? 'bg-transparent text-neutral-400 border-neutral-300 cursor-not-allowed'
      : 'bg-paper text-warm-black border-neutral-300 hover:border-indigo-navy hover:bg-linen/30 active:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-navy',
    tertiary: disabled
      ? 'bg-transparent text-neutral-400 border-transparent cursor-not-allowed'
      : 'bg-linen/50 text-indigo-navy border-neutral-300 hover:bg-linen active:bg-linen/80',
    text: disabled
      ? 'bg-transparent text-neutral-400 border-transparent cursor-not-allowed'
      : 'bg-transparent text-warm-black/80 border-transparent hover:text-indigo-navy hover:underline active:text-warm-black px-0',
  }[variant];

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
