import { useRef, useState } from 'react';
import { Box, Code2, Cpu, Globe, Layers, Terminal } from 'lucide-react';
import { PROFILE_PHOTO } from '../data/portfolioData';

const FLOATING_TECH = [
  { label: 'React', Icon: Code2, pos: '-top-4 -left-3 sm:-left-6', delay: '0s' },
  { label: 'Next.js', Icon: Globe, pos: 'top-8 -right-3 sm:-right-7', delay: '0.6s' },
  { label: 'Three.js', Icon: Box, pos: 'bottom-20 -left-4 sm:-left-8', delay: '1.2s' },
  { label: 'TypeScript', Icon: Terminal, pos: '-bottom-3 right-6', delay: '1.8s' },
  { label: 'Tailwind', Icon: Layers, pos: 'bottom-28 -right-4 sm:-right-7', delay: '2.4s' },
  { label: 'Node.js', Icon: Cpu, pos: '-top-5 right-10', delay: '3.0s' },
];

export function Portrait3DFrame() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-6">
      {/* Animated Electric Blue & Cyan Lighting Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.35), rgba(6, 182, 212, 0.16) 50%, transparent 72%)',
        }}
      />

      {/* Rotating Outer Orbital Light Ring */}
      <div
        aria-hidden="true"
        className="animate-spin-slow pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-cyan-400/20 sm:h-[400px] sm:w-[400px]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(6, 182, 212, 0.38) 65deg, transparent 130deg, rgba(37, 99, 235, 0.42) 245deg, transparent 320deg)',
          maskImage: 'radial-gradient(transparent 68%, black 69%)',
          WebkitMaskImage: 'radial-gradient(transparent 68%, black 69%)',
        }}
      />

      {/* 3D Perspective Tilt Portrait Container */}
      <div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 w-[285px] sm:w-[330px]"
      >
        {/* Back 3D Depth Plate */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-24px)' }}
          className="absolute -inset-3 rounded-3xl border border-blue-500/20 bg-blue-100/70 dark:border-blue-500/25 dark:bg-[#071126]/80"
        />

        {/* Main Glass Portrait Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-blue-500/25 bg-white p-2.5 shadow-2xl shadow-blue-900/15 dark:border-cyan-400/35 dark:bg-[#0A1328] dark:shadow-blue-950/60">
          {/* Interactive specular light reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
            style={{
              background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(34, 211, 238, 0.18), transparent 70%)`,
            }}
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-slate-200 bg-[#050914] dark:border-white/10">
            <img
              src={PROFILE_PHOTO}
              alt="Sandesh Joshi — Web Developer & Creative Designer"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_54%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509]/85 via-transparent to-[#06B6D4]/10"
            />
            <div className="absolute right-0 bottom-0 left-0 p-4">
              <p className="font-mono text-[11px] text-cyan-300">Sandesh Joshi</p>
              <p className="font-display text-sm font-semibold text-white">
                Web Developer &amp; Creative Designer
              </p>
            </div>
          </div>
        </div>

        {/* Floating Technology Icon Badges */}
        {FLOATING_TECH.map(({ label, Icon, pos, delay }) => (
          <div
            key={label}
            style={{ animationDelay: delay, transform: 'translateZ(30px)' }}
            className={`animate-float-gentle pointer-events-none absolute z-30 flex items-center gap-1.5 rounded-xl border border-blue-500/25 bg-white/95 px-2.5 py-1.5 shadow-lg shadow-slate-300/60 dark:border-cyan-400/30 dark:bg-[#081226]/95 dark:shadow-blue-950/50 ${pos}`}
          >
            <Icon className="h-3.5 w-3.5 text-[#2563EB] dark:text-cyan-400" />
            <span className="font-mono text-[11px] font-medium text-slate-800 dark:text-slate-100 whitespace-nowrap">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
