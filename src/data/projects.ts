export interface ProjectPhoto {
  src: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait';
  alt: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  shortSummary: string;
  fullDescription: string;
  highlights: string[];
  coverPhoto: ProjectPhoto;
  gallery: ProjectPhoto[];
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: '01',
    slug: 'elegant-pinecrest-residence',
    title: 'Elegant Pinecrest Residence',
    location: 'Pinecrest, Miami, FL',
    category: 'Whole-Home Residential Design',
    shortSummary:
      'Comprehensive whole-home design featuring custom bedroom units, children’s study areas, wine storage, window treatments, and a personalised palette of reds, yellows, and greens.',
    fullDescription:
      'Comprehensive whole-home design, furniture and fabric selections, custom bedroom units, children’s study areas, wine storage, window treatments, wall finishes, flooring, vanities and a personalised colour scheme incorporating reds, yellows and greens.',
    highlights: [
      'Whole-home interior design & personalised colour scheme',
      'Furniture, fabric selections & custom window treatments',
      'Custom bedroom units, children’s study areas & wine storage',
      'Wall finishes, flooring & custom vanities',
    ],
    coverPhoto: {
      src: '/images/projects/Pinecrest/imgi_2_photo.webp',
      width: 1200,
      height: 800,
      orientation: 'landscape',
      alt: 'Elegant Pinecrest Residence covered outdoor loggia and poolside dining terrace with travertine flooring, columns, and yellow-accented seating',
    },
    gallery: [
      {
        src: '/images/projects/Pinecrest/imgi_2_photo.webp',
        width: 1200,
        height: 800,
        orientation: 'landscape',
        alt: 'Elegant Pinecrest Residence covered outdoor loggia and poolside dining terrace with travertine flooring and ceiling fans',
      },
      {
        src: '/images/projects/Pinecrest/imgi_1_home-design.webp',
        width: 1280,
        height: 853,
        orientation: 'landscape',
        alt: 'Elegant Pinecrest Residence primary bedroom with four-poster timber bed and warm wall finishes',
      },
      {
        src: '/images/projects/Pinecrest/imgi_80_3021db2904c7c1e6_1554-w1200-h627-b0-p0--.webp',
        width: 1200,
        height: 627,
        orientation: 'landscape',
        alt: 'Elegant Pinecrest Residence formal living room with golden-yellow sofas, red and green accent pillows, striped ottomans, and olive silk drapery',
      },
    ],
  },
  {
    id: '02',
    slug: 'blue-diamond',
    title: 'Blue Diamond',
    location: 'Miami Beach, FL',
    category: 'New-Construction Coastal Residence',
    shortSummary:
      'New-construction interior design with concept development, space planning, custom circular breakfast counter, lighting, artwork, and relaxed vacation-inspired interiors.',
    fullDescription:
      'New-construction interior design, concept development, space planning, furniture layouts, materials and finishes, purchasing, construction and installation supervision, lighting, artwork, accessories and window treatments. Includes a custom circular breakfast counter and relaxed, vacation-inspired interiors.',
    highlights: [
      'New-construction concept development & space planning',
      'Custom circular breakfast counter & relaxed coastal interiors',
      'Furniture layouts, materials, finishes & purchasing',
      'Construction supervision, lighting, artwork & window treatments',
    ],
    coverPhoto: {
      src: '/images/projects/blue-diamond/imgi_1_home-design.webp',
      width: 619,
      height: 1100,
      orientation: 'portrait',
      alt: 'Blue Diamond Miami Beach residence interior view with coastal finishes and custom furnishings',
    },
    gallery: [
      {
        src: '/images/projects/blue-diamond/imgi_3_home-design.webp',
        width: 1280,
        height: 719,
        orientation: 'landscape',
        alt: 'Blue Diamond Miami Beach ocean-facing living room with sheer window treatments, woven armchair, and indoor palms',
      },
      {
        src: '/images/projects/blue-diamond/imgi_1_home-design.webp',
        width: 619,
        height: 1100,
        orientation: 'portrait',
        alt: 'Blue Diamond Miami Beach vertical interior detail',
      },
      {
        src: '/images/projects/blue-diamond/imgi_1_home-design (1).webp',
        width: 719,
        height: 1280,
        orientation: 'portrait',
        alt: 'Blue Diamond Miami Beach vertical architectural and interior view',
      },
    ],
  },
  {
    id: '03',
    slug: '1865-brickell-place',
    title: '1865 Brickell Place',
    location: 'Brickell, Miami, FL',
    category: 'Kitchen Redesign',
    shortSummary:
      'Kitchen redesign opening a wall to enhance the bay view, paired with illuminated glass shelving, Kashmir White granite, mosaic backsplash, and rich wood and dark stone finishes.',
    fullDescription:
      'Kitchen redesign involving an opened wall to improve the bay view, additional storage, illuminated glass shelving, colourful cabinetry, Kashmir White granite, mosaic backsplash and rich wood and dark stone finishes.',
    highlights: [
      'Opened wall to improve the bay view',
      'Illuminated glass shelving & additional storage',
      'Colourful cabinetry, Kashmir White granite & mosaic backsplash',
      'Rich wood and dark stone finishes',
    ],
    coverPhoto: {
      src: '/images/projects/1865-brickell/imgi_1_home-design (2).webp',
      width: 700,
      height: 1050,
      orientation: 'portrait',
      alt: '1865 Brickell Place kitchen redesign featuring rich wood cabinetry, frosted glass upper doors, dark stone countertop, and stainless appliances',
    },
    gallery: [
      {
        src: '/images/projects/1865-brickell/imgi_1_home-design (2).webp',
        width: 700,
        height: 1050,
        orientation: 'portrait',
        alt: '1865 Brickell Place kitchen peninsula with rich wood cabinetry and dark stone surfaces',
      },
      {
        src: '/images/projects/1865-brickell/imgi_1_home-design.webp',
        width: 670,
        height: 990,
        orientation: 'portrait',
        alt: '1865 Brickell Place vertical kitchen view showing cabinetry and lighting',
      },
      {
        src: '/images/projects/1865-brickell/imgi_1_home-design (1).webp',
        width: 873,
        height: 580,
        orientation: 'landscape',
        alt: '1865 Brickell Place kitchen landscape view highlighting opened layout and finishes',
      },
      {
        src: '/images/projects/1865-brickell/imgi_52_50e1f49600f999e2_8457-w1200-h627-b0-p0--.webp',
        width: 1200,
        height: 627,
        orientation: 'landscape',
        alt: '1865 Brickell Place wide kitchen overview',
      },
    ],
  },
  {
    id: '04',
    slug: 'raleigh-north-carolina-residence',
    title: 'Raleigh North Carolina Residence',
    location: 'Raleigh, NC',
    category: 'Living & Dining Room Refresh',
    shortSummary:
      'Living and dining room refresh featuring a Schumacher sofa reupholstered in linen, neutral-toned dining chairs, and Century nailhead detailing.',
    fullDescription:
      'Living and dining room refresh, including a Schumacher sofa reupholstered in linen, dining chairs reupholstered in a neutral palette and Century nailhead detailing.',
    highlights: [
      'Living and dining room refresh',
      'Schumacher sofa reupholstered in linen',
      'Dining chairs reupholstered in a neutral palette',
      'Century nailhead detailing',
    ],
    coverPhoto: {
      src: '/images/projects/Raleigh/imgi_1_home-design (1).webp',
      width: 1120,
      height: 747,
      orientation: 'landscape',
      alt: 'Raleigh North Carolina Residence refreshed living and dining space in a neutral palette',
    },
    gallery: [
      {
        src: '/images/projects/Raleigh/imgi_1_home-design (1).webp',
        width: 1120,
        height: 747,
        orientation: 'landscape',
        alt: 'Raleigh North Carolina Residence landscape living and dining room view',
      },
      {
        src: '/images/projects/Raleigh/imgi_1_home-design.webp',
        width: 854,
        height: 1280,
        orientation: 'portrait',
        alt: 'Raleigh North Carolina Residence Schumacher sofa reupholstered in linen with patterned throw pillows and framed artwork',
      },
      {
        src: '/images/projects/Raleigh/imgi_1_home-design (2).webp',
        width: 854,
        height: 1280,
        orientation: 'portrait',
        alt: 'Raleigh North Carolina Residence vertical interior detail with neutral upholstery',
      },
      {
        src: '/images/projects/Raleigh/imgi_81_93e167de04109a2b_0089-w1200-h627-b0-p0--.webp',
        width: 1200,
        height: 627,
        orientation: 'landscape',
        alt: 'Raleigh North Carolina Residence wide interior perspective',
      },
    ],
  },
];
