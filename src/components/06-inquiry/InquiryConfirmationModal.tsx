import React, { useState } from 'react';
import { useBag } from '../../context/BagContext';
import { useNavigation } from '../../context/NavigationContext';
import { Modal } from '../05-overlays/Modal';

export const InquiryConfirmationModal: React.FC = () => {
  const { isInquiryConfirmationOpen, closeInquiryConfirmation, navigateTo } = useNavigation();
  const { lastSubmissionResult } = useBag();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const referenceToken = lastSubmissionResult?.referenceToken || 'MITTKA-2026-LOCAL';

  const handleCopy = async () => {
    setCopied(false);
    setCopyFailed(false);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable.');
      }

      await navigator.clipboard.writeText(referenceToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyFailed(true);
    }
  };

  const handleReturnToGallery = () => {
    closeInquiryConfirmation();
    navigateTo('GALLERY');
  };

  const handleReturnToLookbook = () => {
    closeInquiryConfirmation();
    navigateTo('LOOKBOOK');
  };

  return (
    <Modal
      isOpen={isInquiryConfirmationOpen}
      onClose={closeInquiryConfirmation}
      title="Local Reference Created"
      subtitle="PREVIEW REFERENCE · NOT SENT TO MITTKA"
      maxWidth="max-w-[720px]"
      footer={
        <div className="flex flex-col items-center gap-3 w-full">
          <button
            type="button"
            onClick={handleReturnToGallery}
            className="w-full h-[52px] bg-indigo-navy text-paper font-mono text-xs font-bold uppercase tracking-wider hover:bg-warm-black transition-colors flex items-center justify-center"
          >
            RETURN TO GALLERY →
          </button>
          <button
            type="button"
            onClick={handleReturnToLookbook}
            className="font-sans text-[13px] font-medium text-warm-black/65 underline hover:text-warm-black transition-colors"
          >
            Or Explore Collection Lookbook Index
          </button>
        </div>
      }
    >
      <div className="text-center space-y-5 py-2">
        {/* Brand mark */}
        <div className="w-[52px] h-[52px] border border-clay-red mx-auto flex items-center justify-center bg-clay-red/10">
          <span className="font-serif text-2xl font-bold text-clay-red leading-none">
            M
          </span>
        </div>

        <h3 className="font-serif text-3xl sm:text-[36px] font-bold text-warm-black leading-tight">
          Local Reference Created
        </h3>

        {/* Reference Token Container matching Figma 8:73 */}
        <div className="bg-[#E3DDD5]/40 border border-neutral-300 h-[52px] px-5 max-w-[608px] mx-auto flex items-center justify-between">
          <span className="font-mono text-[13px] font-bold text-indigo-navy tracking-wider select-all">
            REF: {referenceToken}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-live="polite"
            aria-atomic="true"
            className="h-8 px-3 bg-paper border border-neutral-300 font-mono text-[10px] font-bold text-warm-black uppercase hover:border-neutral-400 transition-colors"
          >
            {copied ? '✓ COPIED' : copyFailed ? 'COPY FAILED' : '📋 COPY REF'}
          </button>
        </div>

        {/* Preview status; the current build does not transmit this inquiry. */}
        <div className="bg-[#E3DDD5]/50 border border-neutral-300 p-4 sm:p-5 max-w-[608px] mx-auto text-left space-y-1.5">
          <span className="font-mono text-[10px] text-clay-red font-bold uppercase tracking-wider block">
            LOCAL PREVIEW STATUS
          </span>
          <p className="font-sans text-xs text-warm-black/85 leading-relaxed">
            This preview created a reference in your browser only. It did not send your details or inquiry to Mittka.
          </p>
        </div>

        {/* Current local preview summary */}
        <div className="bg-paper border border-neutral-300 p-4 sm:p-5 max-w-[608px] mx-auto text-left space-y-2">
          <span className="font-mono text-[10px] text-neutral-500 font-bold uppercase tracking-wider block">
            REFERENCE STATUS
          </span>
          <p className="font-serif text-base sm:text-[17px] font-bold text-warm-black">
            Reference available to copy
          </p>
          <p className="font-mono text-[11px] text-indigo-navy font-semibold">
            Product and price details remain unconfirmed.
          </p>
        </div>
      </div>
    </Modal>
  );
};
