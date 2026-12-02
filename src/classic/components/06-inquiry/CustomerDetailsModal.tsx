import React, { useEffect, useState } from 'react';
import { useBag } from '../../context/BagContext';
import { useNavigation } from '../../context/NavigationContext';
import { Modal } from '../05-overlays/Modal';
import { FeedbackNotice } from '../07-feedback/FeedbackNotice';
import { InquiryFormData } from '../../types';

export const CustomerDetailsModal: React.FC = () => {
  const { isCustomerDetailsOpen, closeCustomerDetails, openOrderReview, openInquiryConfirmation } =
    useNavigation();
  const { submitInquiry, isSubmitting } = useBag();

  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    preferredContactChannel: 'EMAIL',
    notes: '',
    agreedToConsultation: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const isPhoneRequired =
    formData.preferredContactChannel === 'WHATSAPP' ||
    formData.preferredContactChannel === 'PHONE';

  useEffect(() => {
    const firstInvalidFieldId = errors.fullName
      ? 'customer-name'
      : errors.email
      ? 'customer-email'
      : errors.phone
      ? 'customer-phone'
      : errors.agreedToConsultation
      ? 'customer-preview-consent'
      : null;

    if (firstInvalidFieldId) {
      document.getElementById(firstInvalidFieldId)?.focus();
    }
  }, [errors]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (isPhoneRequired) {
      if (!formData.phone.trim()) {
        newErrors.phone = 'Telephone / WhatsApp number is required for direct contact';
      }
    }

    if (!formData.agreedToConsultation) {
      newErrors.agreedToConsultation = 'Please acknowledge the local preview notice';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);

    if (!validate()) {
      return;
    }

    try {
      const result = await submitInquiry(formData);
      if (result.success) {
        closeCustomerDetails();
        openInquiryConfirmation();
      } else {
        setSubmissionError(result.error || 'Unable to generate your local inquiry preview. Please try again.');
      }
    } catch {
      setSubmissionError('Could not create a local preview reference. Please try again.');
    }
  };

  const handleBackToReview = () => {
    closeCustomerDetails();
    openOrderReview();
  };

  return (
    <Modal
      isOpen={isCustomerDetailsOpen}
      onClose={closeCustomerDetails}
      title="Contact Details · Local Preview"
      subtitle="STEP 02 OF 02 · LOCAL PREVIEW DETAILS"
      maxWidth="max-w-[720px]"
      footer={
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
          <button
            type="button"
            onClick={handleBackToReview}
            disabled={isSubmitting}
            className="w-full sm:w-auto h-[52px] px-6 bg-paper border border-neutral-300 font-mono text-[11px] font-bold text-warm-black uppercase tracking-wider hover:border-neutral-400 transition-colors"
          >
            ← BACK TO REVIEW
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full sm:w-auto h-[52px] px-8 bg-indigo-navy text-paper font-mono text-xs font-bold uppercase tracking-wider hover:bg-warm-black transition-colors flex items-center justify-center disabled:opacity-50"
          >
            {isSubmitting ? 'SAVING LOCAL PREVIEW...' : 'CREATE LOCAL REFERENCE →'}
          </button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {submissionError && (
          <FeedbackNotice variant="error" title="Preview Error">
            {submissionError}
          </FeedbackNotice>
        )}

        {/* Patron Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="customer-name" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-warm-black/80">
            NAME *
          </label>
          <input
            id="customer-name"
            type="text"
            required
            placeholder="Enter a name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'customer-name-error' : undefined}
            className="w-full h-12 px-4 bg-paper border border-neutral-300 font-sans text-sm text-warm-black focus:outline-none focus:border-indigo-navy transition-colors rounded-none"
          />
          {errors.fullName && (
            <span id="customer-name-error" className="font-mono text-[10px] text-clay-red">{errors.fullName}</span>
          )}
        </div>

        {/* Electronic Mail Address */}
        <div className="space-y-1.5">
          <label htmlFor="customer-email" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-warm-black/80">
            EMAIL ADDRESS *
          </label>
          <input
            id="customer-email"
            type="email"
            required
            placeholder="name@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'customer-email-error' : undefined}
            className="w-full h-12 px-4 bg-paper border border-neutral-300 font-sans text-sm text-warm-black focus:outline-none focus:border-indigo-navy transition-colors rounded-none"
          />
          {errors.email && (
            <span id="customer-email-error" className="font-mono text-[10px] text-clay-red">{errors.email}</span>
          )}
        </div>

        {/* Preferred Consultation Channel matching Figma 8:47 */}
        <div className="space-y-2">
          <label id="preferred-contact-label" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-warm-black/80">
            PREFERRED CONTACT CHANNEL *
          </label>
          <div role="group" aria-labelledby="preferred-contact-label" className="flex flex-wrap items-center gap-2 sm:gap-3">
            {[
              { id: 'PHONE', label: 'TELEPHONE CALL' },
              { id: 'EMAIL', label: 'EMAIL ONLY' },
              { id: 'WHATSAPP', label: 'WHATSAPP' },
            ].map((channel) => {
              const isSelected = formData.preferredContactChannel === channel.id;
              return (
                <button
                  key={channel.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      preferredContactChannel: channel.id as InquiryFormData['preferredContactChannel'],
                    })
                  }
                  className={`h-10 px-4 font-mono text-[10px] font-bold tracking-wider uppercase border transition-colors flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-navy border-indigo-navy text-paper'
                      : 'bg-[#E3DDD5]/40 border-neutral-300 text-warm-black hover:border-neutral-400'
                  }`}
                >
                  <span>{isSelected ? '●' : '○'}</span>
                  <span>{channel.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Telephone Contact Number */}
        <div className="space-y-1.5">
          <label htmlFor="customer-phone" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-warm-black/80">
            TELEPHONE CONTACT NUMBER{isPhoneRequired ? ' *' : ''}
          </label>
          <input
            id="customer-phone"
            type="tel"
            required={isPhoneRequired}
            placeholder="Enter a phone number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'customer-phone-error' : undefined}
            className="w-full h-12 px-4 bg-paper border border-neutral-300 font-sans text-sm text-warm-black focus:outline-none focus:border-indigo-navy transition-colors rounded-none"
          />
          {errors.phone && (
            <span id="customer-phone-error" className="font-mono text-[10px] text-clay-red">{errors.phone}</span>
          )}
        </div>

        {/* Consultation & Tailoring Notes */}
        <div className="space-y-1.5">
          <label htmlFor="customer-notes" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-warm-black/80">
            NOTES (OPTIONAL)
          </label>
          <textarea
            id="customer-notes"
            rows={3}
            placeholder="Optional notes for this preview"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full p-4 bg-paper border border-neutral-300 font-sans text-sm text-warm-black focus:outline-none focus:border-indigo-navy transition-colors rounded-none resize-none"
          />
        </div>

        {/* Agreement Checkbox matching Figma 8:62 */}
        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              id="customer-preview-consent"
              type="checkbox"
              checked={formData.agreedToConsultation}
              onChange={(e) =>
                setFormData({ ...formData, agreedToConsultation: e.target.checked })
              }
              aria-invalid={Boolean(errors.agreedToConsultation)}
              aria-describedby={errors.agreedToConsultation ? 'customer-preview-consent-error' : undefined}
              className="mt-0.5 h-4 w-4 rounded-none border-neutral-400 text-indigo-navy focus:ring-0 accent-indigo-navy"
            />
            <span className="font-sans text-xs text-warm-black/80 leading-relaxed">
              I understand this preview does not send my details or inquiry to Mittka.
            </span>
          </label>
          {errors.agreedToConsultation && (
            <span id="customer-preview-consent-error" className="font-mono text-[10px] text-clay-red block mt-1">
              {errors.agreedToConsultation}
            </span>
          )}
        </div>
      </form>
    </Modal>
  );
};
