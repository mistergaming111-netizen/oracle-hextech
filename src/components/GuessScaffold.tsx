import { Flag } from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import type { GuessGame } from '../hooks/useGuessGame';
import { sfx } from '../lib/audio';
import { L } from '../lib/i18n';
import { formatDateFr, playKey } from '../lib/random';
import { pointsForAttempts } from '../lib/storage';
import { compactTrail } from '../lib/trail';
import { ChampionSearch } from './ChampionSearch';
import { ModeShell } from './ModeShell';
import { VictoryPanel } from './VictoryPanel';
import { GuessTrail } from './WrongGuesses';

interface Props {
  meta: ModeMeta;
  g: GuessGame;
  /** plateau du mode (image, indices…) */
  board: ReactNode;
  /** drapeaux de succès envoyés à chaque essai */
  flags?: string[];
  /** ligne supplémentaire dans le texte de partage */
  shareExtra?: string;
  victoryExtra?: ReactNode;
  skin?: number;
}

/** Squelette commun des modes « devine le champion » : plateau, recherche, abandon, historique, victoire. */
export function GuessScaffold({ meta, g, board, flags = [], shareExtra, victoryExtra, skin }: Props) {
  const [shake, setShake] = useState(0);

  const onGuess = (c: Champion) => {
    if (g.guess(c, flags)) sfx.correct();
    else {
      sfx.wrong();
      setShake((s) => s + 1);
    }
  };

  const shareText = useMemo(() => {
    const trail = compactTrail([...g.guesses].reverse().map((c) => c.id === g.target.id));
    return [
      `Oracle Hextech ✦ ${meta.name} ${g.daily ? formatDateFr(playKey()) : '∞'}`,
      g.won ? `${L('Trouvé en', 'Found in')} ${g.guesses.length} ${L('essai(s)', 'guess(es)')}${shareExtra ? ` · ${shareExtra}` : ''}` : L('Champion révélé', 'Champion revealed'),
      trail,
    ].join('\n');
  }, [g.guesses, g.target.id, g.daily, g.won, meta.name, shareExtra]);

  return (
    <ModeShell meta={meta} daily={g.daily} onDailyChange={g.setDaily} yesterday={g.yesterday}>
      {board}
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
            skin={skin}
            onNext={() => (g.daily ? g.setDaily(false) : g.next())}
            points={g.won ? Math.round(pointsForAttempts(g.guesses.length) * (g.daily ? 1.5 : 1)) : 0}
          >
            {victoryExtra}
          </VictoryPanel>
        </div>
      )}
    </ModeShell>
  );
}
