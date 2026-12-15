import { useState } from 'react';
import { CloudSun, Film, Grid, HardDrive, Layers } from 'lucide-react';

interface BuildVisualSlotProps {
  title: string;
  imageUrl?: string;
  svgVariant?: 'canvas' | 'storeit' | 'movee' | 'weather';
  className?: string;
}

export function BuildVisualSlot({
  title,
  imageUrl,
  svgVariant,
  className = '',
}: BuildVisualSlotProps) {
  const [hasError, setHasError] = useState(false);

  if (imageUrl && !hasError) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  if (svgVariant === 'canvas') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B1220] to-[#080C16] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(37, 99, 235, 0.35), transparent 55%), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 24px 24px, 24px 24px',
          }}
        />
        <div className="relative w-full max-w-[310px] rounded-xl border border-white/15 bg-[#121826]/95 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#E2E8F0]">
              <Grid className="h-4 w-4 text-[#3B82F6]" />
              <span>Pixel Perfect Canvas</span>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[#60A5FA]">1440 × 900</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 rounded-lg border border-dashed border-[#3B82F6]/60 bg-[#2563EB]/10 p-3">
              <p className="font-mono text-[10px] text-[#93C5FD]">Hero Frame</p>
              <p className="mt-1 text-xs font-medium text-white">8px Grid Snap</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A0F1A] p-3">
              <p className="font-mono text-[10px] text-[#94A3B8]">Layers</p>
              <p className="mt-1 font-mono text-xs font-medium tabular-nums text-white">12</p>
            </div>
            <div className="col-span-3 flex items-center justify-between rounded-lg bg-[#0A0F1A] px-3 py-2 text-[11px]">
              <span className="text-[#94A3B8]">Alignment Guides</span>
              <span className="font-mono text-[#34D399]">Pixel Locked</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (svgVariant === 'storeit') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B101B] to-[#090D15] p-6">
        <div className="relative w-full max-w-[310px] rounded-xl border border-white/12 bg-[#141C2B]/95 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F8FAFC]">
              <HardDrive className="h-4 w-4 text-[#3B82F6]" />
              <span>StoreIt Cloud Vault</span>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[#94A3B8]">
              14.2 / 20 GB
            </span>
          </div>
          <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[71%] rounded-full bg-[#2563EB]" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { name: 'Documents', size: '4.8 GB' },
              { name: 'Media Assets', size: '6.1 GB' },
              { name: 'Design Files', size: '2.4 GB' },
              { name: 'Archives', size: '0.9 GB' },
            ].map((bucket) => (
              <div
                key={bucket.name}
                className="rounded-lg border border-white/8 bg-[#0C111C] px-2.5 py-2"
              >
                <p className="text-[11px] text-[#94A3B8]">{bucket.name}</p>
                <p className="font-mono text-xs font-medium tabular-nums text-[#F8FAFC]">
                  {bucket.size}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (svgVariant === 'movee') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#131524] via-[#0C0E18] to-[#08090F] p-6">
        <div className="relative w-full max-w-[310px] rounded-xl border border-white/12 bg-[#151828]/95 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F8FAFC]">
              <Film className="h-4 w-4 text-[#3B82F6]" />
              <span>Movee Trending Feed</span>
            </div>
            <span className="font-mono text-[11px] text-[#94A3B8]">SSR</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { code: '01', genre: 'Sci-Fi', rating: '8.7' },
              { code: '02', genre: 'Thriller', rating: '8.4' },
              { code: '03', genre: 'Drama', rating: '8.1' },
            ].map((poster) => (
              <div
                key={poster.code}
                className="flex aspect-[3/4] flex-col justify-between rounded-lg border border-white/10 bg-[#0B0D14] p-2"
              >
                <span className="font-mono text-[10px] text-[#60A5FA]">#{poster.code}</span>
                <div>
                  <p className="text-[11px] font-medium text-[#F8FAFC]">{poster.genre}</p>
                  <p className="font-mono text-[10px] tabular-nums text-[#94A3B8]">
                    {poster.rating} IMDb
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (svgVariant === 'weather') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E192D] via-[#0B1220] to-[#090D16] p-6">
        <div className="relative w-full max-w-[310px] rounded-xl border border-white/12 bg-[#121B2E]/95 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F8FAFC]">
              <CloudSun className="h-4 w-4 text-[#60A5FA]" />
              <span>Kathmandu · Live</span>
            </div>
            <span className="font-mono text-lg font-semibold tabular-nums text-white">22°C</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            {[
              { label: 'Humidity', val: '54%' },
              { label: 'Wind', val: '11 km/h' },
              { label: 'UV Index', val: 'Moderate' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-[#0A101C] px-2 py-2.5">
                <p className="text-[10px] text-[#94A3B8]">{stat.label}</p>
                <p className="mt-1 font-mono text-xs font-medium tabular-nums text-white">
                  {stat.val}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#11141B] p-6 text-center">
      <Layers className="h-7 w-7 text-[#3B82F6]" />
      <p className="font-display text-sm font-medium text-[#E2E8F0]">{title}</p>
    </div>
  );
}
