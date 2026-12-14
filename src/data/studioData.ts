export type WorkCategory = 'All Work' | 'Digital Products' | 'Industrial Web' | 'Brand Systems';

export interface StudioMetric {
  value: string;
  label: string;
  context: string;
}

export interface Capability {
  id: string;
  number: string;
  title: string;
  summary: string;
  outcome: string;
  timeline: string;
  deliverables: string[];
  spanClass: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  category: Exclude<WorkCategory, 'All Work'>;
  year: string;
  duration: string;
  title: string;
  metricValue: string;
  metricLabel: string;
  imageSrc: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    organization: string;
  };
}

export interface ProcessStage {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_architecture_studio_1797235316984.jpg';

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '$48M+',
    label: 'Client Pipeline Influenced',
    context: 'Across 26 enterprise launches (2023–2026)',
  },
  {
    value: '+138%',
    label: 'Median Demo Conversion Lift',
    context: 'Measured 90 days post-rearchitecture',
  },
  {
    value: '0.4s',
    label: 'Target First Contentful Paint',
    context: 'Edge-rendered TypeScript & React builds',
  },
  {
    value: '12 wks',
    label: 'Average Concept-to-Production',
    context: 'From technical discovery to live rollout',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'product-architecture',
    number: '01',
    title: 'Product Architecture & UX',
    summary:
      'We untangle complex enterprise workflows into clear, high-trust web applications and customer portals.',
    outcome: 'Cuts onboarding friction and increases self-serve activation.',
    timeline: '4–6 Weeks',
    deliverables: [
      'Information architecture & user flow mapping',
      'Interactive production prototypes',
      'Accessibility & WCAG AA compliance audit',
    ],
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'design-systems',
    number: '02',
    title: 'Design Systems & Motion',
    summary:
      'Multi-brand component libraries engineered for engineering velocity and strict visual consistency.',
    outcome: 'Eliminates UI drift across product and marketing teams.',
    timeline: '3–5 Weeks',
    deliverables: [
      'Tokenized Figma & React component library',
      'Typography, spacing & contrast specification',
      'Hardware-accelerated micro-interaction patterns',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'web-engineering',
    number: '03',
    title: 'Full-Stack Web Engineering',
    summary:
      'Production TypeScript, React, and edge-API platforms built for sub-second response times and long-term maintainability.',
    outcome: 'Replaces brittle legacy sites with resilient, testable code.',
    timeline: '6–10 Weeks',
    deliverables: [
      'TypeScript & React frontend architecture',
      'Headless CMS & CRM pipeline integration',
      'Automated performance & regression suite',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'conversion-systems',
    number: '04',
    title: 'Conversion & Revenue Engines',
    summary:
      'High-intent flagship websites, interactive pricing calculators, and technical documentation hubs designed to convert buyers.',
    outcome: 'Turns product authority into qualified inbound pipeline.',
    timeline: '4–8 Weeks',
    deliverables: [
      'Positioning architecture & technical copywriting',
      'Interactive product configurators & ROI tools',
      'Attribution analytics & funnel telemetry',
    ],
    spanClass: 'lg:col-span-7',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meridian-treasury',
    client: 'Meridian Treasury',
    sector: 'Institutional Fintech',
    category: 'Digital Products',
    year: '2026',
    duration: '14 Weeks',
    title: 'Rebuilding an institutional liquidity platform for real-time portfolio clarity',
    metricValue: '+142%',
    metricLabel: 'Qualified Enterprise Demos in 6 Months',
    imageSrc: '/src/assets/images/case_fintech_platform_1797235318379.jpg',
    imageAlt: 'Meridian Treasury institutional financial analytics dashboard displayed on a laptop',
    challenge:
      'Meridian’s legacy reporting portal forced treasury analysts to export CSVs across four disconnected screens, causing a 52% trial drop-off during enterprise evaluations.',
    solution:
      'We unified cash-flow forecasting, FX exposure tables, and multi-entity approvals into a single keyboard-navigable workspace backed by a shared React design system.',
    deliverables: [
      'Unified treasury workspace & tabular data grid',
      '42-component TypeScript & Tailwind UI kit',
      'Interactive enterprise security & ROI portal',
    ],
    testimonial: {
      quote:
        'Before Kanso, prospective CFOs struggled to grasp our liquidity engine during live demos. Six months after launch, qualified enterprise demos rose 142% and onboarding time dropped by half.',
      author: 'Arjun Mehta',
      role: 'VP of Product',
      organization: 'Meridian Treasury',
    },
  },
  {
    id: 'volta-mobility',
    client: 'Volta Mobility',
    sector: 'Electric Fleet & Mobility',
    category: 'Industrial Web',
    year: '2025',
    duration: '11 Weeks',
    title: 'Digital cockpit interface and direct-fleet configurator for commercial EVs',
    metricValue: '$3.8M',
    metricLabel: 'Annualized Fleet Pipeline Generated',
    imageSrc: '/src/assets/images/case_mobility_cockpit_1797235317849.jpg',
    imageAlt: 'Volta Mobility electric vehicle cockpit instrument display and steering wheel',
    challenge:
      'Commercial fleet directors had no way to model battery range, payload trade-offs, and charging depot costs before booking an engineering consultation.',
    solution:
      'We designed both the in-cabin driver telemetry typography and a browser-based fleet range & total-cost-of-ownership configurator synced directly to Volta’s sales desk.',
    deliverables: [
      'Real-time fleet range & depot cost calculator',
      'In-vehicle HMI typography & contrast system',
      'Direct Salesforce quote routing pipeline',
    ],
    testimonial: {
      quote:
        'Kanso bridged our hardware engineering team and our commercial buyers. Fleet directors now configure entire depot rollouts online, adding $3.8M in qualified pipeline in two quarters.',
      author: 'Elena Lindqvist',
      role: 'Head of Commercial Systems',
      organization: 'Volta Mobility',
    },
  },
  {
    id: 'aura-acoustics',
    client: 'Aura Acoustics',
    sector: 'Precision Audio Hardware',
    category: 'Brand Systems',
    year: '2025',
    duration: '9 Weeks',
    title: 'Flagship hardware launch system and modular patch-bay store for studio engineers',
    metricValue: '-48%',
    metricLabel: 'Checkout Abandonment Post-Launch',
    imageSrc: '/src/assets/images/case_audio_hardware_1797235317188.jpg',
    imageAlt: 'Aura Acoustics brushed aluminum modular audio synthesizer on stone plinth',
    challenge:
      'Audio engineers buying modular synthesizers needed exact electrical specs, rack-unit clearances, and audible patch previews before committing to $2,400+ hardware.',
    solution:
      'We built an editorial product showcase pairing macro hardware photography, interactive signal-routing diagrams, and a streamlined global checkout flow.',
    deliverables: [
      'Editorial product architecture & visual identity',
      'Interactive rack-clearance & spec comparator',
      'High-conversion global hardware storefront',
    ],
    testimonial: {
      quote:
        'Our previous site hid technical specifications behind PDFs. Kanso put signal routing and rack compatibility front and center, cutting checkout abandonment by 48% in our first launch batch.',
      author: 'Kenji Takahashi',
      role: 'Founder & Lead Engineer',
      organization: 'Aura Acoustics',
    },
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Technical & Brand Audit',
    duration: 'Weeks 1–2',
    description:
      'We interview your engineering leads, inspect conversion bottlenecks, and map every buyer objection into a clear architectural brief.',
  },
  {
    number: '02',
    title: 'System & Interface Design',
    duration: 'Weeks 3–5',
    description:
      'Typography, color tokens, and interactive prototypes are reviewed directly in browser viewports—never static slide decks.',
  },
  {
    number: '03',
    title: 'Production Engineering',
    duration: 'Weeks 6–10',
    description:
      'Clean TypeScript, accessible semantic markup, and edge-cached delivery engineered with your internal team in shared repositories.',
  },
  {
    number: '04',
    title: 'Launch & Conversion Review',
    duration: 'Weeks 11–12',
    description:
      'Measured rollout, performance verification, and 30-day post-launch funnel review to validate real pipeline outcomes.',
  },
];
