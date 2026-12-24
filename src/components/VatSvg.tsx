import { oreById, type Vat } from '../lib/foundry';

/** Cuve de verre et de laiton : le cristal y grandit au fil du temps. */
export function VatSvg({ vat, className = '' }: { vat: Vat | null; className?: string }) {
  const ore = vat ? oreById(vat.ore) : null;
  const total = ore ? ore.minutes * 60_000 : 1;
  const grown = vat ? Math.min(1, Math.max(0.08, 1 - (vat.ready - Date.now()) / total)) : 0;
  const ripe = !!vat && vat.ready <= Date.now();
  const s = 0.35 + grown * 0.65;
  return (
    <svg viewBox="0 0 100 130" className={className} aria-hidden>
      <path d="M22 18h56v88H22z" fill="rgb(var(--void))" opacity=".7" />
      {ore && <path d={`M24 ${100 - grown * 70}h52v${6 + grown * 70}H24z`} fill={ore.color} opacity={ripe ? 0.34 : 0.18} />}
      {ore && (
        <g transform={`translate(50 104) scale(${s})`}>
          {ripe && <circle cy="-34" r="42" fill={ore.color} opacity=".25" className="animate-pulse" />}
          <path d="M-22 0 L-28 -26 L-18 -42 L-8 -22 L-10 0 Z" fill={ore.dark} />
          <path d="M22 0 L27 -20 L18 -34 L8 -18 L10 0 Z" fill={ore.dark} />
          <path d="M-13 0 L-15 -44 L0 -72 L15 -44 L13 0 Z" fill={ore.color} />
          <path d="M0 -72 L15 -44 L13 0 L3 0 L4 -40 Z" fill={ore.dark} opacity=".55" />
          <path d="M-8 -42 L-3 -54 L-4 -10 L-8 -8 Z" fill="#fff" opacity=".7" />
        </g>
      )}
      <path d="M22 18h56v88H22z" fill="none" stroke="rgb(var(--gold-3))" strokeWidth="2.5" />
      <path d="M29 26v70" stroke="#fff" strokeWidth="3" opacity=".18" />
      <path d="M14 8h72v12H14zM10 104h80v16H10z" fill="rgb(var(--gold-4))" stroke="rgb(var(--gold-2))" strokeWidth="1.5" />
      <path d="M18 112h64" stroke="rgb(var(--void))" strokeWidth="3" strokeDasharray="3 5" />
      <circle cx="50" cy="14" r="3.5" fill={ripe ? ore!.color : 'rgb(var(--void))'} />
    </svg>
  );
}
