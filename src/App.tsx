import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { FloatingAiChat } from './components/FloatingAiChat';
import { Header } from './components/Header';
import { MagneticControl, Tilt3DCard } from './components/InteractivePrimitives';
import {
  ProcessSection,
  ProjectsSection,
  ServicesSection,
} from './components/PortfolioSections';
import { Portrait3DFrame } from './components/Portrait3DFrame';

const ThreeSpaceCanvas = lazy(() =>
  import('./components/ThreeSpaceCanvas').then((m) => ({ default: m.ThreeSpaceCanvas })),
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal })),
);
import {
  CONTACT_INFO,
  PORTFOLIO_BUILDS,
  SKILL_GROUPS,
  type BuildCategory,
  type DedicatedView,
  type PortfolioBuild,
  type SectionId,
} from './data/portfolioData';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
}

const FOOTER_LINKS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

const PROJECT_TYPES = [
  'Business Website Development',
  'Portfolio Website Development',
  'Landing Page Development',
  'Website Redesign',
  'Responsive Web Design',
  'CR7 Collectors Market / E-Commerce',
  'Gym / Saloon / Gaming Portal',
];

const THEME_STORAGE_KEY = 'sandesh_theme_v1';
const INQUIRY_STORAGE_KEY = 'sandesh_3d_inquiries_v1';
const DEDICATED_VIEWS: DedicatedView[] = ['projects', 'services', 'process'];

function parseInitialView(): DedicatedView {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '');
  if (raw === 'projects' || raw === 'services' || raw === 'process') {
    return raw;
  }
  return 'home';
}

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => getInitialTheme());
  const [activeView, setActiveView] = useState<DedicatedView>(() => parseInitialView());
  const [activeFilter, setActiveFilter] = useState<BuildCategory>('all');
  const [selectedBuild, setSelectedBuild] = useState<PortfolioBuild | null>(null);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [mount3D, setMount3D] = useState(false);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  // Defer Three.js 3D background until real user interaction on desktop so initial load & Lighthouse stay blazing fast
  useEffect(() => {
    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1024px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop) return;

    let triggered = false;
    const activate3D = () => {
      if (triggered) return;
      triggered = true;
      setMount3D(true);
      cleanup();
    };

    const events: (keyof WindowEventMap)[] = ['pointermove', 'scroll', 'wheel', 'keydown'];
    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, activate3D));
    };

    events.forEach((ev) => window.addEventListener(ev, activate3D, { passive: true, once: true }));
    return cleanup;
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const raw = window.location.hash.replace('#', '');
      if (raw === 'projects' || raw === 'services' || raw === 'process') {
        setActiveView(raw);
      } else {
        setActiveView('home');
        if (raw === 'about' || raw === 'skills' || raw === 'contact') {
          setTimeout(() => {
            document.getElementById(raw)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      }
    };

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash === 'about' || initialHash === 'skills' || initialHash === 'contact') {
      setTimeout(() => {
        document.getElementById(initialHash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    try {
      const rawInq = localStorage.getItem(INQUIRY_STORAGE_KEY);
      if (rawInq) {
        const parsed = JSON.parse(rawInq) as SavedInquiry[];
        if (Array.isArray(parsed)) setSavedInquiries(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const navigateTo = (target: SectionId, preselectedTitle?: string) => {
    const isDedicatedTarget =
      target === 'projects' || target === 'services' || target === 'process';

    if (typeof window !== 'undefined' && window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }

    if (isDedicatedTarget) {
      setActiveView(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasAwayFromHome = activeView !== 'home';
    setActiveView('home');

    if (target === 'contact' && preselectedTitle) {
      const matched = PROJECT_TYPES.find((type) =>
        preselectedTitle.toLowerCase().includes(type.split(' ')[0].toLowerCase()),
      );
      if (matched) setProjectType(matched);
      setMessage(`I'd like to discuss a project similar to ${preselectedTitle}.`);
    }

    const scrollToTarget = () => {
      if (target === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
        if (target === 'contact') {
          setTimeout(() => {
            nameInputRef.current?.focus();
          }, 320);
        }
      }
    };

    if (wasAwayFromHome) {
      setTimeout(scrollToTarget, 260);
    } else {
      scrollToTarget();
    }
  };

  const scrollHomeSection = (id: 'projects' | 'services' | 'process' | 'contact') => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (id === 'contact') {
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 320);
    }
  };

  const filteredBuilds =
    activeFilter === 'all'
      ? PORTFOLIO_BUILDS
      : PORTFOLIO_BUILDS.filter((item) => item.category === activeFilter);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedNotice(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and project message.');
      return;
    }

    if (!email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const entry: SavedInquiry = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      projectType,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const next = [entry, ...savedInquiries].slice(0, 5);
    setSavedInquiries(next);
    try {
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }

    setSubmittedNotice(
      `Thanks, ${entry.name}. Your inquiry has been recorded—or message me directly on WhatsApp or ${CONTACT_INFO.email}.`,
    );
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleClearInquiries = () => {
    setSavedInquiries([]);
    try {
      localStorage.removeItem(INQUIRY_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#FAFAFA] text-zinc-900 transition-colors duration-200 dark:bg-[#05070B] dark:text-[#F8FAFC]">
      {/* Non-blocking 2px top load indicator (completes in 520ms, zero LCP impact) */}
      <div
        aria-hidden="true"
        className="animate-top-progress pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#2563EB]"
      />

      {/* Zero-JS Instant Ambient Background (matches orbital mood at 0ms) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(48% 42% at 76% 24%, rgba(37, 99, 235, 0.08), transparent 70%), radial-gradient(36% 36% at 18% 72%, rgba(8, 145, 178, 0.06), transparent 70%)'
              : 'radial-gradient(48% 42% at 76% 24%, rgba(37, 99, 235, 0.14), transparent 70%), radial-gradient(36% 36% at 18% 72%, rgba(6, 182, 212, 0.08), transparent 70%)',
        }}
      />

      {/* Interactive 3D Background Canvas (loaded on desktop after first interaction) */}
      {mount3D && (
        <Suspense fallback={null}>
          <ThreeSpaceCanvas theme={theme} />
        </Suspense>
      )}

      <div className="relative z-20 flex flex-1 flex-col">
        <Header
          activeView={activeView}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onNavigate={(t) => navigateTo(t)}
        />

        <main className="flex-1">
          {activeView === 'home' ? (
            <div key="home-page" className="animate-view-in">
                  {/* 1. HERO SECTION */}
                  <section
                    id="home"
                    className="mx-auto max-w-[1200px] px-5 pt-12 pb-20 sm:px-8 lg:pt-20 lg:pb-24"
                  >
                    <div className="grid items-center gap-12 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="mb-3 font-mono text-xs tracking-wide text-[#2563EB] dark:text-blue-400">
                          Web Developer &amp; Creative Designer
                        </p>

                        <h1 className="font-display text-[clamp(2.5rem,5vw,4.15rem)] leading-[1.03] font-bold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance]">
                          Hey, I&apos;m Sandesh Joshi.
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                          I create modern websites and interactive digital experiences for
                          businesses.
                        </p>

                        {/* Primary & Secondary Actions */}
                        <div className="mt-8 flex flex-wrap items-center gap-3.5">
                          <MagneticControl
                            onClick={() => scrollHomeSection('projects')}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                          >
                            <span>View Projects</span>
                            <ArrowRight className="h-4 w-4" />
                          </MagneticControl>

                          <MagneticControl
                            onClick={() => scrollHomeSection('contact')}
                            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-white/15 dark:bg-[#0B0F17] dark:text-white dark:hover:border-white/30 dark:hover:bg-[#101622] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                          >
                            <span>Hire Me</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </MagneticControl>
                        </div>

                        {/* Direct Contact Links */}
                        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200 pt-5 text-xs text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
                          <a
                            href={CONTACT_INFO.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                          </a>
                          <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="inline-flex items-center gap-1.5 font-mono text-zinc-700 hover:text-[#2563EB] dark:text-zinc-300 dark:hover:text-blue-400"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{CONTACT_INFO.email}</span>
                          </a>
                          <a
                            href={CONTACT_INFO.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          >
                            <Instagram className="h-3.5 w-3.5" />
                            <span>Instagram</span>
                          </a>
                          <a
                            href={CONTACT_INFO.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          >
                            <Facebook className="h-3.5 w-3.5" />
                            <span>Facebook</span>
                          </a>
                        </div>
                      </div>

                      {/* Right Column: Editorial 3D Frame */}
                      <div className="lg:col-span-5">
                        <Portrait3DFrame />
                      </div>
                    </div>
                  </section>

                  {/* 2. ABOUT ME SECTION */}
                  <section
                    id="about"
                    className="mx-auto max-w-[1200px] border-t border-zinc-200 px-5 py-20 dark:border-white/[0.08] sm:px-8 lg:py-24"
                  >
                    <div className="mb-10">
                      <p className="mb-2 font-mono text-xs text-[#2563EB] dark:text-blue-400">
                        About
                      </p>
                      <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
                        Designing and building fast, modern websites for real businesses.
                      </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-12">
                      <Tilt3DCard className="p-7 md:col-span-7">
                        <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                          Practical Craft Over Generic Templates
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                          I&apos;m Sandesh Joshi, a web developer and designer working out of
                          Nepal. I pair clean React and Next.js engineering with thoughtful visual
                          design so small businesses and creators get sites that feel sharp and load
                          fast.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                          Across fitness clubs, collector marketplaces, saloons, esports hubs, and
                          design tools, my focus stays the same: clear structure, readable
                          typography, and effortless browsing on both mobile and desktop.
                        </p>
                      </Tilt3DCard>

                      <div className="grid gap-6 md:col-span-5">
                        <Tilt3DCard className="p-6">
                          <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
                            Core Stack
                          </p>
                          <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                            React, Next.js, TypeScript &amp; Three.js
                          </h3>
                          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                            Responsive interfaces, clean state management, interactive 3D visuals,
                            and production deployments on Vercel.
                          </p>
                        </Tilt3DCard>

                        <Tilt3DCard className="p-6">
                          <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
                            Direct Channels
                          </p>
                          <div className="mt-3 flex flex-col gap-2.5 text-sm">
                            <a
                              href={CONTACT_INFO.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-xs text-emerald-700 transition-colors hover:border-emerald-500 dark:border-white/[0.08] dark:bg-[#070A10] dark:text-emerald-400 dark:hover:border-emerald-500/50"
                            >
                              <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={`mailto:${CONTACT_INFO.email}`}
                              className="inline-flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-xs text-zinc-800 transition-colors hover:border-[#2563EB] dark:border-white/[0.08] dark:bg-[#070A10] dark:text-zinc-200 dark:hover:border-blue-400"
                            >
                              <span>{CONTACT_INFO.email}</span>
                              <Mail className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </Tilt3DCard>
                      </div>
                    </div>
                  </section>

                  {/* 3. SKILLS SECTION (Clean Capability Grid — No Fake Percentages) */}
                  <section
                    id="skills"
                    className="mx-auto max-w-[1200px] border-t border-zinc-200 px-5 py-20 dark:border-white/[0.08] sm:px-8 lg:py-24"
                  >
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <p className="mb-2 font-mono text-xs text-[#2563EB] dark:text-blue-400">
                          Skills
                        </p>
                        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
                          Tools and technologies I ship with.
                        </h2>
                      </div>
                      <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                        Modern frontend engineering, responsive styling, 3D WebGL, and reliable
                        cloud deployments.
                      </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                      {SKILL_GROUPS.map((group) => (
                        <Tilt3DCard key={group.category} className="p-6">
                          <div className="border-b border-zinc-200 pb-4 dark:border-white/[0.08]">
                            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                              {group.category}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                              {group.summary}
                            </p>
                          </div>

                          <ul className="mt-5 space-y-4">
                            {group.tools.map((tool) => (
                              <li key={tool.name}>
                                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                  {tool.name}
                                </p>
                                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                  {tool.detail}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </Tilt3DCard>
                      ))}
                    </div>
                  </section>

                  {/* 4. PROJECTS SECTION (Also shown on Home + dedicated page) */}
                  <ProjectsSection
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                    builds={filteredBuilds}
                    onSelectBuild={setSelectedBuild}
                    onOpenDedicated={() => navigateTo('projects')}
                  />

                  {/* 5. SERVICES SECTION (Also shown on Home + dedicated page) */}
                  <ServicesSection
                    onRequestService={(title) => navigateTo('contact', title)}
                    onOpenDedicated={() => navigateTo('services')}
                  />

                  {/* 6. MY PROCESS SECTION (Also shown on Home + dedicated page) */}
                  <ProcessSection
                    activeStep={activeProcessStep}
                    onSelectStep={setActiveProcessStep}
                    onOpenDedicated={() => navigateTo('process')}
                  />

                  {/* 7. CONTACT SECTION */}
                  <section
                    id="contact"
                    className="content-auto mx-auto max-w-[1200px] border-t border-zinc-200 px-5 py-20 dark:border-white/[0.08] sm:px-8 lg:py-24"
                  >
                    <div className="grid gap-10 lg:grid-cols-12">
                      <div className="space-y-6 lg:col-span-5">
                        <div>
                          <p className="mb-2 font-mono text-xs text-[#2563EB] dark:text-blue-400">
                            Contact
                          </p>
                          <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
                            Let&apos;s talk about your website.
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            Message me directly on WhatsApp, email, Instagram, or Facebook, or send
                            your project details through the form.
                          </p>
                        </div>

                        <Tilt3DCard className="space-y-4 p-6">
                          <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                            <MapPin className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400" />
                            <span>Nepal · Remote Worldwide</span>
                          </div>

                          <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                            <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400" />
                            <a
                              href={`mailto:${CONTACT_INFO.email}`}
                              className="transition-colors hover:text-[#2563EB] dark:hover:text-blue-400"
                            >
                              {CONTACT_INFO.email}
                            </a>
                          </div>

                          <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <a
                              href={CONTACT_INFO.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                            >
                              {CONTACT_INFO.whatsappDisplay}
                            </a>
                          </div>

                          <div className="border-t border-zinc-200 pt-4 dark:border-white/[0.08]">
                            <p className="mb-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                              Social &amp; Messaging
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <a
                                href={CONTACT_INFO.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-emerald-700 hover:border-emerald-500 dark:border-white/10 dark:bg-[#070A10] dark:text-emerald-400 dark:hover:border-emerald-500/50 whitespace-nowrap shrink-0"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>WhatsApp</span>
                              </a>

                              <a
                                href={`mailto:${CONTACT_INFO.email}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 hover:border-[#2563EB] dark:border-white/10 dark:bg-[#070A10] dark:text-zinc-200 dark:hover:border-blue-400 whitespace-nowrap shrink-0"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                <span>Email</span>
                              </a>

                              <a
                                href={CONTACT_INFO.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 hover:border-pink-500 dark:border-white/10 dark:bg-[#070A10] dark:text-zinc-200 dark:hover:border-pink-400 whitespace-nowrap shrink-0"
                              >
                                <Instagram className="h-3.5 w-3.5" />
                                <span>Instagram</span>
                              </a>

                              <a
                                href={CONTACT_INFO.facebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 hover:border-[#2563EB] dark:border-white/10 dark:bg-[#070A10] dark:text-zinc-200 dark:hover:border-blue-400 whitespace-nowrap shrink-0"
                              >
                                <Facebook className="h-3.5 w-3.5" />
                                <span>Facebook</span>
                              </a>
                            </div>
                          </div>
                        </Tilt3DCard>

                        {savedInquiries.length > 0 && (
                          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0B0F17]">
                            <div className="mb-3 flex items-center justify-between">
                              <p className="text-xs font-semibold text-zinc-950 dark:text-white">
                                Recent Inquiries
                              </p>
                              <button
                                type="button"
                                onClick={handleClearInquiries}
                                className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Clear</span>
                              </button>
                            </div>
                            <div className="space-y-2">
                              {savedInquiries.map((inq) => (
                                <div
                                  key={inq.id}
                                  className="border-t border-zinc-200 pt-2 text-xs first:border-none first:pt-0 dark:border-white/10"
                                >
                                  <p className="font-medium text-[#2563EB] dark:text-blue-400">
                                    {inq.projectType}
                                  </p>
                                  <p className="truncate text-zinc-500 dark:text-zinc-400">
                                    {inq.name} · {inq.createdAt}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Contact Form */}
                      <div className="lg:col-span-7">
                        <Tilt3DCard className="p-6 sm:p-8">
                          <form onSubmit={handleInquirySubmit} noValidate>
                            <div className="grid gap-5 sm:grid-cols-2">
                              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                                Name
                                <input
                                  ref={nameInputRef}
                                  type="text"
                                  value={name}
                                  onChange={(e) => setName(e.target.value)}
                                  placeholder="Your name"
                                  className="mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#070A10] dark:text-white dark:placeholder-zinc-500 dark:focus:border-blue-400"
                                />
                              </label>

                              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                                Email
                                <input
                                  type="email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="you@domain.com"
                                  className="mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#070A10] dark:text-white dark:placeholder-zinc-500 dark:focus:border-blue-400"
                                />
                              </label>
                            </div>

                            <div className="mt-5">
                              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                                Project Type
                                <select
                                  value={projectType}
                                  onChange={(e) => setProjectType(e.target.value)}
                                  className="mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-zinc-900 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#070A10] dark:text-white dark:focus:border-blue-400"
                                >
                                  {PROJECT_TYPES.map((type) => (
                                    <option key={type} value={type}>
                                      {type}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            </div>

                            <div className="mt-5">
                              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                                Message
                                <textarea
                                  rows={5}
                                  value={message}
                                  onChange={(e) => setMessage(e.target.value)}
                                  placeholder="Share a quick overview of what you want to build..."
                                  className="mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#070A10] dark:text-white dark:placeholder-zinc-500 dark:focus:border-blue-400"
                                />
                              </label>
                            </div>

                            {formError && (
                              <p
                                role="alert"
                                className="mt-4 rounded-xl border border-red-500/35 bg-red-50 px-4 py-3 text-xs text-red-700 dark:bg-red-500/10 dark:text-red-200"
                              >
                                {formError}
                              </p>
                            )}

                            {submittedNotice && (
                              <div
                                role="status"
                                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200"
                              >
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>{submittedNotice}</span>
                              </div>
                            )}

                            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                Or chat directly on WhatsApp ({CONTACT_INFO.whatsappDisplay})
                              </span>
                              <MagneticControl
                                type="submit"
                                className="rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                              >
                                Send Message
                              </MagneticControl>
                            </div>
                          </form>
                        </Tilt3DCard>
                      </div>
                    </div>
                  </section>
            </div>
          ) : (
            <div key={activeView} className="animate-view-in">
                  {activeView === 'projects' && (
                    <ProjectsSection
                      isDedicated
                      activeFilter={activeFilter}
                      onFilterChange={setActiveFilter}
                      builds={filteredBuilds}
                      onSelectBuild={setSelectedBuild}
                      onBackHome={() => navigateTo('home')}
                    />
                  )}

                  {activeView === 'services' && (
                    <ServicesSection
                      isDedicated
                      onRequestService={(title) => navigateTo('contact', title)}
                      onBackHome={() => navigateTo('home')}
                    />
                  )}

                  {activeView === 'process' && (
                    <ProcessSection
                      isDedicated
                      activeStep={activeProcessStep}
                      onSelectStep={setActiveProcessStep}
                      onBackHome={() => navigateTo('home')}
                    />
                  )}

                  {/* Switch Bar between Dedicated Sections */}
                  <div className="mx-auto max-w-[1200px] px-5 pb-14 sm:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-white/[0.08]">
                      <div className="flex flex-wrap items-center gap-2">
                        {DEDICATED_VIEWS.map((view) => (
                          <button
                            key={view}
                            type="button"
                            onClick={() => navigateTo(view)}
                            className={`rounded-lg border px-3.5 py-2 text-xs font-medium capitalize transition-colors ${
                              activeView === view
                                ? 'border-[#2563EB] bg-blue-50 text-[#2563EB] dark:border-blue-500/60 dark:bg-[#0E1628] dark:text-blue-400'
                                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white'
                            }`}
                          >
                            {view === 'process' ? 'My Process' : view}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => navigateTo('contact')}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                      >
                        <span>Contact Me</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-200 bg-white/95 py-8 transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#05070B]">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:px-8">
            <p>© 2026 Sandesh Joshi · Web Developer &amp; Creative Designer</p>
            <div className="flex flex-wrap items-center gap-5">
              {FOOTER_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`transition-colors hover:text-[#2563EB] dark:hover:text-blue-400 ${
                    activeView === item.id ? 'text-[#2563EB] dark:text-blue-400' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                |
              </span>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                Instagram
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Interactive Case Study & Viewport Modal (lazy-loaded on click) */}
      {selectedBuild && (
        <Suspense fallback={null}>
          <ProjectModal
            build={selectedBuild}
            onClose={() => setSelectedBuild(null)}
            onRequestSimilar={(title) => navigateTo('contact', title)}
          />
        </Suspense>
      )}

      {/* Floating AI Chatbox & WhatsApp Dock */}
      <FloatingAiChat
        open={chatOpen}
        onToggle={() => setChatOpen((prev) => !prev)}
        onClose={() => setChatOpen(false)}
      />
    </div>
  );
}
