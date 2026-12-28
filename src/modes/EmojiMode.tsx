import { L } from '../lib/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { Flag, Lock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChampionSearch } from '../components/ChampionSearch';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { VariantBar } from '../components/VariantBar';
import { VictoryPanel } from '../components/VictoryPanel';
import { GuessTrail } from '../components/WrongGuesses';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { useGuessGame } from '../hooks/useGuessGame';
import { sfx } from '../lib/audio';
import { EMOJI_KINDS, emojiSet } from '../lib/emojis';
import { formatDateFr, playKey } from '../lib/random';
import { pointsForAttempts } from '../lib/storage';
import { compactTrail } from '../lib/trail';
import { variantFor } from '../lib/variants';

export function EmojiMode({ meta }: { meta: ModeMeta }) {
  const g = useGuessGame('emoji');
  const [shake, setShake] = useState(0);
  const kind = variantFor('emoji', EMOJI_KINDS, g.daily, g.seed);
  const theme = EMOJI_KINDS.find((k) => k.key === kind)!.name;
  const emojis = useMemo(() => emojiSet(g.target, kind, g.rngFactory()), [g.target, kind, g.rngFactory]);
  const wrong = g.guesses.filter((c) => c.id !== g.target.id).length;
  const shown = g.done ? emojis.length : Math.min(emojis.length, wrong + 1);

  const onGuess = (c: Champion) => {
    if (g.guess(c)) sfx.correct();
    else {
      sfx.wrong();
      setShake((s) => s + 1);
    }
  };

  const shareText = useMemo(() => {
    const trail = compactTrail([...g.guesses].reverse().map((c) => c.id === g.target.id));
    return [
      `Oracle Hextech ✦ ${L('Émoji', 'Emoji')} (${theme}) ${g.daily ? formatDateFr(playKey()) : '∞'}`,
      g.won ? `${L('Trouvé avec', 'Found with')} ${Math.min(emojis.length, g.guesses.length)} ${L('émoji(s)', 'emoji(s)')} : ${emojis.slice(0, Math.min(emojis.length, g.guesses.length)).map(() => '❔').join('')}` : L('Champion révélé', 'Champion revealed'),
      trail,
    ].join('\n');
  }, [g.guesses, g.target.id, g.daily, g.won, emojis, theme]);

  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      <VariantBar mode="emoji" list={EMOJI_KINDS} daily={g.daily} now={kind} onChange={g.next} />
      <div className="hx-panel relative mx-auto max-w-2xl px-4 py-10 sm:px-10" data-testid="emoji-board">
        <Corners size={22} />
        <p className="mb-6 text-center font-mono text-[12px] uppercase tracking-[0.3em] text-gold-3">
          {shown} / {emojis.length} {L('émojis révélés', 'emojis revealed')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {emojis.map((e, i) => (
            <div key={`${g.seed}-${i}`} className="perspective">
              <AnimatePresence mode="wait" initial={false}>
                {i < shown ? (
                  <motion.div
                    key="on"
                    initial={{ rotateY: 90, scale: 0.6 }}
                    animate={{ rotateY: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 16, delay: g.done ? i * 0.08 : 0 }}
                    className="hx-hex flex h-16 w-[72px] items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4 sm:h-20 sm:w-[88px]"
                  >
                    <span className="hx-hex flex h-[60px] w-[68px] items-center justify-center bg-gradient-to-br from-void-teal to-void text-3xl sm:h-[76px] sm:w-[84px] sm:text-4xl" data-testid="emoji-tile">
                      {e}
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="off"
                    exit={{ rotateY: -90, scale: 0.6 }}
                    className="hx-hex flex h-16 w-[72px] items-center justify-center bg-gold-4/40 sm:h-20 sm:w-[88px]"
                  >
                    <span className="hx-hex flex h-[60px] w-[68px] items-center justify-center bg-void sm:h-[76px] sm:w-[84px]">
                      <Lock className="h-5 w-5 text-gold-4" />
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        {!g.done && <p className="mt-6 text-center text-xs text-gold-2/60">{L('Chaque erreur révèle un émoji supplémentaire.', 'Each miss reveals one more emoji.')}</p>}
      </div>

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
            points={g.won ? Math.round(pointsForAttempts(g.guesses.length) * (g.daily ? 1.5 : 1)) : 0}
          />
        </div>
      )}
    </ModeShell>
  );
}
