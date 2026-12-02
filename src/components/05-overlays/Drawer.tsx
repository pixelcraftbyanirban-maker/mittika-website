import React, { useEffect, useRef } from 'react';
import { Scrim } from './Scrim';
import { IconButton } from '../01-actions/IconButton';
import { Icons } from '../08-icons/Icons';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 'sm:max-w-[540px]',
  className = '',
}) => {
  const asideRef = useRef<HTMLElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Store currently focused element before drawer opened
    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    // 2. Focus first focusable element inside drawer
    const timer = setTimeout(() => {
      if (asideRef.current) {
        const focusables = Array.from(
          asideRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          asideRef.current.focus();
        }
      }
    }, 40);

    // 3. Trap keyboard tab key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !asideRef.current) return;

      const focusables = Array.from(
        asideRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (
          document.activeElement === firstEl ||
          !asideRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (
          document.activeElement === lastEl ||
          !asideRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      // 4. Restore focus upon closing
      if (
        previousActiveElementRef.current &&
        typeof previousActiveElementRef.current.focus === 'function' &&
        document.contains(previousActiveElementRef.current)
      ) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Scrim isOpen={isOpen} onClose={onClose}>
      <aside
        ref={asideRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className={`
          absolute right-0 top-0 bottom-0 w-full ${width} bg-[#CAB29A] text-[#2C241E] border-l border-[#2C241E]/20
          flex flex-col z-50 transition-transform duration-300 ease-out outline-none
          max-md:top-auto max-md:bottom-0 max-md:max-h-[92dvh] max-md:border-t max-md:border-l-0
          rounded-none ${className}
        `}
      >
        {/* Mobile drag handle hint */}
        <div className="md:hidden w-12 h-1 bg-[#2C241E]/30 mx-auto mt-2 mb-1" />

        {/* Drawer Header */}
        <header className="px-6 py-4 border-b border-[#2C241E]/15 flex items-center justify-between bg-[#FAFAFA] sticky top-0 z-10">
          <div>
            {subtitle && (
              <span className="block font-mono text-[10px] text-[#993333] font-bold uppercase tracking-widest mb-0.5">
                {subtitle}
              </span>
            )}
            <h2 id="drawer-title" className="font-serif text-xl sm:text-2xl font-medium text-[#2C241E] leading-tight">
              {title}
            </h2>
          </div>
          <IconButton
            variant="ghost"
            label="Close Drawer"
            icon={<Icons.Close className="w-5 h-5 text-[#2C241E]" />}
            onClick={onClose}
          />
        </header>

        {/* Drawer Body - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {children}
        </div>

        {/* Drawer Footer - Sticky */}
        {footer && (
          <footer className="px-6 py-4 border-t border-[#2C241E]/15 bg-[#FAFAFA] sticky bottom-0 z-10">
            {footer}
          </footer>
        )}
      </aside>
    </Scrim>
  );
};
