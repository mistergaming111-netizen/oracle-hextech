import { useId } from 'react';
import { TIERS } from '../lib/ranked';

/** Blason de ligue dessiné : plus le rang monte, plus il gagne d'ailes, de pointes et de cristal. */
export function Emblem({ tier, className = '', div }: { tier: number; className?: string; div?: number }) {
  const id = useId();
  const { hi, lo, name } = TIERS[tier];
  const wings = Math.min(4, Math.floor(tier / 2) + (tier > 6 ? 1 : 0));
  return (
    <svg viewBox="0 0 200 180" className={className} role="img" aria-label={name}>
      <defs><linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hi} /><stop offset="1" stopColor={lo} /></linearGradient><linearGradient id={`${id}b`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor={lo} /><stop offset="1" stopColor={hi} /></linearGradient></defs>
      {tier >= 6 && <circle cx="100" cy="88" r="74" fill={hi} opacity=".13" />}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(100 0) scale(${s} 1)`} stroke="#050d17" strokeWidth="2.500" strokeLinejoin="round">
          {Array.from({ length: wings }, (_, i) => <path key={i} d={`M30 ${112 - i * 20}Q${62 + i * 7} ${110 - i * 22} ${74 + i * 6} ${68 - i * 16}Q${56 + i * 4} ${76 - i * 18} 30 ${88 - i * 18}z`} fill={`url(#${id}b)`} />)}
        </g>
      ))}
      <path d="M100 16 146 40V92q0 38-46 66Q54 130 54 92V40z" fill={`url(#${id}a)`} stroke="#050d17" strokeWidth="4" strokeLinejoin="round" />
      <path d="M100 32 132 49v42q0 28-32 49Q68 119 68 91V49z" fill="#0a1828" stroke={hi} strokeWidth="2" />
      <path d="M100 46 122 82 100 124 78 82z" fill={`url(#${id}b)`} stroke={hi} strokeWidth="1.500" /><path d="M100 46v78M78 82h44" stroke="#fff" opacity=".4" /><path d="M100 46 122 82H100z" fill="#fff" opacity=".28" />
      {tier >= 3 && <path d="M80 14 88 24 100 6l12 18 8-10-4 22H84z" fill={`url(#${id}a)`} stroke="#050d17" strokeWidth="2.500" strokeLinejoin="round" />}
      {tier >= 7 && <path d="M100 150l8 12-8 14-8-14z" fill={hi} stroke="#050d17" strokeWidth="2" />}
      {!!div && Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${70 + i * 20} 164l6 6-6 6-6-6z`} fill={i < 5 - div ? hi : '#22344a'} stroke="#050d17" />)}
    </svg>
  );
}
