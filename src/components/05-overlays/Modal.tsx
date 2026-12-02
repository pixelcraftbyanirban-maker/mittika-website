import React, { useEffect, useRef } from 'react';
import { Scrim } from './Scrim';
import { IconButton } from '../01-actions/IconButton';
import { Icons } from '../08-icons/Icons';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = 'max-w-2xl',
  className = '',
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Store currently focused element before modal opened
    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    // 2. Focus first focusable element inside modal
    const timer = setTimeout(() => {
      if (modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          modalRef.current.focus();
        }
      }
    }, 40);

    // 3. Trap keyboard tab key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusables = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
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
          !modalRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (
          document.activeElement === lastEl ||
          !modalRef.current.contains(document.activeElement)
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
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`
          relative w-full ${maxWidth} mx-4 bg-[#CAB29A] text-[#2C241E] border border-[#2C241E]/25
          flex flex-col max-h-[90vh] z-50 transition-all duration-300 ease-out outline-none
          rounded-none ${className}
        `}
      >
        {/* Modal Header */}
        <header className="px-6 py-4 border-b border-[#2C241E]/15 flex items-center justify-between bg-[#FAFAFA] sticky top-0 z-10">
          <div>
            {subtitle && (
              <span className="block font-mono text-[10px] text-[#993333] font-bold uppercase tracking-widest mb-0.5">
                {subtitle}
              </span>
            )}
            <h2 id="modal-title" className="font-serif text-xl sm:text-2xl font-medium text-[#2C241E] leading-tight">
              {title}
            </h2>
          </div>
          <IconButton
            variant="ghost"
            label="Close Dialog"
            icon={<Icons.Close className="w-5 h-5 text-[#2C241E]" />}
            onClick={onClose}
          />
        </header>

        {/* Modal Body - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {children}
        </div>

        {/* Modal Footer - Sticky */}
        {footer && (
          <footer className="px-6 py-4 border-t border-[#2C241E]/15 bg-[#FAFAFA] sticky bottom-0 z-10">
            {footer}
          </footer>
        )}
      </div>
    </Scrim>
  );
};
