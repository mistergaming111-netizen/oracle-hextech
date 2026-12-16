interface Props {
  label?: string;
  className?: string;
}

/** Visuel de repli Hextech si une image Data Dragon ne charge pas. */
export function HexFallback({ label, className = '' }: Props) {
  const initials = (label ?? '?')
    .replace(/[^A-Za-zÀ-ÿ ]/g, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <svg viewBox="0 0 120 120" className={`h-full w-full ${className}`} role="img" aria-label={label ?? 'Image indisponible'} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="hxf-bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#0a323c" />
          <stop offset="100%" stopColor="#010a13" />
        </radialGradient>
        <linearGradient id="hxf-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0e6d2" />
          <stop offset="100%" stopColor="#785a28" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#hxf-bg)" />
      <g fill="none" stroke="#785a28" strokeWidth="1">
        <path d="M60 10 103 35v50L60 110 17 85V35z" />
        <path d="M60 22 93 41v38L60 98 27 79V41z" stroke="#c89b3c" opacity=".6" />
        <path d="M17 35 60 60 103 35M60 60v50" opacity=".35" />
      </g>
      <circle cx="60" cy="60" r="16" fill="#0ac8b9" opacity=".15" />
      <text x="60" y="67" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="20" fill="url(#hxf-gold)">
        {initials || '✦'}
      </text>
    </svg>
  );
}
