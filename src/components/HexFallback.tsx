import { L } from '../lib/i18n';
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
    <svg viewBox="0 0 120 120" className={`h-full w-full ${className}`} role="img" aria-label={label ?? L('Image indisponible', 'Image unavailable')} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="hxf-bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="rgb(var(--void-teal))" />
          <stop offset="100%" stopColor="rgb(var(--void))" />
        </radialGradient>
        <linearGradient id="hxf-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(var(--gold-1))" />
          <stop offset="100%" stopColor="rgb(var(--gold-4))" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#hxf-bg)" />
      <g fill="none" stroke="rgb(var(--gold-4))" strokeWidth="1">
        <path d="M60 10 103 35v50L60 110 17 85V35z" />
        <path d="M60 22 93 41v38L60 98 27 79V41z" stroke="rgb(var(--gold-3))" opacity=".6" />
        <path d="M17 35 60 60 103 35M60 60v50" opacity=".35" />
      </g>
      <circle cx="60" cy="60" r="16" fill="rgb(var(--magic))" opacity=".15" />
      <text x="60" y="67" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="20" fill="url(#hxf-gold)">
        {initials || '✦'}
      </text>
    </svg>
  );
}
