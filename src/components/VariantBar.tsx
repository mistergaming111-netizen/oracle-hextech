import { Shuffle } from 'lucide-react';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { useStore } from '../lib/store';
import { chosen, choose, type Variant } from '../lib/variants';

/** Le type de défi : annoncé en Mode Jour, au choix en Mode Infini. */
export function VariantBar({ mode, list, daily, now, onChange }: { mode: string; list: readonly Variant[]; daily: boolean; now: string; onChange: () => void }) {
  useStore();
  const v = list.find((x) => x.key === now);
  const c = chosen(mode);
  return (
    <div className="mx-auto mb-5 max-w-3xl text-center" data-testid="variant" data-now={now}>
      {!daily && (
        <div className="mb-3 flex flex-wrap justify-center gap-1.5" role="radiogroup" aria-label={L('Type de défi', 'Challenge type')}>
          {[{ key: 'mix', name: L('Surprise', 'Surprise') }, ...list].map((x) => {
            const on = c === x.key || (x.key === 'mix' && !list.some((y) => y.key === c));
            return (
              <button key={x.key} role="radio" aria-checked={on} data-key={x.key} onClick={() => { if (on) return; sfx.click(); choose(mode, x.key); onChange(); }}
                className={`flex min-h-[36px] items-center gap-1.5 border px-3 py-1 text-sm font-semibold transition ${on ? 'border-magic bg-magic/20 text-gold-1' : 'border-gold-4/50 text-gold-2/80 hover:border-gold-3 hover:text-gold-1'}`}>
                {x.key === 'mix' && <Shuffle className="h-3.5 w-3.5" />}{x.name}
              </button>
            );
          })}
        </div>
      )}
      {v && <p className="text-base text-gold-1/85"><strong className="text-magic">{daily ? L(`Aujourd’hui : ${v.name}.`, `Today: ${v.name}.`) : `${v.name}.`}</strong> {v.hint}</p>}
    </div>
  );
}
