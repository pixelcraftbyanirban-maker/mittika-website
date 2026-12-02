export type NavigationDestination = 
  | 'ENTRANCE' 
  | 'GALLERY' 
  | 'TEXTILE_PAVILION' 
  | 'BRAND_STORY' 
  | 'LOOKBOOK';

export type DestinationId = NavigationDestination;

export type GalleryViewMode = 'VISTA' | 'BROADSHEET' | 'INDEX';

export interface GarmentSpecs {
  origin: string;
  fiber: string;
  dyeProcess: string;
  artisanLead: string;
  construction: string;
}

export interface GarmentCraftDetails {
  weave: string;
  dye: string;
  region: string;
  leadTimeWeeks: number;
  textileSpecimenId?: string;
}

export type PricingState = 'CONFIRMED' | 'ON_INQUIRY' | 'ATELIER_QUEUE' | 'AWAITING_CONFIRMATION';

export type ContentVerificationStatus = 'DRAFT' | 'AWAITING_CONFIRMATION' | 'VERIFIED';

export interface GarmentPricing {
  valuation: number | null;
  display: string;
  state: PricingState;
}

export interface GarmentImages {
  primary: string;
  detail?: string;
  back?: string;
  model?: string;
}

export interface Garment {
  id: string;
  exhibitNumber: string;
  heritageNo: string;
  title: string;
  category: 'COATS' | 'TUNICS' | 'TROUSERS' | string;
  cloth: string;
  weightGsm: string;
  dye: string;
  price: number | null; // quad-state resilience
  formattedPrice: string;
  status: string;
  verificationStatus?: ContentVerificationStatus;
  availableSizes: string[];
  customQueueSizes: string[];
  narrative: string;
  specs: GarmentSpecs;
  image: string;
  detailImage?: string;
  modelImage?: string;
  backImage?: string;

  // Extended properties for curatorial display
  specimenNumber: string;
  accessionNumber: string;
  silhouette: string;
  textile: string;
  description: string;
  editorialNarrative: string;
  drapeStructure: string;
  images: GarmentImages;
  craftDetails: GarmentCraftDetails;
  pricing: GarmentPricing;
}

export interface TextileTechnicalDetails {
  warp: string;
  weft: string;
  dyeMethod: string;
  weightGsm: number | string;
}

export interface TextileSpecimen {
  id: string;
  number: string;
  title: string;
  cluster: string;
  fiber: string;
  warpWeft: string;
  weightGsm: string;
  dyeProcess: string;
  artisanLead: string;
  description: string;
  macroImage: string;
  tailoredGarmentIds: string[];

  // Extended properties for curatorial display
  specimenNumber: string;
  accessionNumber: string;
  count: string;
  originCluster: string;
  weaveType: string;
  linkedGarmentIds: string[];
  images: {
    macro: string;
    inSitu?: string;
  };
  technicalDetails: TextileTechnicalDetails;
}

export interface BagItem {
  id: string; // unique item id (garmentId + size)
  garment: Garment;
  selectedSize: string;
  quantity: number;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  preferredContactChannel: 'PHONE' | 'EMAIL' | 'WHATSAPP';
  notes: string;
  agreedToConsultation: boolean;
}

export interface InquirySubmissionResult {
  referenceToken: string;
  timestamp: string;
  patronName: string;
  contactChannel: 'PHONE' | 'EMAIL' | 'WHATSAPP';
  contactValue: string;
  itemsSnapshot: BagItem[];
  totalValuation: string;
  success: boolean;
  error?: string;
}
