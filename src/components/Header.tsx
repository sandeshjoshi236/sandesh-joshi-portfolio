import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import type { DedicatedView, SectionId } from '../data/portfolioData';

interface HeaderProps {
  activeView: DedicatedView;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (target: SectionId) => void;
}

const DESKTOP_LINKS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
];

const MOBILE_LINKS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'My Process' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeView, theme, onToggleTheme, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (target: SectionId) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 transition-colors duration-200 dark:border-cyan-400/15 dark:bg-[#030509]/95">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display text-lg font-semibold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#22D3EE]"
        >
          Sandesh Joshi
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {DESKTOP_LINKS.map((link) => {
            const isDedicatedActive =
              (link.id === 'projects' || link.id === 'services' || link.id === 'process') &&
              activeView === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                aria-current={isDedicatedActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#22D3EE] ${
                  isDedicatedActive
                    ? 'text-[#2563EB] underline underline-offset-8 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-[#2563EB] hover:underline hover:underline-offset-8 dark:text-slate-300 dark:hover:text-cyan-300'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Contact CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-slate-950 dark:border-cyan-400/20 dark:bg-[#081020] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#22D3EE]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-blue-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#22D3EE]"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 md:hidden hover:bg-slate-100 dark:border-cyan-400/20 dark:text-white dark:hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden dark:border-cyan-400/15 dark:bg-[#060B16]">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {MOBILE_LINKS.map((link) => {
              const isActive =
                (link.id === 'projects' || link.id === 'services' || link.id === 'process') &&
                activeView === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-500/20 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#2563EB] dark:text-slate-200 dark:hover:bg-blue-500/15 dark:hover:text-cyan-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
