import { L } from '../lib/i18n';
import { motion } from 'framer-motion';
import { CalendarDays, Infinity as InfinityIcon } from 'lucide-react';

interface Props {
  daily: boolean;
  onChange: (daily: boolean) => void;
  id: string;
}

export function ModeSwitch({ daily, onChange, id }: Props) {
  const opts = [
    { v: true, label: L('Mode Jour', 'Daily'), icon: CalendarDays },
    { v: false, label: L('Mode Infini', 'Endless'), icon: InfinityIcon },
  ];
  return (
    <div role="radiogroup" aria-label="Type de partie" className="relative inline-flex border border-gold-3 bg-void/80 p-1 shadow-gold">
      {opts.map((o) => {
        const active = o.v === daily;
        const Icon = o.icon;
        return (
          <button
            key={o.label}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.v)}
            className={`relative z-10 flex items-center gap-2 px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors sm:px-5 ${
              active ? 'text-void' : 'text-gold-2 hover:text-gold-1'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`switch-${id}`}
                className={`absolute inset-0 -z-10 ${o.v ? 'bg-gradient-to-b from-gold-1 via-gold-2 to-gold-3' : 'bg-gradient-to-b from-[rgb(var(--magic-light))] via-magic to-magic-2'}`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <Icon className="h-4 w-4" />
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
