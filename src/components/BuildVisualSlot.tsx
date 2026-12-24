import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import type { PortfolioBuild } from '../data/portfolioData';

interface BuildVisualSlotProps {
  build: PortfolioBuild;
  className?: string;
  priority?: boolean;
}

export function BuildVisualSlot({
  build,
  className = '',
  priority = false,
}: BuildVisualSlotProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [build.imageUrl]);

  if (build.imageUrl && !hasError) {
    return (
      <img
        ref={imgRef}
        src={build.imageUrl}
        alt={build.title}
        width={800}
        height={600}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.03] ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center dark:bg-[#0E1420]">
      <Layers className="h-7 w-7 text-[#2563EB] dark:text-cyan-400" />
      <p className="font-display text-sm font-medium text-slate-700 dark:text-slate-200">
        {build.title}
      </p>
    </div>
  );
}
