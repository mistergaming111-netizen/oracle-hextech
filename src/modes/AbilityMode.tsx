import { L } from '../lib/i18n';
import { motion } from 'framer-motion';
import { Check, Flag, KeyRound, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ChampionSearch } from '../components/ChampionSearch';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { VariantBar } from '../components/VariantBar';
import { VictoryPanel } from '../components/VictoryPanel';
import { GuessTrail, Masked } from '../components/WrongGuesses';
import type { ModeMeta } from '../data/modes';
import { ABILITY_LABELS, type AbilityKey, type Champion } from '../data/types';
import { useGuessGame } from '../hooks/useGuessGame';
import { sfx } from '../lib/audio';
import { formatDateFr, pick, playKey } from '../lib/random';
import { compactTrail } from '../lib/trail';
import { addBonusPoints, pointsForAttempts } from '../lib/storage';
import { unlock } from '../lib/achievements';
import { variantFor, type Variant } from '../lib/variants';

const KEYS: AbilityKey[] = ['P', 'Q', 'W', 'E', 'R'];
const BONUS = 50;
const BLUR_STEPS = [10, 7, 4, 2, 0];
type Kind = 'texte' | 'nom' | 'icone';
const KINDS: Variant<Kind>[] = [
  { key: 'texte', name: L('Description', 'Description'), hint: L('Ce que fait le sort, sans son nom.', 'What the spell does, without its name.') },
  { key: 'nom', name: L('Nom du sort', 'Spell name'), hint: L('Rien que le nom. L’icône puis l’effet arrivent si tu te trompes.', 'Just the name. The icon, then the effect, arrive if you miss.') },
  { key: 'icone', name: L('Icône', 'Icon'), hint: L('Rien que l’image du sort, d’abord sans couleurs.', 'Just the spell icon, without colours at first.') },
];

export function AbilityMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('ability');
  const [shake, setShake] = useState(0);

  const key = useMemo(() => pick(KEYS, g.rngFactory()), [g.rngFactory]);
  const ability = g.target.abilities[key];
  const bonus = g.extra.bonus as AbilityKey | undefined;

  const onGuess = (c: Champion) => {
    if (g.guess(c)) sfx.correct();
    else {
      sfx.wrong();
      setShake((s) => s + 1);
    }
  };

  const answerBonus = (k: AbilityKey) => {
    if (bonus) return;
    g.setExtra('bonus', k);
    if (k === key) {
      sfx.correct();
      addBonusPoints(g.daily ? BONUS * 1.5 : BONUS);
      unlock('ability_key');
    } else sfx.wrong();
  };

  const shareText = useMemo(() => {
    const trail = compactTrail([...g.guesses].reverse().map((c) => c.id === g.target.id));
    return [
      `Oracle Hextech ✦ ${L('Compétence', 'Ability')} ${g.daily ? formatDateFr(playKey()) : '∞'}`,
      g.won ? `${L('Trouvé en', 'Found in')} ${g.guesses.length} ${L('essai(s)', 'guess(es)')}` : L('Champion révélé', 'Champion revealed'),
      trail,
      bonus ? `Touche : ${bonus === key ? '✅' : '❌'}` : '',
    ].filter(Boolean).join('\n');
  }, [g.guesses, g.target.id, g.daily, g.won, bonus, key]);

  const revealed = g.done && (!!bonus || !g.won);
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const kind = variantFor('ability', KINDS, g.daily, g.seed);
  const blur = g.done || kind === 'icone' ? 0 : kind === 'nom' ? (wrong < 2 ? 14 : BLUR_STEPS[Math.min(wrong - 2, BLUR_STEPS.length - 1)]) : BLUR_STEPS[Math.min(wrong, BLUR_STEPS.length - 1)];
  const named = revealed || kind === 'nom' || (kind === 'icone' && wrong >= 2);
  const told = g.done || kind === 'texte' || wrong >= (kind === 'nom' ? 3 : 4);
  const grey = kind === 'icone' && !g.done && wrong < 1;
  const [iconOk, setIconOk] = useState(true);
  useEffect(() => setIconOk(true), [ability.icon]);

  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      <VariantBar mode="ability" list={KINDS} daily={g.daily} now={kind} onChange={g.next} />
      <motion.div
        key={g.seed}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="hx-panel relative mx-auto max-w-2xl overflow-hidden p-6 sm:p-10"
        data-testid="ability-card"
      >
        <Corners size={22} />
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-magic/10 blur-3xl" />
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="relative shrink-0">
            <div className="hx-hex flex h-24 w-28 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4">
              <div className="hx-hex relative flex h-[88px] w-[104px] items-center justify-center overflow-hidden bg-gradient-to-br from-magic-deep via-void-teal to-void">
                {iconOk && (
                  <img
                    key={ability.icon}
                    src={ability.icon}
                    alt=""
                    draggable={false}
                    onError={() => setIconOk(false)}
                    className="h-16 w-16 select-none object-cover transition-[filter,transform] duration-700"
                    style={{ filter: `blur(${blur}px) saturate(${grey ? 0 : g.done || kind === 'icone' ? 1 : 0.6})`, transform: `scale(${1 + blur / 40})` }}
                    data-testid="ability-icon"
                  />
                )}
                <span className={`absolute font-display text-4xl font-black text-magic text-shadow-magic ${revealed ? '' : 'opacity-50'}`}>{revealed ? key : g.done || kind === 'icone' ? '' : '?'}</span>
              </div>
            </div>
            <div className="hx-hex hx-pulse-ring absolute inset-0 border border-magic/60" />
          </div>
          <div className="text-center sm:text-left">
            <p className="font-mono text-[12px] uppercase tracking-[0.3em] text-gold-3">{L('Compétence scellée', 'Sealed ability')}</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-wider text-gold-1">
              {named ? (
                revealed ? ability.name : <Masked text={ability.name} champion={g.target} />
              ) : (
                <span className="inline-flex flex-wrap items-end justify-center gap-1 sm:justify-start" aria-label={L('Nom du sort masqué', 'Hidden spell name')} data-testid="sealed-name">
                  {[...ability.name].map((ch, i) =>
                    ch === ' ' ? (
                      <span key={i} className="w-2" />
                    ) : /[A-Za-zÀ-ÿ0-9]/.test(ch) ? (
                      <span key={i} className="inline-block h-6 w-3.5 border-b-2 border-gold-3/80 bg-gradient-to-t from-gold-3/15 to-transparent" />
                    ) : (
                      <span key={i} className="font-mono text-base text-gold-4">{ch}</span>
                    ),
                  )}
                </span>
              )}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gold-1/85 sm:text-lg" data-testid="ability-text">{told ? <Masked text={ability.description} champion={g.target} /> : L(`L’effet se dévoile dans ${(kind === 'nom' ? 3 : 4) - wrong} ${(kind === 'nom' ? 3 : 4) - wrong > 1 ? 'erreurs' : 'erreur'}.`, `The effect shows after ${(kind === 'nom' ? 3 : 4) - wrong} more ${(kind === 'nom' ? 3 : 4) - wrong > 1 ? 'misses' : 'miss'}.`)}</p>
          </div>
        </div>
      </motion.div>

      <div className="mx-auto mt-8 max-w-xl space-y-4">
        {!g.done && (
          <>
            <ChampionSearch onSelect={onGuess} exclude={g.guesses.map((c) => c.id)} shake={shake} />
            {g.guesses.length > 0 && (
              <div className="flex justify-center">
                <button className="hx-btn-ghost" onClick={g.giveUp}>
                  <Flag className="h-3.5 w-3.5" /> {L('Abandonner', 'Give up')}
                </button>
              </div>
            )}
          </>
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
            points={g.won ? Math.round(pointsForAttempts(g.guesses.length) * (g.daily ? 1.5 : 1)) + (bonus === key ? Math.round(g.daily ? BONUS * 1.5 : BONUS) : 0) : 0}
          >
            {!g.won ? (
              <p className="text-center text-sm text-gold-1/80">
                {L('C’était', 'It was')} <strong className="text-magic">{ABILITY_LABELS[key]}</strong> — « {ability.name} ».
              </p>
            ) : (
            <div className="border border-magic/40 bg-magic-deep/15 p-4 text-center" data-testid="bonus-quiz">
              <p className="flex items-center justify-center gap-2 font-display text-sm font-bold uppercase tracking-[0.18em] text-gold-1">
                <KeyRound className="h-4 w-4 text-magic" /> {L('Bonus : quelle est la touche ?', 'Bonus: which key is it?')}
              </p>
              <p className="mt-1 text-xs text-gold-2/60">+{g.daily ? BONUS * 1.5 : BONUS} {L('points Hextech si tu trouves', 'Hextech points if you get it')}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {KEYS.map((k) => {
                  const chosen = bonus === k;
                  const isAnswer = k === key;
                  const state = !bonus ? 'idle' : isAnswer ? 'right' : chosen ? 'wrong' : 'dim';
                  return (
                    <button
                      key={k}
                      onClick={() => answerBonus(k)}
                      disabled={!!bonus}
                      className={`flex min-w-[68px] flex-col items-center border px-3 py-2 transition ${
                        state === 'idle'
                          ? 'border-gold-3 bg-void/70 hover:border-magic hover:shadow-magic'
                          : state === 'right'
                            ? 'border-ok bg-ok/30'
                            : state === 'wrong'
                              ? 'border-ko bg-ko/25'
                              : 'border-gold-4/30 opacity-40'
                      }`}
                    >
                      <span className="font-display text-xl font-black text-gold-1">{k === 'P' ? 'P' : k}</span>
                      <span className="text-[12px] uppercase tracking-wider text-gold-2/70">{ABILITY_LABELS[k]}</span>
                      {state === 'right' && <Check className="h-3.5 w-3.5 text-ok" />}
                      {state === 'wrong' && <X className="h-3.5 w-3.5 text-ko" />}
                    </button>
                  );
                })}
              </div>
              {bonus && (
                <p className="mt-3 text-sm text-gold-1/80">
                  {L('C’était', 'It was')} <strong className="text-magic">{ABILITY_LABELS[key]}</strong> — « {ability.name} ».
                </p>
              )}
            </div>
            )}
          </VictoryPanel>
        </div>
      )}
    </ModeShell>
  );
}
