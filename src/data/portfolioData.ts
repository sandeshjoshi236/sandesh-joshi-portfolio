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
  | 'education'
  | 'core-apps';

export type InteractiveDemoKey =
  | 'collector'
  | 'gym'
  | 'institute'
  | 'saloon'
  | 'gaming'
  | 'canvas'
  | 'storeit'
  | 'movee'
  | 'weather';

export interface PortfolioBuild {
  id: string;
  title: string;
  shortLabel: string;
  previewDomain: string;
  liveUrl?: string;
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
  imageUrl?: string;
  svgVariant?: 'canvas' | 'storeit' | 'movee' | 'weather';
  featuredSpan?: boolean;
  demoKey: InteractiveDemoKey;
  liveReference?: string;
}

export interface SkillItem {
  name: string;
  category: 'Frontend & 3D' | 'Styling & Motion' | 'Backend & Cloud';
  level: number;
  note: string;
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

// Verified contact & website information (editable)
export const CONTACT_INFO = {
  email: 'sandeshjoshi236@gmail.com',
  whatsappDisplay: '+977 9812794446',
  whatsappUrl:
    'https://wa.me/9779812794446?text=Hi%20Sandesh%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.',
  instagramUrl: 'https://www.instagram.com/dev.sandesh1/?hl=en',
  facebookUrl: 'https://web.facebook.com/?_rdc=1&_rdr#',
  // Leave empty until exact public GitHub handle is confirmed — editable directly in the UI or here
  githubUrl: '',
};

export const PORTFOLIO_BUILDS: PortfolioBuild[] = [
  {
    id: 'collector-market',
    title: 'CR7 Collectors Market',
    shortLabel: 'Collector Market',
    previewDomain: 'cr7-collectors-market.vercel.app',
    liveUrl: 'https://cr7-collectors-market.vercel.app/',
    sourceCodeUrl: '',
    industry: 'Marketplace & Collectibles',
    category: 'commerce-gaming',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'Dedicated collector marketplace for rare CR7 memorabilia, graded trading cards, signed jerseys, and limited-edition collectibles with provenance details.',
    problem:
      'Collectors needed a focused marketplace with verified edition grades, transparent valuations, and frictionless browsing instead of scattered social listings.',
    architecture:
      'Built a fast SSR catalog with edition filters, live bid steppers, provenance certificates, and personal collector vault tracking.',
    highlights: [
      'Live auction & valuation tracking with increment controls',
      'Edition grade & certificate verification view per collectible',
      'Collector vault watchlist for rare drops and memorabilia',
    ],
    metrics: [
      { label: 'Catalog Speed', value: '85ms' },
      { label: 'Core Modules', value: '12' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_collector_market_1797337214319.jpg',
    featuredSpan: true,
    demoKey: 'collector',
  },
  {
    id: 'vyayamshala-gym',
    title: 'Vyayamshala Gym & Fitness',
    shortLabel: 'Gym & Fitness',
    previewDomain: 'vyayamshala-ochre.vercel.app',
    liveUrl: 'https://vyayamshala-ochre.vercel.app/',
    sourceCodeUrl: '',
    industry: 'Fitness & Memberships',
    category: 'local-business',
    year: '2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'High-energy athletic club website for Vyayamshala featuring membership tiers, strength & conditioning programs, trainer schedules, and a BMI planner.',
    problem:
      'Fitness centers lose potential members when pricing, training schedules, and coaching plans are buried behind outdated pages.',
    architecture:
      'Engineered an athletic dark-contrast site with instant monthly/annual plan comparisons, daily class filtering, and interactive fitness calculators.',
    highlights: [
      'Monthly vs. annual membership comparison with clear perks',
      'Coach specialization roster and weekly training timetable',
      'Built-in BMI & daily protein target calculator for visitors',
    ],
    metrics: [
      { label: 'Plan Tiers', value: '03' },
      { label: 'Weekly Classes', value: '28' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_gym_fitness_1797337214411.jpg',
    demoKey: 'gym',
  },
  {
    id: 'unisex-saloon',
    title: 'Unisex Saloon & Makeup Studio',
    shortLabel: 'Saloon & Makeup',
    previewDomain: 'unisex-saloon-and-makeup-studio-aca.vercel.app',
    liveUrl: 'https://unisex-saloon-and-makeup-studio-aca.vercel.app/',
    sourceCodeUrl: '',
    industry: 'Grooming & Makeup Studio',
    category: 'local-business',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Motion', 'Vercel'],
    summary:
      'Editorial unisex hair saloon and makeup studio website featuring transparent service menus, bridal & grooming packages, and chair slot booking.',
    problem:
      'Walk-in bottlenecks and phone scheduling caused missed appointments and uneven stylist availability during peak weekends.',
    architecture:
      'Crafted an uncluttered service catalog paired with a three-tap stylist and appointment slot reservation flow.',
    highlights: [
      'Duration-aware hair, grooming, and makeup menu with transparent pricing',
      'Senior stylist & makeup artist selector with specializations',
      'Interactive live chair availability time-slot picker',
    ],
    metrics: [
      { label: 'Booking Time', value: '30s' },
      { label: 'Services', value: '18' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_saloon_studio_1797337215977.jpg',
    demoKey: 'saloon',
  },
  {
    id: 'gaming-arena',
    title: 'Gaming & Esports Showcase',
    shortLabel: 'Gaming Website',
    previewDomain: 'manishjoshi-ten.vercel.app',
    liveUrl: 'https://manishjoshi-ten.vercel.app/',
    sourceCodeUrl: '',
    industry: 'Gaming & Interactive Web',
    category: 'commerce-gaming',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'Competitive gaming and interactive web hub featuring live knockout tournament brackets, squad registration, player rankings, and match feeds.',
    problem:
      'Regional gaming communities needed a central tournament portal instead of tracking brackets across spreadsheets and chat screenshots.',
    architecture:
      'Implemented bracket tree views, squad roster cards, and live match score updates with responsive desktop and mobile layouts.',
    highlights: [
      'Interactive knockout bracket explorer across active titles',
      'Squad roster & win-rate leaderboard with aligned tabular data',
      'Instant squad registration for Valorant and CS2 qualifiers',
    ],
    metrics: [
      { label: 'Active Squads', value: '32' },
      { label: 'Game Titles', value: '04' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    imageUrl: '/src/assets/images/project_gaming_arena_1797337215265.jpg',
    featuredSpan: true,
    demoKey: 'gaming',
  },
  {
    id: 'pixel-perfect-canvas',
    title: 'Pixel Perfect Canvas',
    shortLabel: 'Pixel Canvas',
    previewDomain: 'pixel-perfect-canvas-5744.vercel.app',
    liveUrl: 'https://pixel-perfect-canvas-5744.vercel.app/',
    sourceCodeUrl: '',
    industry: 'Design Tool & Canvas UI',
    category: 'core-apps',
    year: '2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'Precision web design workspace and interactive visual canvas built for crisp layout composition, grid alignment, and pixel-accurate prototyping.',
    problem:
      'Designers and frontend builders wanted a fast browser-based canvas to inspect alignment, spacing, and visual hierarchy without heavy desktop software.',
    architecture:
      'Engineered an interactive grid-snap workspace with layer controls, alignment guides, and clean export-ready layout states.',
    highlights: [
      'Interactive grid snapping and alignment rule overlays',
      'Responsive frame switching and layer inspection controls',
      'Deployed live on Vercel for instant browser access',
    ],
    metrics: [
      { label: 'Render Target', value: '60fps' },
      { label: 'Snap Grid', value: '8px' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    svgVariant: 'canvas',
    demoKey: 'canvas',
  },
  {
    id: 'apex-institute',
    title: 'Apex Computer Institute',
    shortLabel: 'Computer Institute',
    previewDomain: 'apexinstitute.sandeshjoshi.dev',
    sourceCodeUrl: '',
    industry: 'IT Education & Training',
    category: 'education',
    year: '2026',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'PostgreSQL'],
    summary:
      'Academic portal for computer science and IT training institutes with syllabus explorers, shift schedules, and online certificate verification.',
    problem:
      'Prospective students struggled to compare course syllabi, check morning/evening seat availability, or verify alumni certificates online.',
    architecture:
      'Structured modular course track pages paired with an instant certificate ID verification engine and admission inquiry routing.',
    highlights: [
      'Detailed syllabi for Full-Stack Web, Python, UI Design, and Office IT',
      'Instant student certificate ID verification lookup',
      'Batch seat availability across morning, day, and evening shifts',
    ],
    metrics: [
      { label: 'Course Tracks', value: '06' },
      { label: 'Lab Stations', value: '40' },
      { label: 'Verify Speed', value: '<120ms' },
    ],
    imageUrl: '/src/assets/images/project_computer_institute_1797337216448.jpg',
    demoKey: 'institute',
  },
  {
    id: 'storeit-vault',
    title: 'StoreIt Cloud Drive',
    shortLabel: 'StoreIt App',
    previewDomain: 'storeit-cloud-drive.app',
    sourceCodeUrl: '',
    industry: 'Cloud Storage Platform',
    category: 'core-apps',
    year: '2025',
    stack: ['Next.js', 'Tailwind CSS', 'Appwrite', 'TypeScript'],
    summary:
      'Full-stack file management and cloud storage application with OTP authentication, categorized document views, and shareable access controls.',
    problem:
      'Users needed a clean workspace to upload, organize, rename, and share files with clear storage quota visibility across file types.',
    architecture:
      'Built with Next.js App Router and Appwrite Storage & Auth, featuring instant category filtering and responsive dashboard navigation.',
    highlights: [
      'Drag-and-drop ingestion categorized by Docs, Images, Media, and Others',
      'Per-file rename, details modal, and secure link sharing',
      'Real-time storage quota metering across categories',
    ],
    metrics: [
      { label: 'Auth Flow', value: 'OTP' },
      { label: 'File Buckets', value: '04' },
      { label: 'Status', value: 'Shipped' },
    ],
    svgVariant: 'storeit',
    demoKey: 'storeit',
  },
  {
    id: 'movee-stream',
    title: 'Movee Discovery App',
    shortLabel: 'Movee App',
    previewDomain: 'movee-discovery.app',
    sourceCodeUrl: '',
    industry: 'Media & Streaming UI',
    category: 'core-apps',
    year: '2025',
    stack: ['Next.js', 'Tailwind CSS', 'Appwrite', 'REST APIs'],
    summary:
      'Responsive movie discovery and trending catalog web app featuring curated collections, debounced search, and dynamic popularity rankings.',
    problem:
      'Browsing trending films across devices often suffers from cluttered layouts and sluggish search feedback.',
    architecture:
      'Combined debounced server search with Appwrite-backed search telemetry to surface trending releases in a crisp cinema grid.',
    highlights: [
      'Instant debounced title search with popularity ranking',
      'Genre & release year filtering with clean poster layout',
      'Optimized image loading and responsive card grid',
    ],
    metrics: [
      { label: 'Debounce', value: '300ms' },
      { label: 'Rendering', value: 'SSR' },
      { label: 'Status', value: 'Shipped' },
    ],
    svgVariant: 'movee',
    demoKey: 'movee',
  },
  {
    id: 'weather-pulse',
    title: 'Live Weather Forecast App',
    shortLabel: 'Weather App',
    previewDomain: 'live-weather-forecast.app',
    sourceCodeUrl: '',
    industry: 'Utility & Telemetry UI',
    category: 'core-apps',
    year: '2025',
    stack: ['React.js', 'Tailwind CSS', 'OpenWeather API'],
    summary:
      'Real-time weather tracking application delivering live city conditions, hourly temperature trends, humidity, and wind metrics.',
    problem:
      'Standard weather widgets bury essential daily metrics under heavy ad clutter and slow reloads.',
    architecture:
      'Engineered a lightweight React client with city quick-switching, metric/imperial unit toggling, and responsive forecast cards.',
    highlights: [
      'Instant city weather lookup with metric/imperial unit switching',
      'Clean hourly temperature, humidity, and wind readout',
      'Lightweight zero-clutter layout built in React & Tailwind',
    ],
    metrics: [
      { label: 'API Sync', value: 'Live' },
      { label: 'Bundle Size', value: 'Light' },
      { label: 'Status', value: 'Shipped' },
    ],
    svgVariant: 'weather',
    demoKey: 'weather',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  { name: 'React.js & Next.js', category: 'Frontend & 3D', level: 95, note: 'App Router, SSR, SPA' },
  { name: 'TypeScript & JavaScript', category: 'Frontend & 3D', level: 92, note: 'Strict typing, ES2024' },
  { name: 'Three.js / WebGL', category: 'Frontend & 3D', level: 84, note: '3D scenes, lighting, shaders' },
  { name: 'Tailwind CSS', category: 'Styling & Motion', level: 96, note: 'Design systems, responsive grids' },
  { name: 'Framer Motion', category: 'Styling & Motion', level: 90, note: 'Springs, 3D tilt, transitions' },
  { name: 'HTML5, CSS3 & UI Systems', category: 'Styling & Motion', level: 94, note: 'Semantic markup, WCAG AA' },
  { name: 'Appwrite & REST APIs', category: 'Backend & Cloud', level: 88, note: 'Auth, storage, databases' },
  { name: 'Node.js & Express', category: 'Backend & Cloud', level: 85, note: 'Server routes, integrations' },
  { name: 'Git, GitHub & Vercel', category: 'Backend & Cloud', level: 92, note: 'CI/CD, Core Web Vitals' },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01.',
    title: 'Business Website Development',
    description:
      'Conversion-focused websites for gyms, saloons, institutes, and growing brands — engineered with clear messaging, booking workflows, and speed.',
    deliverables: ['Custom Brand Architecture', 'Lead & Booking Flows', 'Analytics & SEO Ready'],
  },
  {
    number: '02.',
    title: 'Portfolio Website Development',
    description:
      'Distinctive interactive portfolios for creators, founders, and engineers with 3D motion, clean typography, and memorable project showcases.',
    deliverables: ['Interactive 3D & Motion', 'Case Study Layouts', 'Fast Edge Deployment'],
  },
  {
    number: '03.',
    title: 'Landing Page Development',
    description:
      'High-impact product and campaign landing pages built around visual hierarchy, interactive previews, and measurable visitor conversion.',
    deliverables: ['Hero & Value Framing', 'Interactive Demos', 'A/B Ready Structure'],
  },
  {
    number: '04.',
    title: 'Website Redesign',
    description:
      'Transforming outdated static websites into modern, futuristic, accessible digital flagships without losing existing search equity.',
    deliverables: ['Visual Overhaul', 'UX Simplification', 'Core Web Vitals Boost'],
  },
  {
    number: '05.',
    title: 'Responsive Web Design',
    description:
      'Fluid layouts tested across mobile touchscreens, tablets, and 1440px+ desktop monitors so every button and card feels effortless.',
    deliverables: ['Mobile-First Breakpoints', 'Touch-Friendly Controls', 'Zero Horizontal Overflow'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Goal Mapping',
    summary:
      'We define your target customers, core conversion goal (bookings, sales, or leads), and the exact pages and features needed.',
    outputs: ['Scope Blueprint', 'Sitemap & Flow', 'Timeline Plan'],
  },
  {
    step: '02',
    title: 'Visual Direction & Interactive Prototype',
    summary:
      'I design the typography, color system, 3D perspective moments, and Bento layout structure so you see the exact look early.',
    outputs: ['UI System', 'Interactive Layout', 'Mobile & Desktop Grids'],
  },
  {
    step: '03',
    title: 'Full-Stack Engineering & Motion',
    summary:
      'Built cleanly in React, TypeScript, Tailwind CSS, and Motion/Three.js with accessible controls, forms, and fast asset loading.',
    outputs: ['Clean TypeScript Code', '3D & Motion Polish', 'Form & API Wiring'],
  },
  {
    step: '04',
    title: 'Testing, Optimization & Launch',
    summary:
      'Every breakpoint, link, and animation is verified for speed and accessibility before deploying live to Vercel with custom domains.',
    outputs: ['Cross-Device QA', 'SEO Metadata', 'Vercel Deployment'],
  },
];
