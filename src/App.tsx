import React from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { BagProvider } from './context/BagContext';
import { AudioProvider } from './context/AudioContext';

// Navigation Components
import { PersistentHUD } from './components/03-navigation/PersistentHUD';
import { MobileTopBar } from './components/03-navigation/MobileTopBar';
import { MobileBottomDock } from './components/03-navigation/MobileBottomDock';

// Overlays & Drawers
import { ShoppingBagDrawer } from './components/06-inquiry/ShoppingBagDrawer';
import { OrderReviewModal } from './components/06-inquiry/OrderReviewModal';
import { CustomerDetailsModal } from './components/06-inquiry/CustomerDetailsModal';
import { InquiryConfirmationModal } from './components/06-inquiry/InquiryConfirmationModal';
import { ProductDetailDrawer } from './views/ProductDetailDrawer';
import { TextileDetailSheet } from './views/TextileDetailSheet';
import { SpatialTransitionOverlay } from './components/04-content/SpatialTransitionOverlay';

// Main Primary Views
import { EntranceThresholdView } from './views/EntranceThresholdView';
import { CentralFashionGalleryView } from './views/CentralFashionGalleryView';
import { TextilePavilionView } from './views/TextilePavilionView';
import { BrandStoryView } from './views/BrandStoryView';
import { LookbookView } from './views/LookbookView';

const ExperienceRouter: React.FC = () => {
  const { currentDestination } = useNavigation();

  return (
    <div className="min-h-screen flex flex-col bg-[#CAB29A] text-[#2C241E] selection:bg-[#993333] selection:text-[#FAFAFA] pb-16 md:pb-0">
      {/* Desktop HUD */}
      <PersistentHUD />

      {/* Mobile Top Bar */}
      <MobileTopBar />

      {/* Active Experience View */}
      <main className="flex-1 w-full" id="main-content" tabIndex={-1}>
        {currentDestination === 'ENTRANCE' && <EntranceThresholdView />}
        {currentDestination === 'GALLERY' && <CentralFashionGalleryView />}
        {currentDestination === 'TEXTILE_PAVILION' && <TextilePavilionView />}
        {currentDestination === 'BRAND_STORY' && <BrandStoryView />}
        {currentDestination === 'LOOKBOOK' && <LookbookView />}
      </main>

      {/* Mobile Persistent Bottom Dock */}
      <MobileBottomDock />

      {/* Global Interactive Overlays & Modals */}
      <SpatialTransitionOverlay />
      <ProductDetailDrawer />
      <TextileDetailSheet />
      <ShoppingBagDrawer />
      <OrderReviewModal />
      <CustomerDetailsModal />
      <InquiryConfirmationModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AudioProvider>
      <NavigationProvider>
        <BagProvider>
          <ExperienceRouter />
        </BagProvider>
      </NavigationProvider>
    </AudioProvider>
  );
};

export default App;
