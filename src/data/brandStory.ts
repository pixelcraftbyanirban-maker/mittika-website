export interface BrandChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  pullQuote?: string;
  quote?: string;
  image: string;
  imageCaption: string;
}

export const BRAND_STORY_CHAPTERS: BrandChapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    title: 'Mittka',
    subtitle: 'MODERN DRESSES · TRADITIONAL THREAD',
    paragraphs: ['Mittka creates modern-day dresses using traditional thread.'],
    pullQuote: 'Modern dresses made with traditional thread.',
    quote: 'Modern dresses made with traditional thread.',
    image: '/assets/materials/traditional-yarn-dyeing.png',
    imageCaption: 'IMAGE ASSOCIATION AWAITING MITTKA CONFIRMATION',
  },
  {
    id: 'chapter-02',
    number: '02',
    title: 'Traditional Thread',
    subtitle: 'MATERIAL DETAILS AWAITING CONFIRMATION',
    paragraphs: [
      'Mittka creates modern-day dresses using traditional thread. Specific thread and textile details will be added when confirmed.',
    ],
    pullQuote: 'Traditional thread, used in modern-day dresses.',
    quote: 'Traditional thread, used in modern-day dresses.',
    image: '/assets/materials/jamdani-weaver-loom.png',
    imageCaption: 'IMAGE ASSOCIATION AWAITING MITTKA CONFIRMATION',
  },
  {
    id: 'chapter-03',
    number: '03',
    title: 'Modern Dresses',
    subtitle: 'COLLECTION DETAILS AWAITING CONFIRMATION',
    paragraphs: [
      'Mittka creates modern-day dresses using traditional thread. Individual dress descriptions and construction details are awaiting confirmation.',
    ],
    pullQuote: 'Modern-day dresses made using traditional thread.',
    quote: 'Modern-day dresses made using traditional thread.',
    image: '/assets/garments/navy-suit-detail.png',
    imageCaption: 'IMAGE ASSOCIATION AWAITING MITTKA CONFIRMATION',
  },
  {
    id: 'chapter-04',
    number: '04',
    title: 'Product Information',
    subtitle: 'DETAILS AWAITING CONFIRMATION',
    paragraphs: [
      'Product, material, pricing, and production details on this preview have not yet been confirmed by Mittka.',
    ],
    pullQuote: 'Product details are awaiting confirmation.',
    quote: 'Product details are awaiting confirmation.',
    image: '/assets/materials/embroidered-kantha.png',
    imageCaption: 'IMAGE ASSOCIATION AWAITING MITTKA CONFIRMATION',
  },
  {
    id: 'chapter-05',
    number: '05',
    title: 'Explore the Collection',
    subtitle: 'WORKING CATALOG',
    paragraphs: [
      'Browse the current working catalog. Product names, images, materials, prices, and availability have not yet been confirmed by Mittka.',
    ],
    pullQuote: 'Mittka creates modern-day dresses using traditional thread.',
    quote: 'Mittka creates modern-day dresses using traditional thread.',
    image: '/assets/models/earthy-editorial-portrait.png',
    imageCaption: 'IMAGE ASSOCIATION AWAITING MITTKA CONFIRMATION',
  },
];

export const BRAND_CHAPTERS = BRAND_STORY_CHAPTERS;
