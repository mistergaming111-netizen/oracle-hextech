import { motion } from 'framer-motion';
import { CornerDownLeft, Delete, Lightbulb } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ModeShell } from '../components/ModeShell';
import { ResultCard } from '../components/ResultCard';
import { VariantBar } from '../components/VariantBar';
import { VictoryPanel } from '../components/VictoryPanel';
import { CHAMPIONS } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import { useSession } from '../hooks/useSession';
import { sfx } from '../lib/audio';
import { getLang, L } from '../lib/i18n';
import { tvList } from '../lib/labels';
import { dailyRng, formatDateFr, pick, playKey } from '../lib/random';
import { pointsForAttempts } from '../lib/storage';
import { TERMS } from '../lib/termes';
import { chosen, dailyVariant, unseen, type Variant } from '../lib/variants';
import { normalize } from '../lib/text';

const word = (name: string) => normalize(name).toUpperCase();
const POOL = CHAMPIONS.filter((c) => /^[A-Z]{4,9}$/.test(word(c.name)));
const ROWS = 6;
type Kind = 'nom' | 'terme';
const KINDS: Variant<Kind>[] = [
  { key: 'nom', name: 'Champion', hint: L('Le mot est un nom de champion.', 'The word is a champion name.') },
  { key: 'terme', name: L('Mot du jeu', 'Game word'), hint: L('Un lieu, un monstre, un objet, un personnage… mais pas un champion.', 'A place, a monster, an item, a character… but not a champion.') },
];
const KEYS = getLang() === 'en' ? ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'] : ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'];
type Mark = 'ok' | 'mid' | 'no';

/** Couleurs d'une ligne : les lettres bien placées d'abord, puis celles présentes ailleurs, sans compter deux fois. */
function judge(guess: string, target: string): Mark[] {
  const out: Mark[] = Array(target.length).fill('no');
  const rest: Record<string, number> = {};
  for (let i = 0; i < target.length; i++) {
    if (guess[i] === target[i]) out[i] = 'ok';
    else rest[target[i]] = (rest[target[i]] ?? 0) + 1;
  }
  for (let i = 0; i < target.length; i++)
    if (out[i] === 'no' && rest[guess[i]] > 0) {
      out[i] = 'mid';
      rest[guess[i]]--;
    }
  return out;
}
const FILL: Record<Mark, string> = { ok: 'border-ok bg-ok text-white', mid: 'border-mid bg-mid text-white', no: 'border-gold-4/40 bg-void text-gold-2/70' };

interface State {
  lines: string[];
  hint: boolean;
  done: boolean;
  /** mot joué : il reste le même si on change la langue en cours de route */
  word?: string;
}

export function RunesMode({ meta }: { meta: ModeMeta }) {
  const { daily, setDaily, run, s, setS, next, finish } = useSession<State>('runes', { lines: [], hint: false, done: false });
  const wish = chosen('runes');
  const kind = useMemo<Kind>(() => (daily ? dailyVariant('runes', KINDS) : (KINDS.find((k) => k.key === wish) ?? pick(KINDS)).key), [daily, run, wish]);
  const target = useMemo(() => (daily ? pick(POOL, dailyRng('runes')) : unseen('runes', POOL, (c) => c.id)), [daily, run]);
  const term = useMemo(() => (daily ? pick(TERMS, dailyRng('runes-mot')) : unseen('runes-mot', TERMS, (t) => t.word)), [daily, run]);
  const answer = s.word ?? (kind === 'nom' ? word(target.name) : term.word);
  const [draft, setDraft] = useState('');
  const [shake, setShake] = useState(0);
  const won = s.lines[s.lines.length - 1] === answer;
  const points = won ? Math.round((pointsForAttempts(s.lines.length, 130) - (s.hint ? 20 : 0)) * (daily ? 1.5 : 1)) : 0;
  const marks = s.lines.map((l) => judge(l, answer));
  const keyMark = (k: string): Mark | null => {
    let best: Mark | null = null;
    s.lines.forEach((l, y) => [...l].forEach((c, x) => {
      if (c === k && (best === null || marks[y][x] === 'ok' || (marks[y][x] === 'mid' && best === 'no'))) best = best === 'ok' ? 'ok' : marks[y][x];
    }));
    return best;
  };

  useEffect(() => setDraft(''), [run]);
  useEffect(() => {
    if (s.done) finish({ won, points, attempts: s.lines.length, championId: kind === 'nom' ? target.id : undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.done]);

  const press = (k: string) => {
    if (s.done) return;
    if (k === 'DEL') {
      sfx.hover();
      return setDraft((d) => d.slice(0, -1));
    }
    if (k === 'OK') {
      if (draft.length < answer.length) {
        sfx.wrong();
        return setShake((n) => n + 1);
      }
      const lines = [...s.lines, draft];
      judge(draft, answer).forEach((m, i) => window.setTimeout(() => sfx.tile(m === 'ok' ? 'exact' : m === 'mid' ? 'partial' : 'wrong'), i * 110));
      setDraft('');
      return setS({ ...s, word: answer, lines, done: draft === answer || lines.length >= ROWS });
    }
    sfx.tick();
    setDraft((d) => (d.length < answer.length ? d + k : d));
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const at = e.target instanceof Element ? e.target : document.body;
      if (e.ctrlKey || e.metaKey || e.altKey || at.tagName === 'INPUT') return;
      // Entrée sur un vrai bouton de la page garde son rôle normal.
      if (e.key === 'Enter' && (s.done || (at.closest('button') && !at.closest('[data-testid=runes-keys]')))) return;
      if (e.key === 'Enter') {
        // Entrée valide le mot même si une touche de l'écran a le focus.
        e.preventDefault();
        press('OK');
      } else if (e.key === 'Backspace') press('DEL');
      else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toUpperCase());
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });

  return (
    <ModeShell meta={meta} daily={daily} onDailyChange={setDaily} epoch={false}>
      <VariantBar mode="runes" list={KINDS} daily={daily} now={kind} onChange={next} />
      <div className="mx-auto max-w-xl">
        <div className="mx-auto grid w-fit gap-1.5" data-testid="runes-board">
          {Array.from({ length: s.done ? s.lines.length : ROWS }, (_, y) => {
            const line = s.lines[y] ?? (y === s.lines.length ? draft : '');
            const judged = marks[y];
            return (
              <div key={y === s.lines.length ? `d${shake}` : y} className={`flex gap-1.5 ${y === s.lines.length && shake ? 'hx-shake' : ''}`}>
                {Array.from({ length: answer.length }, (_, x) => (
                  <motion.span
                    key={x}
                    initial={false}
                    animate={{ rotateX: judged ? 360 : 0 }}
                    transition={{ delay: judged ? x * 0.11 : 0, duration: 0.4 }}
                    className={`flex h-10 w-9 items-center justify-center border-2 font-display text-lg font-black sm:h-14 sm:w-14 sm:text-2xl ${judged ? FILL[judged[x]] : line[x] ? 'border-gold-2 bg-void-3 text-gold-1' : 'border-gold-4/40 bg-void/50'}`}
                    data-mark={judged?.[x]}
                  >
                    {line[x]}
                  </motion.span>
                ))}
              </div>
            );
          })}
        </div>
        {!s.done && (
          <>
            <div className="mt-5 flex justify-center">
              {s.hint ? (
                <p className="flex items-center gap-2 text-sm text-gold-1"><Lightbulb className="h-4 w-4 text-magic" /> {kind === 'nom' ? tvList(target.regions) : term.clue}</p>
              ) : (
                <button className="hx-btn-ghost disabled:opacity-40" disabled={s.lines.length < 3} onClick={() => (sfx.click(), setS({ ...s, hint: true }))}>
                  <Lightbulb className="h-3.5 w-3.5" /> {s.lines.length < 3 ? L(`Indice dans ${3 - s.lines.length} ${s.lines.length < 2 ? 'lignes' : 'ligne'}`, `Clue in ${3 - s.lines.length} ${s.lines.length < 2 ? 'rows' : 'row'}`) : kind === 'nom' ? L('Révéler la région', 'Reveal the region') : L('Révéler l’indice', 'Reveal the clue')}
                </button>
              )}
            </div>
            <div className="mt-5 space-y-1.5" data-testid="runes-keys">
              {KEYS.map((row, r) => (
                <div key={row} className="flex justify-center gap-1 sm:gap-1.5">
                  {r === 2 && <Key onClick={() => press('OK')} wide label={L('Valider', 'Submit')}><CornerDownLeft className="h-4 w-4" /></Key>}
                  {[...row].map((k) => <Key key={k} onClick={() => press(k)} mark={keyMark(k)} label={k}>{k}</Key>)}
                  {r === 2 && <Key onClick={() => press('DEL')} wide label={L('Effacer', 'Delete')}><Delete className="h-4 w-4" /></Key>}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      {s.done && kind === 'terme' && <ResultCard meta={meta} daily={daily} won={won} title={answer} points={points} onNext={next} lines={[`${won ? s.lines.length : 'X'}/${ROWS}`, ...marks.map((m) => m.map((x) => ({ ok: '🟩', mid: '🟧', no: '⬛' })[x]).join(''))]}><p className="text-base text-gold-1/85">{term.clue}.</p></ResultCard>}
      {s.done && kind === 'nom' && (
        <div className="mt-8">
          <VictoryPanel champion={target} won={won} attempts={s.lines.length} daily={daily} points={points} onNext={next}
            shareText={[`Oracle Hextech ✦ Runes ${daily ? formatDateFr(playKey()) : '∞'}`, `${won ? s.lines.length : 'X'}/${ROWS}`, ...marks.map((m) => m.map((x) => ({ ok: '🟩', mid: '🟧', no: '⬛' })[x]).join(''))].join('\n')} />
        </div>
      )}
    </ModeShell>
  );
}

function Key({ children, onClick, mark, wide, label }: { children: React.ReactNode; onClick: () => void; mark?: Mark | null; wide?: boolean; label: string }) {
  return (
    <button onClick={onClick} aria-label={label} className={`flex h-12 items-center justify-center border font-display font-bold transition active:scale-95 ${wide ? 'w-12 sm:w-16' : 'w-[8.4%] max-w-11 sm:w-11'} ${mark ? FILL[mark] : 'border-gold-4/60 bg-void-3 text-gold-1 hover:border-gold-2'}`}>
      {children}
    </button>
  );
}
