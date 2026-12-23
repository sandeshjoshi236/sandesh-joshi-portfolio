export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'services'
  | 'process'
  | 'contact';

export type DedicatedView = 'home' | 'projects' | 'services' | 'process';

export type BuildCategory =
  | 'all'
  | 'commerce-gaming'
  | 'local-business'
  | 'design-canvas';

export type InteractiveDemoKey =
  | 'collector'
  | 'gym'
  | 'saloon'
  | 'gaming'
  | 'canvas';

export interface PortfolioBuild {
  id: string;
  title: string;
  shortLabel: string;
  previewDomain: string;
  liveUrl: string;
  sourceCodeUrl?: string;
  industry: string;
  category: Exclude<BuildCategory, 'all'>;
  year: string;
  stack: string[];
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  imageUrl: string;
  demoKey: InteractiveDemoKey;
}

export interface SkillGroup {
  category: 'Frontend & 3D' | 'Interface & Motion' | 'Backend & Delivery';
  summary: string;
  tools: { name: string; detail: string }[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const PROFILE_PHOTO = '/assets/aistudio/myphoto_9eeb1c60.jpeg';
export const AI_BOT_AVATAR = '/src/assets/images/ai_chatbot_avatar_1798038818769.jpg';

export const CONTACT_INFO = {
  email: 'sandeshjoshi236@gmail.com',
  whatsappDisplay: '+977 9812794446',
  whatsappUrl:
    'https://wa.me/9779812794446?text=Hi%20Sandesh%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.',
  instagramUrl: 'https://www.instagram.com/dev.sandesh1/?hl=en',
  facebookUrl: 'https://web.facebook.com/profile.php?id=61595655702468',
};

export const PORTFOLIO_BUILDS: PortfolioBuild[] = [
  {
    id: 'vyayamshala-gym',
    title: 'Vyayamshala Gym & Fitness',
    shortLabel: 'Gym & Fitness',
    previewDomain: 'vyayamshala-ochre.vercel.app',
    liveUrl: 'https://vyayamshala-ochre.vercel.app/',
    industry: 'Fitness Club',
    category: 'local-business',
    year: '2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Strength and conditioning club website with clear membership tiers, weekly class timetables, coach profiles, and an interactive BMI planner.',
    problem:
      'Prospective gym members often bounce when membership pricing, training schedules, and coaching plans are scattered or hard to compare on mobile.',
    architecture:
      'Built a fast, responsive club site pairing monthly/annual membership toggles with an interactive fitness & nutrition calculator.',
    highlights: [
      'Monthly vs. annual membership tier comparison',
      'Weekly strength and conditioning schedule filter',
      'Built-in BMI & daily protein calculator',
    ],
    metrics: [
      { label: 'Plan Tiers', value: '03' },
      { label: 'Weekly Classes', value: '28' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_gym_fitness_1797337214411.jpg',
    demoKey: 'gym',
  },
  {
    id: 'collector-market',
    title: 'CR7 Collectors Market',
    shortLabel: 'Collector Market',
    previewDomain: 'cr7-collectors-market.vercel.app',
    liveUrl: 'https://cr7-collectors-market.vercel.app/',
    industry: 'Marketplace',
    category: 'commerce-gaming',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Curated marketplace for rare CR7 memorabilia, graded trading cards, signed match jerseys, and limited-edition collector pieces.',
    problem:
      'Collectors needed a focused storefront with verified edition grades and transparent valuations rather than unstructured social listings.',
    architecture:
      'Structured a fast Next.js catalog with edition filtering, bid increment controls, and provenance verification views.',
    highlights: [
      'Edition grade & certificate verification details',
      'Live sample bidding and valuation controls',
      'Clean responsive catalog grid across devices',
    ],
    metrics: [
      { label: 'Route Load', value: '<100ms' },
      { label: 'Categories', value: '06' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_collector_market_1797337214319.jpg',
    demoKey: 'collector',
  },
  {
    id: 'gaming-arena',
    title: 'Gaming & Esports Showcase',
    shortLabel: 'Gaming Website',
    previewDomain: 'manishjoshi-ten.vercel.app',
    liveUrl: 'https://manishjoshi-ten.vercel.app/',
    industry: 'Gaming & Esports',
    category: 'commerce-gaming',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Competitive gaming portal featuring knockout tournament brackets, squad registration flows, match feeds, and leaderboard standings.',
    problem:
      'Local tournament organizers needed a single web hub to publish live brackets and accept team signups without spreadsheet clutter.',
    architecture:
      'Designed clear bracket trees, squad roster layouts, and responsive scoreboards optimized for both desktop and mobile viewers.',
    highlights: [
      'Title-switchable knockout tournament brackets',
      'Squad roster & win-rate standings',
      'Streamlined qualifier registration flow',
    ],
    metrics: [
      { label: 'Squad Slots', value: '32' },
      { label: 'Titles', value: '04' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_gaming_arena_1797337215265.jpg',
    demoKey: 'gaming',
  },
  {
    id: 'unisex-saloon',
    title: 'Unisex Saloon & Makeup Studio',
    shortLabel: 'Saloon & Makeup',
    previewDomain: 'unisex-saloon-and-makeup-studio-aca.vercel.app',
    liveUrl: 'https://unisex-saloon-and-makeup-studio-aca.vercel.app/',
    industry: 'Saloon & Beauty',
    category: 'local-business',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Motion'],
    summary:
      'Clean appointment and service showcase for a unisex grooming saloon and bridal makeup studio with clear pricing and time-slot booking.',
    problem:
      'Weekend walk-ins and manual phone bookings created scheduling friction and missed appointments for stylists.',
    architecture:
      'Built an editorial service catalog paired with a quick three-step service and time-slot reservation flow.',
    highlights: [
      'Categorized hair, grooming, and bridal makeup menu',
      'Senior stylist & artist selection',
      'Interactive chair time-slot picker',
    ],
    metrics: [
      { label: 'Booking Flow', value: '3 Steps' },
      { label: 'Services', value: '18' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_saloon_studio_1797337215977.jpg',
    demoKey: 'saloon',
  },
  {
    id: 'pixel-perfect-canvas',
    title: 'Pixel Perfect Canvas',
    shortLabel: 'Pixel Canvas',
    previewDomain: 'pixel-perfect-canvas-5744.vercel.app',
    liveUrl: 'https://pixel-perfect-canvas-5744.vercel.app/',
    industry: 'Design Workspace',
    category: 'design-canvas',
    year: '2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Browser-based layout and visual canvas tool built for checking spacing, grid snapping, and responsive frame proportions.',
    problem:
      'Frontend builders wanted a lightweight browser canvas to test grid alignment and spacing rules without heavy desktop tools.',
    architecture:
      'Engineered an interactive 8px/16px snap workspace with guide toggles and responsive viewport framing.',
    highlights: [
      'Toggleable 8px and 16px alignment grids',
      'Clean layout guide overlays',
      'Zero-install browser workspace on Vercel',
    ],
    metrics: [
      { label: 'Frame Rate', value: '60fps' },
      { label: 'Grid Snap', value: '8px' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/hero_developer_studio_1797337214677.jpg',
    demoKey: 'canvas',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & 3D',
    summary: 'Component architecture, type safety, and interactive browser scenes.',
    tools: [
      { name: 'React 19 & Next.js', detail: 'App Router, SSR, interactive SPAs' },
      { name: 'TypeScript', detail: 'Strict types, maintainable state & APIs' },
      { name: 'Three.js / WebGL', detail: 'Custom 3D geometry, studio lighting, cameras' },
    ],
  },
  {
    category: 'Interface & Motion',
    summary: 'Responsive layout systems, crisp typography, and purposeful transitions.',
    tools: [
      { name: 'Tailwind CSS', detail: 'Design tokens, Bento grids, light & dark themes' },
      { name: 'Framer Motion', detail: 'View transitions, scroll reveals, tactile states' },
      { name: 'HTML5 & Accessibility', detail: 'Semantic landmarks, keyboard focus, WCAG AA' },
    ],
  },
  {
    category: 'Backend & Delivery',
    summary: 'Production APIs, cloud storage, and edge deployments.',
    tools: [
      { name: 'Node.js & Express', detail: 'REST endpoints, validation, server routing' },
      { name: 'Appwrite & Cloud DBs', detail: 'Auth sessions, file storage, structured data' },
      { name: 'Git & Vercel', detail: 'Clean branches, preview URLs, Web Vitals' },
    ],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Business Website Development',
    description:
      'Fast, straightforward websites for gyms, saloons, marketplaces, and local businesses built to turn visitors into inquiries and bookings.',
    deliverables: ['Custom layout & copy', 'Booking or lead forms', 'SEO & mobile ready'],
  },
  {
    number: '02',
    title: 'Portfolio Website Development',
    description:
      'Clean, memorable portfolio sites for creators, developers, and founders with interactive previews and crisp project case studies.',
    deliverables: ['Interactive previews', 'Custom typography', 'Vercel edge hosting'],
  },
  {
    number: '03',
    title: 'Landing Page Development',
    description:
      'Focused campaign and product pages structured around clear hierarchy, strong visuals, and fast load times.',
    deliverables: ['Clear hero framing', 'Product showcase', 'Conversion tracking'],
  },
  {
    number: '04',
    title: 'Website Redesign',
    description:
      'Modernizing older or slow sites into clean, maintainable React applications without losing existing traffic or brand identity.',
    deliverables: ['UI refresh', 'Navigation cleanup', 'Speed optimization'],
  },
  {
    number: '05',
    title: 'Responsive Web Design',
    description:
      'Layouts verified across phones, tablets, and desktop monitors so navigation, forms, and cards work cleanly everywhere.',
    deliverables: ['Mobile-first CSS', 'Touch targets', 'Zero overflow'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Scope',
    summary:
      'We clarify your audience, the primary action visitors should take (booking, buying, or messaging), and the exact pages needed.',
    outputs: ['Project brief', 'Page structure', 'Delivery timeline'],
  },
  {
    step: '02',
    title: 'Design & Layout',
    summary:
      'I establish typography, spacing, light/dark surface contrast, and interactive layout structure before writing production code.',
    outputs: ['Visual direction', 'Responsive grid', 'Component hierarchy'],
  },
  {
    step: '03',
    title: 'Development',
    summary:
      'Built cleanly with React, TypeScript, Tailwind CSS, and Three.js/Motion—keeping components modular and fast.',
    outputs: ['TypeScript codebase', 'Interactive states', 'Forms & links wired'],
  },
  {
    step: '04',
    title: 'QA & Launch',
    summary:
      'Every breakpoint, contrast pair, and link is tested across devices before shipping live to Vercel with your domain.',
    outputs: ['Cross-device check', 'Metadata & SEO', 'Live deployment'],
  },
];
