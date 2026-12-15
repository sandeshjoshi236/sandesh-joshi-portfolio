import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Sparkles,
} from 'lucide-react';
import {
  PROCESS_STEPS,
  SERVICES_LIST,
  type BuildCategory,
  type PortfolioBuild,
} from '../data/portfolioData';
import { BuildVisualSlot } from './BuildVisualSlot';
import { MagneticControl, Tilt3DCard } from './InteractivePrimitives';

const FILTER_TABS: { key: BuildCategory; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'commerce-gaming', label: 'Marketplaces & Gaming' },
  { key: 'local-business', label: 'Local Businesses' },
  { key: 'education', label: 'Education' },
  { key: 'core-apps', label: 'Canvas & Apps' },
];

interface ProjectsSectionProps {
  activeFilter: BuildCategory;
  onFilterChange: (category: BuildCategory) => void;
  builds: PortfolioBuild[];
  repoOverrides: Record<string, string>;
  editingRepoId: string | null;
  repoDraft: string;
  onStartEditRepo: (id: string) => void;
  onCancelEditRepo: () => void;
  onRepoDraftChange: (value: string) => void;
  onSaveRepoUrl: (id: string) => void;
  onSelectBuild: (build: PortfolioBuild) => void;
  isDedicated?: boolean;
  onOpenDedicated?: () => void;
  onBackHome?: () => void;
}

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  builds,
  repoOverrides,
  editingRepoId,
  repoDraft,
  onStartEditRepo,
  onCancelEditRepo,
  onRepoDraftChange,
  onSaveRepoUrl,
  onSelectBuild,
  isDedicated = false,
  onOpenDedicated,
  onBackHome,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${
        isDedicated
          ? 'py-12 lg:py-16'
          : 'border-t border-slate-200 dark:border-cyan-400/15 py-20 lg:py-24'
      }`}
    >
      {isDedicated && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-slate-950 dark:border-cyan-400/20 dark:bg-[#081020] dark:text-cyan-200 dark:hover:border-cyan-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">03. Projects</p>
            {!isDedicated && onOpenDedicated && (
              <button
                type="button"
                onClick={onOpenDedicated}
                className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-cyan-300"
              >
                <span>Open Projects Section</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}
          </div>
          {isDedicated ? (
            <h1 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
              Selected websites &amp; interactive platforms.
            </h1>
          ) : (
            <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
              Selected websites &amp; interactive platforms.
            </h2>
          )}
        </div>

        {/* Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-cyan-400/15 dark:bg-[#081020] dark:shadow-none"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {builds.map((build) => {
          const isWide = activeFilter === 'all' && build.featuredSpan;
          const effectiveRepo = repoOverrides[build.id] || build.sourceCodeUrl;

          return (
            <div key={build.id} className={isWide ? 'md:col-span-2' : 'col-span-1'}>
              <Tilt3DCard className="flex h-full flex-col" maxTilt={5}>
                {/* Browser Preview Header */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[11px] font-mono text-slate-500 dark:border-cyan-400/15 dark:bg-[#060C1A] dark:text-slate-400">
                  <span className="flex min-w-0 items-center gap-1.5 truncate">
                    <Globe className="h-3 w-3 shrink-0 text-[#2563EB] dark:text-cyan-400" />
                    <span className="truncate">{build.previewDomain}</span>
                  </span>
                  <span className="shrink-0 text-[#2563EB] dark:text-cyan-300">{build.year}</span>
                </div>

                {/* Clickable Visual & Summary */}
                <button
                  type="button"
                  onClick={() => onSelectBuild(build)}
                  className="group flex flex-1 w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400"
                >
                  <div
                    className={`w-full overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-cyan-400/15 dark:bg-[#04070F] ${
                      isWide ? 'aspect-[16/9] md:aspect-[16/8]' : 'aspect-[4/3]'
                    }`}
                  >
                    <BuildVisualSlot
                      title={build.title}
                      imageUrl={build.imageUrl}
                      svgVariant={build.svgVariant}
                    />
                  </div>

                  <div className="flex-1 p-6 pb-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span>{build.industry}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#2563EB] dark:text-cyan-300">
                        {build.stack.join(' / ')}
                      </span>
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold text-slate-950 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-cyan-300">
                      {build.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {build.summary}
                    </p>
                  </div>
                </button>

                {/* Action Bar: Live Demo & Source Code */}
                <div className="border-t border-slate-200 px-6 py-4 dark:border-cyan-400/15">
                  {editingRepoId === build.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="url"
                        value={repoDraft}
                        onChange={(e) => onRepoDraftChange(e.target.value)}
                        placeholder="https://github.com/username/repo"
                        aria-label="Source code repository URL"
                        className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-cyan-400/30 dark:bg-[#040812] dark:text-white dark:focus:border-cyan-400"
                      />
                      <button
                        type="button"
                        onClick={() => onSaveRepoUrl(build.id)}
                        className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={onCancelEditRepo}
                        className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-950 dark:border-white/15 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {build.liveUrl ? (
                          <a
                            href={build.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectBuild(build)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {effectiveRepo ? (
                          <a
                            href={effectiveRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500 dark:border-cyan-400/25 dark:bg-[#060C1A] dark:text-cyan-200 dark:hover:border-cyan-400 whitespace-nowrap shrink-0"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Source Code</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onStartEditRepo(build.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-400 hover:text-slate-950 dark:border-white/15 dark:bg-[#060C1A] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white whitespace-nowrap shrink-0"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Add Repo URL</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectBuild(build)}
                        className="text-xs font-medium text-[#2563EB] transition-colors hover:underline dark:text-cyan-300 dark:hover:text-white whitespace-nowrap shrink-0"
                      >
                        Interactive Preview
                      </button>
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
  isDedicated?: boolean;
  onOpenDedicated?: () => void;
  onBackHome?: () => void;
}

export function ServicesSection({
  onRequestService,
  isDedicated = false,
  onOpenDedicated,
  onBackHome,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${
        isDedicated
          ? 'py-12 lg:py-16'
          : 'border-t border-slate-200 dark:border-cyan-400/15 py-20 lg:py-24'
      }`}
    >
      {isDedicated && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-slate-950 dark:border-cyan-400/20 dark:bg-[#081020] dark:text-cyan-200 dark:hover:border-cyan-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">04. Services</p>
            {!isDedicated && onOpenDedicated && (
              <button
                type="button"
                onClick={onOpenDedicated}
                className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-cyan-300"
              >
                <span>Open Services Section</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}
          </div>
          {isDedicated ? (
            <h1 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
              Tailored web development services for growing brands.
            </h1>
          ) : (
            <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
              Tailored web development services for growing brands.
            </h2>
          )}
        </div>

        <MagneticControl
          onClick={() => onRequestService(SERVICES_LIST[0].title)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-blue-500/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#2563EB] transition-colors hover:border-blue-600 dark:border-cyan-400/30 dark:bg-[#081226] dark:text-cyan-200 dark:hover:border-cyan-400 whitespace-nowrap shrink-0 sm:self-auto"
        >
          <span>Discuss a Project</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </MagneticControl>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        {SERVICES_LIST.map((service, idx) => (
          <div key={service.number} className={idx < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
            <Tilt3DCard className="flex h-full flex-col justify-between p-6">
              <div>
                <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                  {service.number}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-cyan-400/15 dark:text-slate-400">
                <span className="truncate">{service.deliverables.join(' · ')}</span>
                <button
                  type="button"
                  onClick={() => onRequestService(service.title)}
                  className="ml-3 shrink-0 font-medium text-[#2563EB] hover:underline dark:text-cyan-300 whitespace-nowrap"
                >
                  Request
                </button>
              </div>
            </Tilt3DCard>
          </div>
        ))}
      </div>
    </section>
  );
}

interface ProcessSectionProps {
  activeStep: number;
  onSelectStep: (idx: number) => void;
  isDedicated?: boolean;
  onOpenDedicated?: () => void;
  onBackHome?: () => void;
}

export function ProcessSection({
  activeStep,
  onSelectStep,
  isDedicated = false,
  onOpenDedicated,
  onBackHome,
}: ProcessSectionProps) {
  return (
    <section
      id="process"
      className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${
        isDedicated
          ? 'py-12 lg:py-16'
          : 'border-t border-slate-200 dark:border-cyan-400/15 py-20 lg:py-24'
      }`}
    >
      {isDedicated && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-slate-950 dark:border-cyan-400/20 dark:bg-[#081020] dark:text-cyan-200 dark:hover:border-cyan-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      <div className="mb-10">
        <div className="mb-2 flex items-center gap-3">
          <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">05. My Process</p>
          {!isDedicated && onOpenDedicated && (
            <button
              type="button"
              onClick={onOpenDedicated}
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <span>Open Process Section</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          )}
        </div>
        {isDedicated ? (
          <h1 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
            Clear workflow from concept to live launch.
          </h1>
        ) : (
          <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white [text-wrap:balance] sm:text-4xl">
            Clear workflow from concept to live launch.
          </h2>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {PROCESS_STEPS.map((item, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`rounded-2xl border p-5 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#2563EB] bg-blue-50/90 shadow-lg shadow-blue-900/10 dark:border-cyan-400/60 dark:bg-[#0D1A36]/90 dark:shadow-blue-950/50'
                    : 'border-slate-200 bg-white/90 hover:border-blue-400/50 dark:border-cyan-400/15 dark:bg-[#081020]/80 dark:hover:border-cyan-400/35'
                }`}
              >
                <p className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                  Step {item.step}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
              </button>
            );
          })}
        </div>

        <Tilt3DCard className="p-7 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#2563EB] dark:text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Stage {PROCESS_STEPS[activeStep].step} Breakdown</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950 dark:text-white">
            {PROCESS_STEPS[activeStep].title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {PROCESS_STEPS[activeStep].summary}
          </p>

          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-cyan-400/15">
            <p className="mb-3 text-xs font-semibold text-slate-950 dark:text-white">
              Key Deliverables
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-cyan-100">
              {PROCESS_STEPS[activeStep].outputs.map((out, i) => (
                <li key={out} className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[#2563EB] dark:text-cyan-400">
                    0{i + 1}.
                  </span>
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
}
