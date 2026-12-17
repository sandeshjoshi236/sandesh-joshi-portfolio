import { useRef, useState, type ReactNode } from 'react';

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Crisp architectural surface card with restrained elevation on hover.
 */
export function Tilt3DCard({ children, className = '' }: SurfaceCardProps & { maxTilt?: number }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-xs transition-all duration-200 hover:border-zinc-300 hover:shadow-md dark:border-white/[0.08] dark:bg-[#0B0F17] dark:shadow-none dark:hover:border-white/20 ${className}`}
    >
      {children}
    </div>
  );
}

interface MagneticControlProps {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticControl({
  children,
  className = '',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  ariaLabel,
}: MagneticControlProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
    setOffset({ x: dx, y: dy });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={style}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
}
