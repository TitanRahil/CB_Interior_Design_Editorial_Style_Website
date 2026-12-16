export const STUDIO_CONTACT = {
  studioName: 'CB Interior Design',
  principal: 'Celina Basagoitia',
  location: 'Miami, Florida',
  email: 'cbinteriordesignfl@gmail.com',
  // Set VITE_CONSULTATION_ENDPOINT in environment when a real form provider is configured.
  formEndpoint: import.meta.env.VITE_CONSULTATION_ENDPOINT as string | undefined,
} as const;

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Full-Service Residential Interior Design',
    description:
      'Comprehensive interior design tailored to how each client lives—guiding new builds, renovations, and full-home transformations from early concept through final placement.',
    deliverables: [
      'Spatial layout & interior architecture review',
      'Custom millwork & finish direction',
      'Cohesive material, colour, and lighting palettes',
    ],
  },
  {
    number: '02',
    title: 'Furnishing, Materials & Curation',
    description:
      'Thoughtful selection of furniture, textiles, stone, wood, and lighting that balance warmth, proportion, and daily livability without unnecessary excess.',
    deliverables: [
      'Furniture, upholstery & rug specification',
      'Drapery, wallcoverings & surface finishes',
      'Art & decorative object placement',
    ],
  },
  {
    number: '03',
    title: 'Budget Alignment & Project Coordination',
    description:
      'Structured planning and clear communication at every stage—keeping procurement, vendor schedules, and budget parameters transparent from initial scope to installation.',
    deliverables: [
      'Transparent budgeting & phased scheduling',
      'Contractor, architect & trade coordination',
      'White-glove delivery & final installation oversight',
    ],
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  detail: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery & Vision',
    detail:
      'We begin by listening—understanding your lifestyle, architectural context, functional priorities, timeline, and investment parameters.',
  },
  {
    step: '02',
    title: 'Concept & Materiality',
    detail:
      'Spatial layouts, natural material palettes, lighting direction, and key furnishings are developed into a unified, tangible design direction.',
  },
  {
    step: '03',
    title: 'Planning & Budget Alignment',
    detail:
      'Every finish, fixture, and custom piece is specified and reviewed against your budget before procurement begins, eliminating guesswork.',
  },
  {
    step: '04',
    title: 'Coordination & Installation',
    detail:
      'We coordinate closely with trades, vendors, and delivery teams through to final styling so the finished home feels effortless and complete.',
  },
];

export const PROJECT_TYPES = [
  'Full-Home Interior Design',
  'Residence Renovation',
  'Furnishing & Material Curation',
  'Design Consultation',
] as const;
