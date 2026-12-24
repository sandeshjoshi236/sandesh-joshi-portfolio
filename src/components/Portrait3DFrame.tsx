import { useRef, useState } from 'react';
import { PROFILE_PHOTO } from '../data/portfolioData';

export function Portrait3DFrame() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[390px] items-center justify-center py-4">
      {/* Subtle Architectural Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-50 dark:opacity-65"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.14), transparent 70%)',
        }}
      />

      {/* Editorial 3D Perspective Portrait Container */}
      <div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.active
            ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 w-full max-w-[340px]"
      >
        {/* Subtle Offset Depth Plate */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-18px)' }}
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-zinc-200 bg-zinc-100/80 dark:border-white/[0.08] dark:bg-white/[0.03]"
        />

        {/* Crisp Architectural Photo Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-2 shadow-xl shadow-zinc-900/5 dark:border-white/15 dark:bg-[#0D121D] dark:shadow-black/50">
          {/* Subtle glass specular reflection on pointer hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.14), transparent 70%)`,
            }}
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900">
            <picture>
              <source
                type="image/avif"
                srcSet="/images/sandesh_portrait_sm.avif 400w, /images/sandesh_portrait.avif 600w"
                sizes="(max-width: 640px) 340px, 340px"
              />
              <source
                type="image/webp"
                srcSet="/images/sandesh_portrait_sm.webp 400w, /images/sandesh_portrait.webp 600w"
                sizes="(max-width: 640px) 340px, 340px"
              />
              <img
                src={PROFILE_PHOTO}
                alt="Sandesh Joshi — Web Developer & Creative Designer"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                width={440}
                height={550}
                className="h-full w-full object-cover object-top"
              />
            </picture>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
            />
            <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between p-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">Sandesh Joshi</p>
                <p className="text-xs text-zinc-300">Based in Nepal</p>
              </div>
              <span className="font-mono text-[11px] text-zinc-300">2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
