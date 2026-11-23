import { TextileSpecimen } from '../types';

export const TEXTILE_SPECIMENS: TextileSpecimen[] = [
  {
    id: 'specimen-01',
    number: '01',
    specimenNumber: 'SPECIMEN 01',
    accessionNumber: 'ACC-TX-001',
    title: 'Bengal Handspun 20s Desi Cotton Twill',
    count: '20s Handspun Khadi',
    cluster: 'Phulia Cluster, Nadia District, West Bengal',
    originCluster: 'Phulia Cluster, Nadia',
    fiber: '100% Desi Organic Khadi Cotton',
    warpWeft: 'Warp: 20s Handspun Khadi · Weft: 16s Reeled Cotton',
    weaveType: 'Dense 2/2 Pit-Loom Twill',
    weightGsm: '380 GSM Heavyweight',
    dyeProcess: '14-Dip Cold Fermented Natural Indigo Vats',
    artisanLead: 'Debnath Master Weaver Collective',
    description: 'Woven on heirloom pit-looms using dense 2/2 twill geometry. The organic slub of the hand-spun yarn creates micro-grooves that absorb the fermented indigo unevenly, yielding a living cloth that patinas with exposure to sunlight and air.',
    macroImage: '/assets/materials/indigo-rust-textile-macro.png',
    images: {
      macro: '/assets/materials/indigo-rust-textile-macro.png'
    },
    tailoredGarmentIds: ['exhibit-01', 'exhibit-05'],
    linkedGarmentIds: ['exhibit-01', 'exhibit-05'],
    technicalDetails: {
      warp: '20s Handspun Khadi (140 EPI)',
      weft: '16s Reeled Cotton (120 PPI)',
      dyeMethod: '14-Dip Cold Fermented Natural Indigo',
      weightGsm: 380
    }
  },
  {
    id: 'specimen-02',
    number: '02',
    specimenNumber: 'SPECIMEN 02',
    accessionNumber: 'ACC-TX-002',
    title: 'Fine Muslin Jamdani Supplementary Weft',
    count: '100s Fine Gossamer',
    cluster: 'Dhaniakhali & Shantipur, West Bengal',
    originCluster: 'Dhaniakhali & Shantipur',
    fiber: '100s Fine Combed Desi Cotton',
    warpWeft: 'Warp: 100s Gossamer Cotton · Weft: Hand-reeled Bamboo Needle Inlay',
    weaveType: 'Discontinuous Supplementary Weft Jamdani',
    weightGsm: '85 GSM Ultralight',
    dyeProcess: 'Unbleached Raw Ecru with Pure Indigo Inlay',
    artisanLead: 'Basak Jamdani Guild',
    description: 'An ancient discontinuous supplementary-weft technique where individual motifs are inlaid by hand using fine bamboo needles while the ground weave is cast. Each square meter demands up to fourteen days of unhurried manual labor.',
    macroImage: '/assets/materials/jamdani-weave-macro.png',
    images: {
      macro: '/assets/materials/jamdani-weave-macro.png'
    },
    tailoredGarmentIds: ['exhibit-04'],
    linkedGarmentIds: ['exhibit-04'],
    technicalDetails: {
      warp: '100s Gossamer Desi Cotton',
      weft: 'Fine Reeled Cotton with Bamboo Inlay',
      dyeMethod: 'Raw Ecru Ground with Cold Botanical Indigo Inlay',
      weightGsm: 85
    }
  },
  {
    id: 'specimen-03',
    number: '03',
    specimenNumber: 'SPECIMEN 03',
    accessionNumber: 'ACC-TX-003',
    title: 'Wild Reeled Murshidabad Matka Silk',
    count: 'Wild Matka Cocoons',
    cluster: 'Murshidabad Sericulture Valley, West Bengal',
    originCluster: 'Murshidabad Valley',
    fiber: '100% Wild Reeled Mulberry Silk Cocoons',
    warpWeft: 'Warp: Hand-twisted Mulberry · Weft: Spun Pierced Silk Slub',
    weaveType: 'Charkha-Spun Textured Plain Weave',
    weightGsm: '260 GSM Mid-weight',
    dyeProcess: 'Indian Madder Root (Manjistha) & Fermented Mud Clay',
    artisanLead: 'Sen Atelier Weaver Guild',
    description: 'Extracted from Mulberry cocoons after the natural metamorphosis of the silkworm. Spun by hand on charkhas, preserving the uneven protein ridges that impart a linen-like matte hand with a quiet, mineral luster.',
    macroImage: '/assets/materials/red-draped-fabric.png',
    images: {
      macro: '/assets/materials/red-draped-fabric.png'
    },
    tailoredGarmentIds: ['exhibit-02'],
    linkedGarmentIds: ['exhibit-02'],
    technicalDetails: {
      warp: 'Hand-Twisted Wild Mulberry Filament',
      weft: 'Pierced Cocoon Silk Slub',
      dyeMethod: 'Rubia cordifolia (Manjistha) Root Infusion',
      weightGsm: 260
    }
  },
  {
    id: 'specimen-04',
    number: '04',
    specimenNumber: 'SPECIMEN 04',
    accessionNumber: 'ACC-TX-004',
    title: 'Ancestral Running-Stitch Kantha Quilt',
    count: 'Multi-Ply Handloom',
    cluster: 'Bolpur, Birbhum District, West Bengal',
    originCluster: 'Bolpur, Birbhum',
    fiber: 'Layered Handloom Cotton Cloth',
    warpWeft: 'Multi-ply Reclaimed Desi Cotton with Indigo Embroidery Thread',
    weaveType: 'Layered Quilted Running-Stitch Kantha',
    weightGsm: '340 GSM Structured',
    dyeProcess: 'Sun-bleached natural river wash with botanical indigo thread',
    artisanLead: 'Tagore Ashram Heritage Collective',
    description: 'Generations of repurposed vintage handloom cloth layered together and unified through thousands of rhythmic running stitches. The quilted density creates architectural body while remaining soft and breathable.',
    macroImage: '/assets/materials/embroidered-kantha.png',
    images: {
      macro: '/assets/materials/embroidered-kantha.png'
    },
    tailoredGarmentIds: ['exhibit-03'],
    linkedGarmentIds: ['exhibit-03'],
    technicalDetails: {
      warp: 'Quad-Layer Reclaimed Vintage Handloom',
      weft: 'Reinforced Hand-Stitched Indigo Filament',
      dyeMethod: 'River Wash & Cold Indigo Botanical Thread',
      weightGsm: 340
    }
  }
];
