/** Ornements art déco Hextech : coins, séparateurs, fond géométrique. */

export function Corners({ className = '', size = 18 }: { className?: string; size?: number }) {
  const corner = (rot: number, pos: string) => (
    <svg
      key={pos}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      className={`pointer-events-none absolute ${pos}`}
      style={{ transform: `rotate(${rot}deg)` }}
      aria-hidden
    >
      <path d="M1 19V1h18" fill="none" stroke="rgb(var(--gold-3))" strokeWidth="1.5" />
      <path d="M5 19V5h14" fill="none" stroke="rgb(var(--gold-4))" strokeWidth="1" />
      <rect x="0" y="0" width="4" height="4" fill="rgb(var(--gold-2))" />
    </svg>
  );
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {corner(0, '-left-px -top-px')}
      {corner(90, '-right-px -top-px')}
      {corner(180, '-bottom-px -right-px')}
      {corner(270, '-bottom-px -left-px')}
    </div>
  );
}

export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-3 sm:w-28" />
      <svg width="34" height="14" viewBox="0 0 34 14">
        <path d="M0 7h9M25 7h9" stroke="rgb(var(--gold-3))" />
        <path d="M17 0l7 7-7 7-7-7z" fill="none" stroke="rgb(var(--gold-3))" />
        <path d="M17 3.5l3.5 3.5L17 10.5 13.5 7z" fill="rgb(var(--magic))" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-3 sm:w-28" />
    </div>
  );
}

/** Grandes rosaces géométriques qui tournent lentement derrière le contenu. */
export function GeoBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <svg className="hx-spin-slow absolute -right-[18vmax] -top-[18vmax] h-[60vmax] w-[60vmax] opacity-[0.07]" viewBox="0 0 200 200">
        <g fill="none" stroke="rgb(var(--gold-3))" strokeWidth="0.4">
          <circle cx="100" cy="100" r="98" />
          <circle cx="100" cy="100" r="80" strokeDasharray="2 3" />
          <path d="M100 4 183 52v96l-83 48-83-48V52z" />
          <path d="M100 24 166 62v76l-66 38-66-38V62z" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1="100" y1="100" x2={100 + 98 * Math.cos((i * Math.PI) / 6)} y2={100 + 98 * Math.sin((i * Math.PI) / 6)} />
          ))}
        </g>
      </svg>
      <svg className="hx-spin-rev absolute -bottom-[22vmax] -left-[22vmax] h-[64vmax] w-[64vmax] opacity-[0.06]" viewBox="0 0 200 200">
        <g fill="none" stroke="rgb(var(--magic))" strokeWidth="0.4">
          <circle cx="100" cy="100" r="96" />
          <circle cx="100" cy="100" r="70" />
          <path d="M100 4l96 96-96 96-96-96z" />
          <path d="M100 30l70 70-70 70-70-70z" />
          <circle cx="100" cy="100" r="40" strokeDasharray="1 4" />
        </g>
      </svg>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-3/50 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--gold-3)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--gold-3)) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />
    </div>
  );
}
