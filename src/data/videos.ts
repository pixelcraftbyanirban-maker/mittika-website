export interface VideoMetadata {
  id: string;
  title: string;
  canonicalPath: string;
  originalPath: string;
  poster: string;
  screen: 'ENV-01' | 'ENV-02' | 'ENV-03' | 'OVL-02' | 'OVL-03' | 'TRANSITION';
  intendedRole: string;
  specimenId?: string;
  aspectRatio?: string;
}

export const VIDEO_CATALOG: Record<string, VideoMetadata> = {
  // ENV-01: Entrance Threshold
  entranceDoor: {
    id: 'entrance-door',
    title: 'Dark Indigo Door Opens Inward (Atmospheric Entrance)',
    canonicalPath: '/assets/videos/entrance-indigo-door.mp4',
    originalPath: '/assets/videos/Dark_indigo_door_opens_inward_7057cf42_1080p.mp4',
    poster: '/assets/architecture/entrance-sanctuary.png',
    screen: 'ENV-01',
    intendedRole: 'Atmospheric ambient layer for Entrance Threshold',
  },

  // Spatial Transition
  spatialTraversal: {
    id: 'spatial-traversal',
    title: 'Camera Moving Through Minimalist Space (Spatial Interlude)',
    canonicalPath: '/assets/videos/spatial-minimalist-traversal.mp4',
    originalPath: '/assets/videos/Camera_moving_through_minimalist…_fcc6a09d_1080p.mp4',
    poster: '/assets/architecture/sunlit-gallery.png',
    screen: 'TRANSITION',
    intendedRole: 'Atmospheric spatial traversal between environments',
  },

  // ENV-02: Central Fashion Gallery (Corridor Traversal)
  galleryCorridor: {
    id: 'gallery-corridor',
    title: 'Camera Moving Through Fashion Gallery (Vista Mode)',
    canonicalPath: '/assets/videos/gallery-corridor-traversal.mp4',
    originalPath: '/assets/videos/Camera_moving_through_fashion_ga…_3d7f297f_1080p.mp4',
    poster: '/assets/architecture/colonnade-gallery.png',
    screen: 'ENV-02',
    intendedRole: 'Active Vista mode traversal in Central Fashion Gallery',
  },

  // ENV-02: Central Fashion Gallery (Exploration Vista)
  galleryVista: {
    id: 'gallery-vista',
    title: 'Camera Exploring Fashion Gallery (Ambient Colonnade)',
    canonicalPath: '/assets/videos/gallery-exploration-vista.mp4',
    originalPath: '/assets/videos/Camera_exploring_fashion_gallery_c024609b_1080p.mp4',
    poster: '/assets/architecture/wide-gallery.png',
    screen: 'ENV-02',
    intendedRole: 'Primary ambient environment backdrop for Central Fashion Gallery',
  },

  // OVL-02: Product Detail Drawer
  garmentApproach: {
    id: 'garment-approach',
    title: 'Camera Approaching Fashion Garment (Motion Perspective)',
    canonicalPath: '/assets/videos/garment-approach-perspective.mp4',
    originalPath: '/assets/videos/Camera_approaching_fashion_garme…_84e444f4_1080p.mp4',
    poster: '/assets/garments/navy-suit-detail.png',
    screen: 'OVL-02',
    intendedRole: 'Dedicated motion perspective view in Product Detail Drawer',
  },

  // ENV-03: Textile Pavilion
  textilePavilion: {
    id: 'textile-pavilion',
    title: 'Textile Pavilion in Fashion Gallery (Spatial Oculus)',
    canonicalPath: '/assets/videos/textile-pavilion-ambience.mp4',
    originalPath: '/assets/videos/Textile_pavilion_in_fashion_gallery_5d9f0576_1080p.mp4',
    poster: '/assets/architecture/rotunda-pavilion.png',
    screen: 'ENV-03',
    intendedRole: 'Ambient spatial backdrop inside Textile Pavilion oculus',
  },

  // OVL-03: Textile Detail Sheet - Specimen 01 (Bengal Handspun Cotton)
  macroWeaveCotton: {
    id: 'macro-weave-cotton',
    title: 'Macro View of Textile Weave 01 (Bengal Handspun Cotton)',
    canonicalPath: '/assets/videos/macro-weave-bengal-cotton.mp4',
    originalPath: '/assets/videos/Macro_view_of_textile_weave_032d49c8_1080p.mp4',
    poster: '/assets/materials/indigo-rust-textile-macro.png',
    screen: 'OVL-03',
    specimenId: 'specimen-01',
    intendedRole: 'Dynamic weave motion examination for Specimen 01',
  },

  // OVL-03: Textile Detail Sheet - Specimen 02 (Muslin Jamdani / Matka)
  macroWeaveJamdani: {
    id: 'macro-weave-jamdani',
    title: 'Macro View of Textile Weave 02 (Muslin Jamdani Weave)',
    canonicalPath: '/assets/videos/macro-weave-matka-silk.mp4',
    originalPath: '/assets/videos/Macro_view_of_textile_weave_1ae3a758_1080p.mp4',
    poster: '/assets/materials/jamdani-weave-macro.png',
    screen: 'OVL-03',
    specimenId: 'specimen-02',
    intendedRole: 'Dynamic weave motion examination for Specimen 02',
  },

  // OVL-03: Textile Detail Sheet - Specimen 03 (Wild Matka Silk / Khadi)
  macroWeaveKhadi: {
    id: 'macro-weave-khadi',
    title: 'Macro View of Textile Weave 03 (Murshidabad Matka Silk)',
    canonicalPath: '/assets/videos/macro-weave-khadi-textile.mp4',
    originalPath: '/assets/videos/Macro_view_of_textile_weave_759e8b68_1080p.mp4',
    poster: '/assets/materials/red-draped-fabric.png',
    screen: 'OVL-03',
    specimenId: 'specimen-03',
    intendedRole: 'Dynamic weave motion examination for Specimen 03',
  },
};
