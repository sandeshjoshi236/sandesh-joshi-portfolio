import { useEffect, useState } from 'react';
import { ExternalLink, Monitor, Smartphone, X } from 'lucide-react';
import type { PortfolioBuild } from '../data/portfolioData';
import { BuildVisualSlot } from './BuildVisualSlot';
import { InteractiveDemoPanel } from './InteractiveDemoPanel';

interface ProjectModalProps {
  build: PortfolioBuild | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({ build, onClose, onRequestSimilar }: ProjectModalProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewportMode('desktop');
  }, [build]);

  useEffect(() => {
    if (!build) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [build, onClose]);

  if (!build) return null;

  const externalSite = build.liveUrl ?? build.liveReference;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 dark:bg-[#020408]/88 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-cyan-400/25 dark:bg-[#081020]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/98 px-6 py-4 dark:border-cyan-400/15 dark:bg-[#081020]/98">
          <div className="min-w-0">
            <p className="truncate text-xs text-slate-500 dark:text-[#94A3B8]">
              {build.industry} · {build.year} · {build.stack.join(' / ')}
            </p>
            <h3
              id="modal-project-title"
              className="truncate font-display text-xl font-semibold text-slate-950 dark:text-white sm:text-2xl"
            >
              {build.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-[#141824]">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                aria-label="Desktop viewport preview"
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-[#2563EB] dark:text-white'
                    : 'text-slate-600 dark:text-[#94A3B8]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                aria-label="Mobile viewport preview"
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-[#2563EB] dark:text-white'
                    : 'text-slate-600 dark:text-[#94A3B8]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/12 dark:text-[#CBD5E1] dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Browser Preview Stage */}
        <div className="border-b border-slate-200 bg-slate-100 p-4 dark:border-white/10 dark:bg-[#07090E] sm:p-6">
          <div
            className={`mx-auto overflow-hidden rounded-xl border border-slate-200 bg-[#0A0D13] shadow-lg transition-all duration-200 dark:border-white/12 ${
              viewportMode === 'mobile' ? 'max-w-[360px]' : 'w-full'
            }`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121620] px-3.5 py-2 text-[11px] font-mono text-[#94A3B8]">
              <span className="truncate">{build.previewDomain}</span>
              <div className="flex items-center gap-3 shrink-0">
                <span>{viewportMode === 'mobile' ? '375px' : '1440px'}</span>
                {externalSite && (
                  <a
                    href={externalSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#60A5FA] hover:text-white"
                  >
                    <span>Open</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
            <div className={viewportMode === 'mobile' ? 'aspect-[4/5]' : 'aspect-[16/9]'}>
              <BuildVisualSlot
                title={build.title}
                imageUrl={build.imageUrl}
                svgVariant={build.svgVariant}
              />
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-slate-700 dark:text-[#CBD5E1]">
            {build.summary}
          </p>

          {/* Quantitative strip */}
          <div className="grid grid-cols-3 gap-4 border-y border-slate-200 py-4 dark:border-white/10">
            {build.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-950 dark:text-white sm:text-xl">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Problem & Architecture */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="mb-2 text-sm font-semibold text-slate-950 dark:text-white">
                Challenge
              </h4>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A8B8]">
                {build.problem}
              </p>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold text-slate-950 dark:text-white">
                Architecture
              </h4>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A8B8]">
                {build.architecture}
              </p>
            </div>
          </div>

          {/* Key Highlights */}
          <div>
            <h4 className="mb-2.5 text-sm font-semibold text-slate-950 dark:text-white">
              Key Engineering Modules
            </h4>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-[#CBD5E1]">
              {build.highlights.map((item, index) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                    0{index + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Interactive Preview */}
          <InteractiveDemoPanel demoKey={build.demoKey} />

          {/* Modal Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-white/10">
            {externalSite ? (
              <a
                href={externalSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-[#60A5FA]"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                Ready to customize for your brand, domain, and workflow
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                onRequestSimilar(build.title);
                onClose();
              }}
              className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Build a Similar Platform
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
