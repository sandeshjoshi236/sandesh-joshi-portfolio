import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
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
  { key: 'local-business', label: 'Local Businesses' },
  { key: 'commerce-gaming', label: 'Marketplaces & Gaming' },
  { key: 'design-canvas', label: 'Design & Canvas' },
];

interface ProjectsSectionProps {
  activeFilter: BuildCategory;
  onFilterChange: (category: BuildCategory) => void;
  builds: PortfolioBuild[];
  onSelectBuild: (build: PortfolioBuild) => void;
  isDedicated?: boolean;
  onOpenDedicated?: () => void;
  onBackHome?: () => void;
}

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  builds,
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
          : 'border-t border-zinc-200 dark:border-white/[0.08] py-20 lg:py-24'
      }`}
    >
      {isDedicated && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="mb-8 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-[#0B0F17] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      {/* Centered Editorial Heading */}
      <div className="mb-12 flex flex-col items-center text-center">
        {isDedicated ? (
          <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Projects I&apos;ve <span className="text-[#2563EB] dark:text-blue-400">built.</span>
          </h1>
        ) : (
          <h2 className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Projects I&apos;ve <span className="text-[#2563EB] dark:text-blue-400">built.</span>
          </h2>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 shadow-xs dark:border-white/[0.08] dark:bg-[#0B0F17] dark:shadow-none"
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
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {!isDedicated && onOpenDedicated && (
            <button
              type="button"
              onClick={onOpenDedicated}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
            >
              <span>Projects Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2-Column Clean Editorial Project Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {builds.map((build, idx) => {
          const indexLabel = String(idx + 1).padStart(2, '0');

          return (
            <Tilt3DCard key={build.id} className="flex h-full flex-col p-6 sm:p-7">
              {/* Top Meta Row */}
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-medium tracking-wider text-[#2563EB] uppercase dark:text-blue-400">
                  {indexLabel} / {build.industry}
                </span>

                <a
                  href={build.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${build.title} live website`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Clean Unobstructed Project Visual */}
              <button
                type="button"
                onClick={() => onSelectBuild(build)}
                className="group block w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 text-left dark:border-white/[0.08] dark:bg-[#070A10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <BuildVisualSlot build={build} />
                </div>
              </button>

              {/* Title & Description */}
              <div className="mt-6 flex-1">
                <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {build.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {build.summary}
                </p>
              </div>

              {/* Minimal Bottom Row */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/90 pt-4 dark:border-white/[0.08]">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {build.stack.join(' · ')}
                </span>

                <div className="flex items-center gap-4 text-xs font-medium">
                  <a
                    href={build.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#2563EB] hover:underline dark:text-blue-400 whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectBuild(build)}
                    className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white whitespace-nowrap shrink-0"
                  >
                    Details
                  </button>

                  {build.sourceCodeUrl && (
                    <a
                      href={build.sourceCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </Tilt3DCard>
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
          : 'content-auto border-t border-zinc-200 dark:border-white/[0.08] py-20 lg:py-24'
      }`}
    >
      {isDedicated && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-[#0B0F17] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">Services</p>
            {!isDedicated && onOpenDedicated && (
              <button
                type="button"
                onClick={onOpenDedicated}
                className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-[#2563EB] dark:text-zinc-400 dark:hover:text-blue-400"
              >
                <span>Open Services</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}
          </div>
          {isDedicated ? (
            <h1 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
              How I can help with your website.
            </h1>
          ) : (
            <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
              How I can help with your website.
            </h2>
          )}
        </div>

        <MagneticControl
          onClick={() => onRequestService(SERVICES_LIST[0].title)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400 dark:border-white/10 dark:bg-[#0B0F17] dark:text-zinc-200 dark:hover:border-white/25 whitespace-nowrap shrink-0 sm:self-auto"
        >
          <span>Start a Project</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </MagneticControl>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        {SERVICES_LIST.map((service, idx) => (
          <div key={service.number} className={idx < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
            <Tilt3DCard className="flex h-full flex-col justify-between p-6">
              <div>
                <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
                  {service.number}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-zinc-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
                <span className="truncate">{service.deliverables.join(' · ')}</span>
                <button
                  type="button"
                  onClick={() => onRequestService(service.title)}
                  className="ml-3 shrink-0 font-medium text-[#2563EB] hover:underline dark:text-blue-400 whitespace-nowrap"
                >
                  Inquire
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
          : 'content-auto border-t border-zinc-200 dark:border-white/[0.08] py-20 lg:py-24'
      }`}
    >
      {isDedicated && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-[#0B0F17] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      )}

      <div className="mb-10">
        <div className="mb-2 flex items-center gap-3">
          <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">Process</p>
          {!isDedicated && onOpenDedicated && (
            <button
              type="button"
              onClick={onOpenDedicated}
              className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-[#2563EB] dark:text-zinc-400 dark:hover:text-blue-400"
            >
              <span>Open Process</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          )}
        </div>
        {isDedicated ? (
          <h1 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
            From brief to launch in four clear steps.
          </h1>
        ) : (
          <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance] sm:text-4xl">
            From brief to launch in four clear steps.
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
                    ? 'border-[#2563EB] bg-blue-50/70 dark:border-blue-500/60 dark:bg-[#0E1628]'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#0B0F17] dark:hover:border-white/20'
                }`}
              >
                <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
                  Step {item.step}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>
              </button>
            );
          })}
        </div>

        <Tilt3DCard className="p-7 lg:col-span-5">
          <p className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
            Stage {PROCESS_STEPS[activeStep].step}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-950 dark:text-white">
            {PROCESS_STEPS[activeStep].title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {PROCESS_STEPS[activeStep].summary}
          </p>

          <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-white/[0.08]">
            <p className="mb-3 text-xs font-semibold text-zinc-950 dark:text-white">
              Deliverables
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
              {PROCESS_STEPS[activeStep].outputs.map((out, i) => (
                <li key={out} className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
                    0{i + 1}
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
