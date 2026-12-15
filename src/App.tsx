import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Facebook,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { Header } from './components/Header';
import {
  MagneticControl,
  MouseGlowBackdrop,
  Tilt3DCard,
} from './components/InteractivePrimitives';
import {
  ProcessSection,
  ProjectsSection,
  ServicesSection,
} from './components/PortfolioSections';
import { Portrait3DFrame } from './components/Portrait3DFrame';
import { ProjectModal } from './components/ProjectModal';
import { ThreeSpaceCanvas } from './components/ThreeSpaceCanvas';
import {
  CONTACT_INFO,
  PORTFOLIO_BUILDS,
  SKILLS_LIST,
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
  'Gym / Saloon / Computer Institute Portal',
];

const THEME_STORAGE_KEY = 'sandesh_theme_v1';
const INQUIRY_STORAGE_KEY = 'sandesh_3d_inquiries_v1';
const SOCIALS_STORAGE_KEY = 'sandesh_social_links_v1';
const REPOS_STORAGE_KEY = 'sandesh_project_repos_v1';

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

  // Social links (pre-populated with verified Instagram & Facebook; GitHub remains editable)
  const [githubUrl, setGithubUrl] = useState(CONTACT_INFO.githubUrl);
  const [instagramUrl, setInstagramUrl] = useState(CONTACT_INFO.instagramUrl);
  const [facebookUrl, setFacebookUrl] = useState(CONTACT_INFO.facebookUrl);
  const [editingGithub, setEditingGithub] = useState(false);
  const [githubDraft, setGithubDraft] = useState('');

  // Editable source code URLs per project
  const [repoOverrides, setRepoOverrides] = useState<Record<string, string>>({});
  const [editingRepoId, setEditingRepoId] = useState<string | null>(null);
  const [repoDraft, setRepoDraft] = useState('');

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Sync light/dark class on <html>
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

      const rawSocials = localStorage.getItem(SOCIALS_STORAGE_KEY);
      if (rawSocials) {
        const parsed = JSON.parse(rawSocials) as {
          github?: string;
          instagram?: string;
          facebook?: string;
        };
        if (parsed.github) setGithubUrl(parsed.github);
        if (parsed.instagram) setInstagramUrl(parsed.instagram);
        if (parsed.facebook) setFacebookUrl(parsed.facebook);
      }

      const rawRepos = localStorage.getItem(REPOS_STORAGE_KEY);
      if (rawRepos) {
        const parsed = JSON.parse(rawRepos) as Record<string, string>;
        if (parsed && typeof parsed === 'object') setRepoOverrides(parsed);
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

  const handleSaveGithub = () => {
    const cleaned = githubDraft.trim();
    if (!cleaned) {
      setEditingGithub(false);
      return;
    }
    const normalized = cleaned.startsWith('http') ? cleaned : `https://${cleaned}`;
    setGithubUrl(normalized);
    setEditingGithub(false);
    setGithubDraft('');

    try {
      localStorage.setItem(
        SOCIALS_STORAGE_KEY,
        JSON.stringify({ github: normalized, instagram: instagramUrl, facebook: facebookUrl }),
      );
    } catch {
      // Ignore
    }
  };

  const handleSaveRepoUrl = (projectId: string) => {
    const cleaned = repoDraft.trim();
    if (!cleaned) {
      setEditingRepoId(null);
      return;
    }
    const normalized = cleaned.startsWith('http') ? cleaned : `https://${cleaned}`;
    const next = { ...repoOverrides, [projectId]: normalized };
    setRepoOverrides(next);
    setEditingRepoId(null);
    setRepoDraft('');

    try {
      localStorage.setItem(REPOS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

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
      `Thank you, ${entry.name}. Your ${entry.projectType} inquiry has been saved. You can also message directly on WhatsApp or email ${CONTACT_INFO.email}.`,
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
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#F4F7FC] text-slate-900 transition-colors duration-200 dark:bg-[#030509] dark:text-[#F8FAFC]">
        {/* Three.js Interactive 3D Floating Background */}
        <ThreeSpaceCanvas theme={theme} />

        {/* Smooth Pointer-Follow Blue & Cyan Glow */}
        <MouseGlowBackdrop />

        <div className="relative z-20 flex flex-1 flex-col">
          <Header
            activeView={activeView}
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            onNavigate={(t) => navigateTo(t)}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              {activeView === 'home' ? (
                <motion.div
                  key="home-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {/* 1. HERO SECTION */}
                  <section
                    id="home"
                    className="mx-auto max-w-[1200px] px-5 pt-10 pb-20 sm:px-8 lg:pt-16 lg:pb-24"
                  >
                    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-6">
                        <p className="mb-3 font-mono text-xs tracking-wide text-[#2563EB] dark:text-cyan-400">
                          Web Developer &amp; Creative Designer
                        </p>

                        <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.04] font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                          Hey, I&apos;m Sandesh Joshi.
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                          I create modern websites and interactive digital experiences for
                          businesses.
                        </p>

                        {/* Magnetic CTA Buttons */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                          <MagneticControl
                            onClick={() => scrollHomeSection('projects')}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 dark:shadow-blue-950/50 transition-opacity hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                          >
                            <span>View Projects</span>
                            <ArrowRight className="h-4 w-4" />
                          </MagneticControl>

                          <MagneticControl
                            onClick={() => scrollHomeSection('contact')}
                            className="inline-flex items-center gap-2 rounded-xl border border-blue-500/35 bg-white px-6 py-3.5 text-sm font-semibold text-[#2563EB] transition-colors hover:border-blue-600 hover:bg-blue-50 dark:border-cyan-400/35 dark:bg-[#081226]/90 dark:text-cyan-200 dark:hover:border-cyan-300 dark:hover:bg-[#0C1B38] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                          >
                            <span>Hire Me</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </MagneticControl>
                        </div>

                        {/* Direct WhatsApp, Email, Instagram & Facebook */}
                        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-cyan-400/15 dark:text-slate-400">
                          <a
                            href={CONTACT_INFO.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-300 dark:hover:text-emerald-200"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                          </a>
                          <span aria-hidden="true">·</span>
                          <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="inline-flex items-center gap-1.5 font-mono text-[#2563EB] hover:underline dark:text-cyan-300"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{CONTACT_INFO.email}</span>
                          </a>
                          <span aria-hidden="true">·</span>
                          <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-cyan-300"
                          >
                            <Instagram className="h-3.5 w-3.5" />
                            <span>Instagram</span>
                          </a>
                          <span aria-hidden="true">·</span>
                          <a
                            href={facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-cyan-300"
                          >
                            <Facebook className="h-3.5 w-3.5" />
                            <span>Facebook</span>
                          </a>
                        </div>
                      </div>

                      {/* Right Column: Animated 3D Profile Frame */}
                      <div className="lg:col-span-6">
                        <Portrait3DFrame />
                      </div>
                    </div>
                  </section>

                  {/* 2. ABOUT ME SECTION (Inside Home) */}
                  <section
                    id="about"
                    className="mx-auto max-w-[1200px] border-t border-slate-200 px-5 py-20 dark:border-cyan-400/15 sm:px-8 lg:py-24"
                  >
                    <div className="mb-10">
                      <p className="mb-2 font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                        01. About Me
                      </p>
                      <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
                        Engineering clean, fast, interactive web platforms built for conversion.
                      </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-12">
                      <Tilt3DCard className="p-7 md:col-span-7">
                        <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                          Designing Digital Flagships That Work Hard for Businesses
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                          I&apos;m Sandesh Joshi, a Web Developer and Creative Designer based in
                          Nepal. I combine modern React and Next.js engineering with intentional
                          interface design to build websites that look sharp, load fast, and help
                          businesses capture real customer inquiries.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                          Whether it&apos;s a specialized collector marketplace, a fitness club
                          booking site, a grooming &amp; makeup studio, a computer institute portal,
                          or a gaming community hub, every interface is crafted around clear user
                          journeys and maintainable TypeScript architecture.
                        </p>
                      </Tilt3DCard>

                      <div className="grid gap-6 md:col-span-5">
                        <Tilt3DCard className="p-6">
                          <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                            Core Focus
                          </p>
                          <h3 className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">
                            Interactive UI &amp; Full-Stack Execution
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                            Responsive layouts across mobile and desktop, 3D perspective polish,
                            clean APIs, and production Vercel deployments.
                          </p>
                        </Tilt3DCard>

                        <Tilt3DCard className="p-6">
                          <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                            Direct Contact
                          </p>
                          <div className="mt-3 flex flex-col gap-2.5 text-sm">
                            <a
                              href={CONTACT_INFO.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-50/70 px-3.5 py-2.5 font-mono text-xs text-emerald-700 transition-colors hover:border-emerald-500 dark:border-emerald-400/25 dark:bg-[#060C1A] dark:text-emerald-300 dark:hover:border-emerald-400"
                            >
                              <span>WhatsApp {CONTACT_INFO.whatsappDisplay}</span>
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={`mailto:${CONTACT_INFO.email}`}
                              className="inline-flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-[#2563EB] transition-colors hover:border-blue-500 dark:border-cyan-400/20 dark:bg-[#060C1A] dark:text-cyan-200 dark:hover:border-cyan-400"
                            >
                              <span>{CONTACT_INFO.email}</span>
                              <Mail className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </Tilt3DCard>
                      </div>
                    </div>
                  </section>

                  {/* 3. SKILLS SECTION (Inside Home) */}
                  <section
                    id="skills"
                    className="mx-auto max-w-[1200px] border-t border-slate-200 px-5 py-20 dark:border-cyan-400/15 sm:px-8 lg:py-24"
                  >
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <p className="mb-2 font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                          02. Skills
                        </p>
                        <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
                          Modern frontend, 3D graphics, and full-stack tooling.
                        </h2>
                      </div>
                      <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
                        Focused on React, TypeScript, Tailwind CSS, Framer Motion, Three.js, and
                        production cloud workflows.
                      </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                      {(['Frontend & 3D', 'Styling & Motion', 'Backend & Cloud'] as const).map(
                        (category) => {
                          const groupSkills = SKILLS_LIST.filter((s) => s.category === category);
                          return (
                            <Tilt3DCard key={category} className="p-6" maxTilt={5}>
                              <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-cyan-400/15">
                                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                                  {category}
                                </h3>
                                <Code2 className="h-4 w-4 text-[#2563EB] dark:text-cyan-400" />
                              </div>

                              <div className="space-y-5">
                                {groupSkills.map((skill) => (
                                  <div key={skill.name}>
                                    <div className="flex items-baseline justify-between gap-2 text-sm">
                                      <span className="font-medium text-slate-900 dark:text-slate-100">
                                        {skill.name}
                                      </span>
                                      <span className="font-mono text-xs tabular-nums text-[#2563EB] dark:text-cyan-300">
                                        {skill.level}%
                                      </span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                      {skill.note}
                                    </p>
                                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                                      <motion.div
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: skill.level / 100 }}
                                        viewport={{ once: true, amount: 0.4 }}
                                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                                        style={{ transformOrigin: 'left' }}
                                        className="h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] dark:to-[#22D3EE]"
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </Tilt3DCard>
                          );
                        },
                      )}
                    </div>
                  </section>

                  {/* 4. PROJECTS SECTION (Also shown on Home + has dedicated view) */}
                  <ProjectsSection
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                    builds={filteredBuilds}
                    repoOverrides={repoOverrides}
                    editingRepoId={editingRepoId}
                    repoDraft={repoDraft}
                    onStartEditRepo={(id) => {
                      setEditingRepoId(id);
                      setRepoDraft('');
                    }}
                    onCancelEditRepo={() => setEditingRepoId(null)}
                    onRepoDraftChange={setRepoDraft}
                    onSaveRepoUrl={handleSaveRepoUrl}
                    onSelectBuild={setSelectedBuild}
                    onOpenDedicated={() => navigateTo('projects')}
                  />

                  {/* 5. SERVICES SECTION (Also shown on Home + has dedicated view) */}
                  <ServicesSection
                    onRequestService={(title) => navigateTo('contact', title)}
                    onOpenDedicated={() => navigateTo('services')}
                  />

                  {/* 6. MY PROCESS SECTION (Also shown on Home + has dedicated view) */}
                  <ProcessSection
                    activeStep={activeProcessStep}
                    onSelectStep={setActiveProcessStep}
                    onOpenDedicated={() => navigateTo('process')}
                  />

                  {/* 7. CONTACT SECTION (Inside Home) */}
                  <section
                    id="contact"
                    className="mx-auto max-w-[1200px] border-t border-slate-200 px-5 py-20 dark:border-cyan-400/15 sm:px-8 lg:py-24"
                  >
                    <div className="grid gap-10 lg:grid-cols-12">
                      {/* Direct Channels & Social Links */}
                      <div className="space-y-6 lg:col-span-5">
                        <div>
                          <p className="mb-2 font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                            06. Contact
                          </p>
                          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
                            Let&apos;s build your next digital experience.
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            Reach out directly via WhatsApp, email, Instagram, or Facebook, or send
                            your project requirements using the form.
                          </p>
                        </div>

                        <Tilt3DCard className="space-y-4 p-6">
                          <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                            <MapPin className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-cyan-400" />
                            <span>Nepal · Available Worldwide</span>
                          </div>

                          <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                            <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-cyan-400" />
                            <a
                              href={`mailto:${CONTACT_INFO.email}`}
                              className="transition-colors hover:text-[#2563EB] dark:hover:text-cyan-300"
                            >
                              {CONTACT_INFO.email}
                            </a>
                          </div>

                          <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <a
                              href={CONTACT_INFO.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono transition-colors hover:text-emerald-600 dark:hover:text-emerald-300"
                            >
                              {CONTACT_INFO.whatsappDisplay}
                            </a>
                          </div>

                          {/* Social Action Row: WhatsApp, Email, Instagram, Facebook, GitHub */}
                          <div className="border-t border-slate-200 pt-4 dark:border-cyan-400/15">
                            <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                              Direct Channels &amp; Social Profiles
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <a
                                href={CONTACT_INFO.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20 whitespace-nowrap shrink-0"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>WhatsApp</span>
                              </a>

                              <a
                                href={`mailto:${CONTACT_INFO.email}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-50 px-3 py-2 text-xs font-medium text-[#2563EB] hover:bg-blue-100 dark:border-cyan-400/30 dark:bg-blue-500/10 dark:text-cyan-200 dark:hover:bg-blue-500/20 whitespace-nowrap shrink-0"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                <span>Email</span>
                              </a>

                              <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-pink-500/30 bg-pink-50 px-3 py-2 text-xs font-medium text-pink-700 hover:bg-pink-100 dark:border-pink-400/30 dark:bg-pink-500/10 dark:text-pink-200 dark:hover:bg-pink-500/20 whitespace-nowrap shrink-0"
                              >
                                <Instagram className="h-3.5 w-3.5" />
                                <span>Instagram</span>
                              </a>

                              <a
                                href={facebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700 hover:bg-indigo-100 dark:border-blue-400/30 dark:bg-blue-600/15 dark:text-blue-200 dark:hover:bg-blue-600/25 whitespace-nowrap shrink-0"
                              >
                                <Facebook className="h-3.5 w-3.5" />
                                <span>Facebook</span>
                              </a>

                              {githubUrl ? (
                                <a
                                  href={githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 hover:border-blue-500 dark:border-white/15 dark:bg-[#060C1A] dark:text-white dark:hover:border-cyan-400 whitespace-nowrap shrink-0"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingGithub(true);
                                    setGithubDraft('');
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:border-blue-500 hover:text-slate-950 dark:border-white/15 dark:bg-[#060C1A] dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-white whitespace-nowrap shrink-0"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  <span>Link GitHub</span>
                                </button>
                              )}
                            </div>

                            {editingGithub && (
                              <div className="mt-3 flex items-center gap-2">
                                <input
                                  type="url"
                                  value={githubDraft}
                                  onChange={(e) => setGithubDraft(e.target.value)}
                                  placeholder="https://github.com/your-handle"
                                  aria-label="Enter your GitHub URL"
                                  className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-400/30 dark:bg-[#040812] dark:text-white dark:focus:border-cyan-400"
                                />
                                <button
                                  type="button"
                                  onClick={handleSaveGithub}
                                  className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                                >
                                  Save
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingGithub(false)}
                                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-950 dark:border-white/15 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
                                >
                                  Cancel
                                </button>
                              </div>
                            )}
                          </div>
                        </Tilt3DCard>

                        {savedInquiries.length > 0 && (
                          <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-xs dark:border-cyan-400/15 dark:bg-[#081020]/90">
                            <div className="mb-3 flex items-center justify-between">
                              <p className="text-xs font-semibold text-slate-950 dark:text-white">
                                Recent Inquiries
                              </p>
                              <button
                                type="button"
                                onClick={handleClearInquiries}
                                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Clear</span>
                              </button>
                            </div>
                            <div className="space-y-2">
                              {savedInquiries.map((inq) => (
                                <div
                                  key={inq.id}
                                  className="border-t border-slate-200 pt-2 text-xs first:border-none first:pt-0 dark:border-white/10"
                                >
                                  <p className="font-medium text-[#2563EB] dark:text-cyan-200">
                                    {inq.projectType}
                                  </p>
                                  <p className="truncate text-slate-500 dark:text-slate-400">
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
                        <Tilt3DCard className="p-6 sm:p-8" maxTilt={3}>
                          <form onSubmit={handleInquirySubmit} noValidate>
                            <div className="grid gap-5 sm:grid-cols-2">
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-200">
                                Name
                                <input
                                  ref={nameInputRef}
                                  type="text"
                                  value={name}
                                  onChange={(e) => setName(e.target.value)}
                                  placeholder="Your full name"
                                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-400/20 dark:bg-[#040812] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                                />
                              </label>

                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-200">
                                Email
                                <input
                                  type="email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="you@domain.com"
                                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-400/20 dark:bg-[#040812] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                                />
                              </label>
                            </div>

                            <div className="mt-5">
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-200">
                                Project Type
                                <select
                                  value={projectType}
                                  onChange={(e) => setProjectType(e.target.value)}
                                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-400/20 dark:bg-[#040812] dark:text-white dark:focus:border-cyan-400"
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
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-200">
                                Message
                                <textarea
                                  rows={5}
                                  value={message}
                                  onChange={(e) => setMessage(e.target.value)}
                                  placeholder="Tell me about your business, goals, and features you need..."
                                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none dark:border-cyan-400/20 dark:bg-[#040812] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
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
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                Or message directly on WhatsApp ({CONTACT_INFO.whatsappDisplay})
                              </span>
                              <MagneticControl
                                type="submit"
                                className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 dark:shadow-blue-950/50 transition-opacity hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                              >
                                Send Message
                              </MagneticControl>
                            </div>
                          </form>
                        </Tilt3DCard>
                      </div>
                    </div>
                  </section>
                </motion.div>
              ) : (
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activeView === 'projects' && (
                    <ProjectsSection
                      isDedicated
                      activeFilter={activeFilter}
                      onFilterChange={setActiveFilter}
                      builds={filteredBuilds}
                      repoOverrides={repoOverrides}
                      editingRepoId={editingRepoId}
                      repoDraft={repoDraft}
                      onStartEditRepo={(id) => {
                        setEditingRepoId(id);
                        setRepoDraft('');
                      }}
                      onCancelEditRepo={() => setEditingRepoId(null)}
                      onRepoDraftChange={setRepoDraft}
                      onSaveRepoUrl={handleSaveRepoUrl}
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

                  {/* Quick Switch Bar between Dedicated Sections & Contact */}
                  <div className="mx-auto max-w-[1200px] px-5 pb-14 sm:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-cyan-400/15">
                      <div className="flex flex-wrap items-center gap-2">
                        {DEDICATED_VIEWS.map((view) => (
                          <button
                            key={view}
                            type="button"
                            onClick={() => navigateTo(view)}
                            className={`rounded-lg border px-3.5 py-2 text-xs font-medium capitalize transition-colors ${
                              activeView === view
                                ? 'border-[#2563EB] bg-blue-50 text-[#2563EB] dark:border-cyan-400 dark:bg-[#0D1A36] dark:text-cyan-200'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-slate-950 dark:border-cyan-400/20 dark:bg-[#081020] dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-white'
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
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Quiet Footer */}
          <footer className="border-t border-slate-200 bg-white/95 py-8 transition-colors duration-200 dark:border-cyan-400/15 dark:bg-[#030509]">
            <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:px-8">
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
                    className={`transition-colors hover:text-[#2563EB] dark:hover:text-cyan-300 ${
                      activeView === item.id ? 'text-[#2563EB] dark:text-cyan-300' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  |
                </span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="transition-colors hover:text-pink-600 dark:hover:text-pink-300"
                >
                  Instagram
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="transition-colors hover:text-[#2563EB] dark:hover:text-blue-300"
                >
                  Facebook
                </a>
              </div>
            </div>
          </footer>
        </div>

        {/* Interactive Case Study & Viewport Modal */}
        <ProjectModal
          build={selectedBuild}
          onClose={() => setSelectedBuild(null)}
          onRequestSimilar={(title) => navigateTo('contact', title)}
        />

        {/* Floating WhatsApp Button */}
        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp at ${CONTACT_INFO.whatsappDisplay}`}
          className="fixed right-5 bottom-5 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white shadow-lg shadow-emerald-950/40 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-500 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </MotionConfig>
  );
}
