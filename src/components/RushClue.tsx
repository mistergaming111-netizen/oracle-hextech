import { MapPin, Swords, Tag } from 'lucide-react';
import { useMemo } from 'react';
import type { Champion } from '../data/types';
import { EMOJI_KINDS, emojiSet } from '../lib/emojis';
import { L } from '../lib/i18n';
import { tv } from '../lib/labels';
import { hashString, mulberry32, pick } from '../lib/random';
import { soloSkins } from '../lib/solo';
import { ChampionImage } from './ChampionImage';
import { pickShape, ShadowArt } from './ShadowArt';
import { Masked } from './WrongGuesses';

const KINDS = ['fiche', 'emoji', 'ombre', 'sorts', 'skin', 'citation'] as const;

/** Un indice flash, d'un type différent à chaque champion. Même graine, même indice pour tous. */
export function RushClue({ c, seed }: { c: Champion; seed: string }) {
  const x = useMemo(() => {
    const rng = mulberry32(hashString(seed));
    let kind: (typeof KINDS)[number] = pick(KINDS, rng);
    if (kind === 'citation' && (c.quote.length < 12 || /^(\*|\.\.\.|Ok)/.test(c.quote))) kind = 'fiche';
    const shape = pickShape(c.id, rng());
    if (kind === 'ombre' && !shape) kind = 'emoji';
    return { kind, shape, skin: pick(soloSkins(c), rng).num, emojis: emojiSet(c, pick(EMOJI_KINDS, rng).key, rng), tint: Math.floor(rng() * 1e6), at: `${25 + rng() * 50}% ${15 + rng() * 40}%` };
  }, [c, seed]);
  const wide = 'relative mx-auto aspect-[1215/717] w-full max-w-sm overflow-hidden border border-gold-4/50 bg-void';
  return (
    <div data-kind={x.kind} className="flex min-h-[132px] flex-col items-center justify-center gap-3">
      {x.kind === 'fiche' && (
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          <Clue icon={Tag} label={L('Titre', 'Title')} value={c.title} />
          <Clue icon={MapPin} label={L('Région', 'Region')} value={c.regions.map(tv).join(', ')} />
          <Clue icon={Swords} label={L('Rôle', 'Role')} value={c.positions.join(', ')} />
        </div>
      )}
      {x.kind === 'emoji' && <p className="text-4xl tracking-[0.2em] sm:text-5xl">{x.emojis.join(' ')}</p>}
      {x.kind === 'ombre' && <div className={wide}><ShadowArt id={c.id} shape={x.shape} step={1} done={false} seed={x.tint} /></div>}
      {x.kind === 'skin' && <div className={wide}><ChampionImage id={c.id} skin={x.skin} variant="splash" eager className="absolute inset-0" imgStyle={{ transform: 'scale(1.9)', transformOrigin: x.at }} /></div>}
      {x.kind === 'sorts' && <div className="flex flex-wrap justify-center gap-2">{(['P', 'Q', 'W', 'E', 'R'] as const).map((k) => <img key={k} src={c.abilities[k].icon} alt="" draggable={false} className="h-12 w-12 border border-gold-3 bg-void sm:h-16 sm:w-16" />)}</div>}
      {x.kind === 'citation' && <p className="text-balance text-center font-display text-xl italic text-gold-1">« <Masked text={c.quote} champion={c} /> »</p>}
    </div>
  );
}

function Clue({ icon: Icon, label, value }: { icon: typeof Tag; label: string; value: string }) {
  return (
    <div className="border border-gold-4/50 bg-void/60 p-3 text-center">
      <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-gold-3">
        <Icon className="h-3.5 w-3.5 text-magic" /> {label}
      </p>
      <p className="mt-1.5 font-display text-base font-semibold text-gold-1">{value}</p>
    </div>
  );
}
