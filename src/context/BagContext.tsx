import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BagItem, Garment, InquiryFormData, InquirySubmissionResult } from '../types';
import { GARMENT_CATALOG } from '../data/catalog';

export interface BagContextType {
  items: BagItem[];
  itemCount: number;
  addItem: (garment: Garment, size: string) => void;
  removeItem: (garmentId: string, size: string) => void;
  updateQuantity: (garmentId: string, size: string, quantity: number) => void;
  clearBag: () => void;
  totalValuation: string;
  isSubmitting: boolean;
  submitInquiry: (formData: InquiryFormData) => Promise<{ success: boolean; error?: string }>;
  lastSubmissionResult: InquirySubmissionResult | null;
}

const BagContext = createContext<BagContextType | undefined>(undefined);

const STORAGE_KEY = 'mittika_folio_v1';

const restoreBagItems = (value: unknown): BagItem[] => {
  if (!Array.isArray(value)) return [];

  const restoredItems = new Map<string, BagItem>();

  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) continue;

    const item = candidate as Record<string, unknown>;
    const persistedGarment = item.garment;
    if (!persistedGarment || typeof persistedGarment !== 'object' || Array.isArray(persistedGarment)) {
      continue;
    }

    const garmentId = (persistedGarment as Record<string, unknown>).id;
    const selectedSize = item.selectedSize;
    const quantity = item.quantity;
    if (
      typeof garmentId !== 'string' ||
      typeof selectedSize !== 'string' ||
      selectedSize.trim().length === 0 ||
      typeof quantity !== 'number' ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0
    ) {
      continue;
    }

    const garment = GARMENT_CATALOG.find((entry) => entry.id === garmentId);
    const id = `${garmentId}-${selectedSize}`;
    if (!garment || item.id !== id) continue;

    const existingItem = restoredItems.get(id);
    if (existingItem) {
      const combinedQuantity = existingItem.quantity + quantity;
      if (Number.isSafeInteger(combinedQuantity)) {
        existingItem.quantity = combinedQuantity;
      }
    } else {
      restoredItems.set(id, { id, garment, selectedSize, quantity });
    }
  }

  return Array.from(restoredItems.values());
};

export const BagProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        return restoreBagItems(parsed);
      }
    } catch {
      // Fallback
    }
    return [];
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmissionResult, setLastSubmissionResult] = useState<InquirySubmissionResult | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore
    }
  }, [items]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const calculateTotalValuation = (): string => {
    if (items.length === 0) return '₹0';
    let total = 0;
    for (const item of items) {
      if (item.garment.price === null) {
        return 'Price awaiting confirmation';
      }
      total += item.garment.price * item.quantity;
    }
    return `₹${total.toLocaleString('en-IN')}`;
  };

  const addItem = (garment: Garment, size: string) => {
    const itemId = `${garment.id}-${size}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: itemId, garment, selectedSize: size, quantity: 1 }];
    });
  };

  const removeItem = (garmentId: string, size: string) => {
    const itemId = `${garmentId}-${size}`;
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const updateQuantity = (garmentId: string, size: string, quantity: number) => {
    const itemId = `${garmentId}-${size}`;
    if (quantity <= 0) {
      removeItem(garmentId, size);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  };

  const clearBag = () => {
    setItems([]);
  };

  const submitInquiry = async (
    formData: InquiryFormData
  ): Promise<{ success: boolean; error?: string }> => {
    if (items.length === 0) {
      return { success: false, error: 'Inquiry folio is empty.' };
    }

    setIsSubmitting(true);

    try {
      // Keep the existing local preview submission delay.
      await new Promise((resolve) => setTimeout(resolve, 800));

      const randomDigits = Math.floor(10000 + Math.random() * 90000);
      const referenceToken = `MITTKA-2026-${randomDigits}`;

      const submission: InquirySubmissionResult = {
        referenceToken,
        timestamp: new Date().toISOString(),
        patronName: formData.fullName,
        contactChannel: formData.preferredContactChannel,
        contactValue:
          formData.preferredContactChannel === 'EMAIL'
            ? formData.email
            : formData.phone || formData.email,
        itemsSnapshot: [...items],
        totalValuation: calculateTotalValuation(),
        success: true,
      };

      setLastSubmissionResult(submission);
      clearBag();
      setIsSubmitting(false);
      return { success: true };
    } catch {
      setIsSubmitting(false);
      return {
        success: false,
        error: 'Unable to generate your local inquiry preview. Please try again.',
      };
    }
  };

  return (
    <BagContext.Provider
      value={{
        items,
        itemCount,
        addItem,
        removeItem,
        updateQuantity,
        clearBag,
        totalValuation: calculateTotalValuation(),
        isSubmitting,
        submitInquiry,
        lastSubmissionResult,
      }}
    >
      {children}
    </BagContext.Provider>
  );
};

export const useBag = (): BagContextType => {
  const context = useContext(BagContext);
  if (!context) {
    throw new Error('useBag must be used within a BagProvider');
  }
  return context;
};
