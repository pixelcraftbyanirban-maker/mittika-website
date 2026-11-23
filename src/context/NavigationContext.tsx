import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DestinationId, GalleryViewMode, Garment, TextileSpecimen } from '../types';
import { TEXTILE_SPECIMENS } from '../data/textiles';

export type SpatialTransitionType = 'ENTRANCE_DOOR' | 'INTER_ENVIRONMENT';

export interface NavigationContextType {
  currentDestination: DestinationId;
  navigateTo: (dest: DestinationId) => void;
  isSpatialTransitioning: boolean;
  isAnyOverlayOpen: boolean;
  spatialTransitionType: SpatialTransitionType;
  triggerSpatialTransition: (
    dest: DestinationId,
    type?: SpatialTransitionType
  ) => void;
  completeSpatialTransition: () => void;
  activePlinthIndex: number;
  setPlinthIndex: (idx: number) => void;
  galleryViewMode: GalleryViewMode;
  setGalleryViewMode: (mode: GalleryViewMode) => void;

  // Garment PDP Drawer
  isProductDrawerOpen: boolean;
  activeGarment: Garment | null;
  openProductDrawer: (garment: Garment) => void;
  closeProductDrawer: () => void;

  // Textile Drawer & Specimen State
  isTextileDrawerOpen: boolean;
  activeTextile: TextileSpecimen | null;
  activeTextileIndex: number;
  selectTextileByIndex: (idx: number) => void;
  openTextileDrawer: (textile: TextileSpecimen) => void;
  closeTextileDrawer: () => void;

  // Bag Drawer
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;

  // Order Review Modal
  isOrderReviewOpen: boolean;
  openOrderReview: () => void;
  closeOrderReview: () => void;

  // Customer Details Modal
  isCustomerDetailsOpen: boolean;
  openCustomerDetails: () => void;
  closeCustomerDetails: () => void;

  // Inquiry Confirmation Modal
  isInquiryConfirmationOpen: boolean;
  openInquiryConfirmation: () => void;
  closeInquiryConfirmation: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentDestination, setCurrentDestination] = useState<DestinationId>('ENTRANCE');
  const [activePlinthIndex, setActivePlinthIndex] = useState<number>(0);
  const [galleryViewMode, setGalleryViewMode] = useState<GalleryViewMode>('VISTA');

  // Modals & Overlays state
  const [isProductDrawerOpen, setIsProductDrawerOpen] = useState(false);
  const [activeGarment, setActiveGarment] = useState<Garment | null>(null);

  const [activeTextileIndex, setActiveTextileIndex] = useState<number>(0);
  const [isTextileDrawerOpen, setIsTextileDrawerOpen] = useState(false);
  const [activeTextile, setActiveTextile] = useState<TextileSpecimen | null>(
    TEXTILE_SPECIMENS[0] || null
  );

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isOrderReviewOpen, setIsOrderReviewOpen] = useState(false);
  const [isCustomerDetailsOpen, setIsCustomerDetailsOpen] = useState(false);
  const [isInquiryConfirmationOpen, setIsInquiryConfirmationOpen] = useState(false);

  const [isSpatialTransitioning, setIsSpatialTransitioning] = useState(false);
  const [spatialTransitionType, setSpatialTransitionType] =
    useState<SpatialTransitionType>('ENTRANCE_DOOR');
  const [pendingDestination, setPendingDestination] = useState<DestinationId | null>(null);
  const isAnyOverlayOpen =
    isProductDrawerOpen ||
    isTextileDrawerOpen ||
    isBagOpen ||
    isOrderReviewOpen ||
    isCustomerDetailsOpen ||
    isInquiryConfirmationOpen;

  const closeAllOverlays = () => {
    setIsProductDrawerOpen(false);
    setIsTextileDrawerOpen(false);
    setIsBagOpen(false);
    setIsOrderReviewOpen(false);
    setIsCustomerDetailsOpen(false);
    setIsInquiryConfirmationOpen(false);
  };

  const navigateTo = (dest: DestinationId) => {
    closeAllOverlays();
    setIsSpatialTransitioning(false);
    setPendingDestination(null);
    setCurrentDestination(dest);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeSpatialTransition = () => {
    if (pendingDestination) {
      setCurrentDestination(pendingDestination);
    }
    setIsSpatialTransitioning(false);
    setPendingDestination(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerSpatialTransition = (
    dest: DestinationId,
    type: SpatialTransitionType = 'INTER_ENVIRONMENT'
  ) => {
    // Prevent re-triggering while already transitioning
    if (isSpatialTransitioning) return;

    // Respect user's reduced-motion preference
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      navigateTo(dest);
      return;
    }

    closeAllOverlays();
    setSpatialTransitionType(type);
    setPendingDestination(dest);
    setIsSpatialTransitioning(true);
  };

  const openProductDrawer = (garment: Garment) => {
    closeAllOverlays();
    setActiveGarment(garment);
    setIsProductDrawerOpen(true);
  };

  const closeProductDrawer = () => {
    setIsProductDrawerOpen(false);
  };

  const selectTextileByIndex = (idx: number) => {
    const validIdx = (idx + TEXTILE_SPECIMENS.length) % TEXTILE_SPECIMENS.length;
    setActiveTextileIndex(validIdx);
    setActiveTextile(TEXTILE_SPECIMENS[validIdx]);
  };

  const openTextileDrawer = (textile: TextileSpecimen) => {
    closeAllOverlays();
    setActiveTextile(textile);
    const idx = TEXTILE_SPECIMENS.findIndex((t) => t.id === textile.id);
    if (idx !== -1) {
      setActiveTextileIndex(idx);
    }
    setIsTextileDrawerOpen(true);
  };

  const closeTextileDrawer = () => {
    setIsTextileDrawerOpen(false);
  };

  const openBag = () => {
    closeAllOverlays();
    setIsBagOpen(true);
  };
  const closeBag = () => setIsBagOpen(false);

  const openOrderReview = () => {
    setIsBagOpen(false);
    setIsOrderReviewOpen(true);
  };
  const closeOrderReview = () => setIsOrderReviewOpen(false);

  const openCustomerDetails = () => {
    setIsOrderReviewOpen(false);
    setIsCustomerDetailsOpen(true);
  };
  const closeCustomerDetails = () => setIsCustomerDetailsOpen(false);

  const openInquiryConfirmation = () => {
    closeAllOverlays();
    setIsInquiryConfirmationOpen(true);
  };
  const closeInquiryConfirmation = () => setIsInquiryConfirmationOpen(false);

  return (
    <NavigationContext.Provider
      value={{
        currentDestination,
        navigateTo,
        isSpatialTransitioning,
        isAnyOverlayOpen,
        spatialTransitionType,
        triggerSpatialTransition,
        completeSpatialTransition,
        activePlinthIndex,
        setPlinthIndex: setActivePlinthIndex,
        galleryViewMode,
        setGalleryViewMode,
        isProductDrawerOpen,
        activeGarment,
        openProductDrawer,
        closeProductDrawer,
        isTextileDrawerOpen,
        activeTextile,
        activeTextileIndex,
        selectTextileByIndex,
        openTextileDrawer,
        closeTextileDrawer,
        isBagOpen,
        openBag,
        closeBag,
        isOrderReviewOpen,
        openOrderReview,
        closeOrderReview,
        isCustomerDetailsOpen,
        openCustomerDetails,
        closeCustomerDetails,
        isInquiryConfirmationOpen,
        openInquiryConfirmation,
        closeInquiryConfirmation,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = (): NavigationContextType => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
