import React, { useEffect } from 'react';

export interface ScrimProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  zIndex?: string;
}

export const Scrim: React.FC<ScrimProps> = ({
  isOpen,
  onClose,
  children,
  className = '',
  zIndex = 'z-50',
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 ${zIndex} flex items-center justify-center ${className}`}
      role="presentation"
    >
      {/* Background backdrop with 40% Navy opacity per DEC-028 */}
      <div
        className="absolute inset-0 bg-indigo-navy/40 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />
      {children}
    </div>
  );
};
