import { tv } from '../lib/labels';
import { L } from '../lib/i18n';
import { motion } from 'framer-motion';
import { Compass, Flag, Swords } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionSearch } from '../components/ChampionSearch';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { VariantBar } from '../components/VariantBar';
import { VictoryPanel } from '../components/VictoryPanel';
import { GuessTrail, Masked } from '../components/WrongGuesses';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useGuessGame } from '../hooks/useGuessGame';
import { useTextes } from '../hooks/useTextes';
import { sfx } from '../lib/audio';
import { formatDateFr, pick, playKey } from '../lib/random';
import { compactTrail } from '../lib/trail';
import { pointsForAttempts } from '../lib/storage';
import { variantFor, type Variant } from '../lib/variants';

type Kind = 'replique' | 'histoire' | 'conseil';
const KINDS: Variant<Kind>[] = [
  { key: 'replique', name: L('Réplique', 'Line'), hint: L('Une phrase du champion. Qui parle ?', 'A line from the champion. Who is speaking?') },
  { key: 'histoire', name: L('Extrait d’histoire', 'Story excerpt'), hint: L('Un passage de sa biographie, sans son nom.', 'A passage of their biography, without their name.') },
  { key: 'conseil', name: L('Conseil de jeu', 'Gameplay tip'), hint: L('Un conseil pour le jouer ou pour l’affronter.', 'A tip for playing them or facing them.') },
];
/** Champions dont la « réplique » n'est qu'un bruit ou un silence. */
const hasRealQuote = (c: Champion) => !/^(\*|\.\.\.|Ok)/.test(c.quote) && c.quote.length > 8;

export function QuoteMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('quote');
  const textes = useTextes();
  const wish = variantFor('quote', KINDS, g.daily, g.seed);
  // Certains champions n'ont ni réplique ni conseil : leur histoire, elle, existe toujours.
  const kind: Kind = wish === 'replique' && !hasRealQuote(g.target) ? 'histoire' : wish === 'conseil' && textes && !textes[g.target.id]?.tips.length ? 'histoire' : wish;
  const text = useMemo(() => {
    if (kind === 'replique') return g.target.quote;
    if (!textes) return null;
    const list = textes[g.target.id]?.[kind === 'histoire' ? 'lore' : 'tips'] ?? [];
    return list.length ? pick(list, g.rngFactory()) : g.target.loreSnippet;
  }, [kind, textes, g.target, g.rngFactory]);
  const [shake, setShake] = useState(0);
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const hintsUnlocked = wrong >= 3;

  const onGuess = (c: Champion) => {
    if (g.guess(c, g.extra.hint ? ['hint'] : [])) sfx.correct();
    else {
      sfx.wrong();
      setShake((s) => s + 1);
    }
  };

  const shareText = useMemo(() => {
    const trail = compactTrail([...g.guesses].reverse().map((c) => c.id === g.target.id));
    return [`Oracle Hextech ✦ ${L('Citation', 'Quote')} (${KINDS.find((k) => k.key === kind)!.name}) ${g.daily ? formatDateFr(playKey()) : '∞'}`, g.won ? `${L('Trouvé en', 'Found in')} ${g.guesses.length} ${L('essai(s)', 'guess(es)')}` : L('Champion révélé', 'Champion revealed'), trail, g.extra.hint ? L('💡 indice utilisé', '💡 hint used') : ''].filter(Boolean).join('\n');
  }, [g.guesses, g.target.id, g.daily, g.won, g.extra.hint, kind]);


  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      <VariantBar mode="quote" list={KINDS} daily={g.daily} now={kind} onChange={g.next} />
      <motion.figure
        key={g.seed}
        initial={{ opacity: 0, rotateX: -12, y: 20 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-3xl"
        data-testid="quote-box"
      >
        {/* Rouleaux du parchemin */}
        <div className="absolute -top-3 left-6 right-6 h-6 border border-gold-3 bg-gradient-to-b from-gold-2 via-gold-4 to-gold-5 shadow-gold" />
        <div className="absolute -bottom-3 left-6 right-6 h-6 border border-gold-3 bg-gradient-to-b from-gold-4 via-gold-5 to-void shadow-gold" />
        <div
          className="relative border-x border-gold-3 px-6 py-14 text-center sm:px-16 sm:py-16"
          style={{
            background:
              'radial-gradient(ellipse at center, rgb(var(--gold-2)/.16), transparent 70%), linear-gradient(180deg, #1b1a14 0%, #0f1a24 50%, #1b1a14 100%)',
            boxShadow: 'inset 0 0 60px rgba(0,0,0,.7), inset 0 0 0 6px rgb(var(--void)/.5)',
          }}
        >
          <Corners className="m-3" size={22} />
          <span className="absolute left-5 top-2 font-display text-8xl leading-none text-gold-3/25 sm:left-10">“</span>
          <span className="absolute bottom-0 right-5 font-display text-8xl leading-none text-gold-3/25 sm:right-10">”</span>
          <blockquote className={`relative font-display text-xl font-semibold italic leading-relaxed text-gold-1 text-shadow-gold ${(text?.length ?? 0) > 130 ? 'sm:text-2xl' : 'sm:text-3xl'}`} data-kind={kind}>
            {text ? <Masked text={text} champion={g.target} /> : '…'}
          </blockquote>
          <figcaption className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-gold-3">
            — {g.done ? g.target.name : '???'}
          </figcaption>
        </div>
      </motion.figure>

      <div className="mx-auto mt-10 max-w-xl space-y-4">
        {!g.done && (
          <>
            <ChampionSearch onSelect={onGuess} exclude={g.guesses.map((c) => c.id)} shake={shake} />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                className="hx-btn-ghost"
                disabled={!hintsUnlocked || !!g.extra.hint}
                onClick={() => {
                  sfx.click();
                  g.setExtra('hint', 'region');
                }}
              >
                <Compass className="h-3.5 w-3.5" /> {L('Indice région', 'Region hint')} {!hintsUnlocked && `(${3 - wrong})`}
              </button>
              <button
                className="hx-btn-ghost"
                disabled={!hintsUnlocked || !!g.extra.hint}
                onClick={() => {
                  sfx.click();
                  g.setExtra('hint', 'role');
                }}
              >
                <Swords className="h-3.5 w-3.5" /> {L('Indice rôle', 'Role hint')} {!hintsUnlocked && `(${3 - wrong})`}
              </button>
              {g.guesses.length > 0 && (
                <button className="hx-btn-ghost" onClick={g.giveUp}>
                  <Flag className="h-3.5 w-3.5" /> {L('Abandonner', 'Give up')}
                </button>
              )}
            </div>
            {!hintsUnlocked && <p className="text-center text-xs text-gold-2/50">{L('Un indice se débloque après 3 échecs — un seul au choix.', 'A hint unlocks after 3 misses — pick only one.')}</p>}
          </>
        )}
        {g.extra.hint && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="border border-magic/60 bg-magic-deep/20 p-3 text-center text-sm">
            {g.extra.hint === 'region' ? (
              <>
                <Compass className="mr-2 inline h-4 w-4 text-magic" /> {L('Région', 'Region')} : <strong>{g.target.regions.map(tv).join(', ')}</strong>
              </>
            ) : (
              <>
                <Swords className="mr-2 inline h-4 w-4 text-magic" /> {L('Rôle', 'Role')} : <strong>{g.target.positions.join(', ')}</strong>
              </>
            )}
          </motion.div>
        )}
      </div>

      <GuessTrail guesses={g.guesses} targetId={g.target.id} />

      {g.done && (
        <div className="mt-10">
          <VictoryPanel
            champion={g.target}
            won={g.won}
            attempts={g.guesses.length}
            daily={g.daily}
            shareText={shareText}
            onNext={() => (g.daily ? g.setDaily(false) : g.next())}
            points={g.won ? Math.round(pointsForAttempts(g.guesses.length) * (g.daily ? 1.5 : 1)) : 0}
          />
        </div>
      )}
    </ModeShell>
  );
}
