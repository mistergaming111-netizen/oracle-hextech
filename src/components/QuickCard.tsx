import { Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import type { Quick } from '../lib/quick';
import { ChampionImage } from './ChampionImage';
import { pickShape, ShadowArt } from './ShadowArt';

/** Une question éclair. Clavier : 1 à 4. La suite part toute seule après la correction. */
export function QuickCard({ q, onDone, fast }: { q: Quick; onDone: (ok: boolean) => void; fast?: boolean }) {
  const [pick, setPick] = useState<string | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const choose = (id: string) => {
    if (pick) return;
    const ok = id === q.answer;
    setPick(id);
    (ok ? sfx.correct : sfx.wrong)();
    timer.current = window.setTimeout(() => onDone(ok), ok ? (fast ? 260 : 800) : fast ? 900 : 1700);
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => { const o = q.options[Number(e.key) - 1]; if (o && !(e.target as HTMLElement).closest('input')) choose(o.id); };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });
  const shown = q.face || q.icon || q.big || q.shape || q.art;
  const pics = q.options.every((o) => o.face && !o.name);
  return (
    <div data-testid="quick" data-answer={import.meta.env.DEV ? q.answer : undefined}>
      {shown && <p className="text-center text-base text-gold-1/80">{q.text}</p>}
      <div className="my-4 flex min-h-[104px] flex-col items-center justify-center gap-2">
        {!shown && <p className="max-w-lg text-balance text-center font-display text-2xl font-bold leading-tight text-gold-1">{q.text}</p>}
        {q.shape && <div className="relative aspect-[1215/717] w-full max-w-sm overflow-hidden border border-gold-3 bg-void"><ShadowArt id={q.shape.id} shape={pickShape(q.shape.id, q.shape.r)} step={0} done={!!pick} seed={Math.floor(q.shape.r * 1e6)} /></div>}
        {q.art && <ChampionImage id={q.art.id} skin={q.art.skin} variant="splash" eager className="aspect-[1215/717] w-full max-w-sm border border-gold-3" />}
        {q.face && <ChampionImage id={q.face} eager className="h-24 w-24 border border-gold-3" />}
        {q.icon && <img src={q.icon} alt="" className="h-24 w-24 border border-gold-3 bg-void" />}
        {q.big && <p className="max-w-lg text-balance text-center font-display text-2xl font-bold leading-tight text-gold-1">{q.big}</p>}
      </div>
      <div className={`mx-auto grid max-w-2xl gap-2 ${pics ? 'grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {q.options.map((o, i) => {
          const good = pick && o.id === q.answer;
          const bad = pick === o.id && !good;
          return (
            <button key={o.id} disabled={!!pick} onClick={() => choose(o.id)} data-testid="quick-option" data-id={o.id} aria-label={o.name ?? `${L('Choix', 'Choice')} ${i + 1}`}
              className={`relative flex items-center gap-3 border text-left transition ${pics ? 'aspect-square' : 'min-h-[60px] p-2 pr-10'} ${good ? 'border-[#4ade80] bg-[#0f5132]' : bad ? 'border-[#f87171] bg-[#6b1d1d]' : pick ? 'border-gold-4/40 opacity-50' : 'border-gold-4 bg-void/60 hover:border-magic hover:bg-magic-deep/25'}`}>
              {o.face && <ChampionImage id={o.face} eager className={pics ? 'h-full w-full' : 'h-11 w-11 shrink-0'} />}
              {o.name && <span className="text-base font-semibold text-gold-1">{o.name}</span>}
              {(good || bad) && <span className={`absolute flex h-7 w-7 items-center justify-center rounded-full ${good ? 'bg-[#16a34a]' : 'bg-[#dc2626]'} ${pics ? 'bottom-1 right-1' : 'right-2'}`}>{good ? <Check className="h-4 w-4 text-white" /> : <X className="h-4 w-4 text-white" />}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
