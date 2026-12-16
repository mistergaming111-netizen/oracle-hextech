import { L } from '../lib/i18n';
import { Hourglass } from 'lucide-react';
import { useEpoch } from '../hooks/useEpoch';
import { sfx } from '../lib/audio';
import { EPOCHS } from '../lib/epoch';

/** Choix du pool de champions en Mode Infini. */
export function EpochFilter() {
  const [epoch, setEpoch] = useEpoch();
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5" role="radiogroup" aria-label={L('Époque des champions', 'Champion era')} data-testid="epoch-filter">
      <span className="mr-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-3">
        <Hourglass className="h-3.5 w-3.5 text-magic" /> {L('Époque', 'Era')}
      </span>
      {EPOCHS.map((e) => (
        <button
          key={e.id}
          role="radio"
          aria-checked={epoch === e.id}
          title={e.hint}
          onClick={() => {
            sfx.click();
            setEpoch(e.id);
          }}
          className={`border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
            epoch === e.id ? 'border-magic bg-magic/20 text-gold-1 shadow-magic' : 'border-gold-4/50 text-gold-2/70 hover:border-gold-3 hover:text-gold-1'
          }`}
        >
          {e.label}
        </button>
      ))}
    </div>
  );
}
