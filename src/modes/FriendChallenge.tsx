import { motion } from 'framer-motion';
import { Check, Copy, Flag, Link2, RotateCcw, Share2, Swords, Trophy } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { ChampionImage } from '../components/ChampionImage';
import { ChampionSearch } from '../components/ChampionSearch';
import { Confetti } from '../components/Confetti';
import { Corners } from '../components/Deco';
import { ModeShell } from '../components/ModeShell';
import { CHAMPION_BY_ID } from '../data/champions';
import type { ModeMeta } from '../data/modes';
import type { Champion } from '../data/types';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { compareChampions, VERDICT_EMOJI } from '../lib/compare';
import { L } from '../lib/i18n';
import { loadProfile } from '../lib/profile';
import { copyText } from '../lib/share';
import { addBonusPoints } from '../lib/storage';
import { ClassicGrid, Legend } from './ClassicMode';

interface Payload {
  c: string;
  n: string;
  m: string;
}

const KEY = 'oracle-hextech-defi';

/** Encode le défi (XOR + base64url) : le nom du champion n'apparaît pas en clair dans le lien. */
export function encodeChallenge(p: Payload): string {
  const bytes = new TextEncoder().encode(JSON.stringify(p));
  const x = bytes.map((b, i) => b ^ KEY.charCodeAt(i % KEY.length));
  let bin = '';
  x.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeChallenge(code: string): Payload | null {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(bin, (ch, i) => ch.charCodeAt(0) ^ KEY.charCodeAt(i % KEY.length));
    const p = JSON.parse(new TextDecoder().decode(bytes)) as Payload;
    return CHAMPION_BY_ID[p.c] ? { c: p.c, n: String(p.n ?? '').slice(0, 24), m: String(p.m ?? '').slice(0, 90) } : null;
  } catch {
    return null;
  }
}

function linkFor(code: string) {
  return `${window.location.origin}${window.location.pathname}#/defi/${code}`;
}

function Creator() {
  const [champ, setChamp] = useState<Champion | null>(null);
  const [name, setName] = useState(loadProfile().name);
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const code = champ ? encodeChallenge({ c: champ.id, n: name.trim().slice(0, 24), m: msg.trim().slice(0, 90) }) : null;

  return (
    <div className="hx-panel relative mx-auto max-w-2xl space-y-5 p-5 sm:p-8" data-testid="challenge-creator">
      <Corners size={22} />
      <div>
        <p className="mb-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">1 · {L('Choisis le champion mystère', 'Pick the mystery champion')}</p>
        {champ ? (
          <div className="flex items-center gap-3 border border-magic/50 bg-magic-deep/20 p-2">
            <ChampionImage id={champ.id} alt={champ.name} className="h-12 w-12 border border-gold-3" />
            <div className="flex-1">
              <p className="font-display font-bold uppercase tracking-[0.12em] text-gold-1">{champ.name}</p>
              <p className="text-xs italic text-gold-2/70">{champ.title}</p>
            </div>
            <button className="hx-btn-ghost" onClick={() => setChamp(null)}>
              <RotateCcw className="h-3.5 w-3.5" /> {L('Changer', 'Change')}
            </button>
          </div>
        ) : (
          <ChampionSearch onSelect={(c) => setChamp(c)} exclude={[]} shake={0} />
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">2 · {L('Ton pseudo', 'Your name')}</span>
          <input className="hx-input !py-2.5" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="mb-2 block font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">3 · {L('Message (facultatif)', 'Message (optional)')}</span>
          <input className="hx-input !py-2.5" value={msg} maxLength={90} placeholder={L('Bonne chance…', 'Good luck…')} onChange={(e) => setMsg(e.target.value)} />
        </label>
      </div>
      {code && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 border-t border-gold-4/40 pt-5">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-2">4 · {L('Envoie ce lien secret', 'Send this secret link')}</p>
          <div className="flex gap-2">
            <input readOnly value={linkFor(code)} className="hx-input !py-2.5 font-mono text-xs" onFocus={(e) => e.currentTarget.select()} data-testid="challenge-link" />
            <button
              className="hx-btn hx-btn-magic !px-4"
              onClick={async () => {
                sfx.click();
                if (await copyText(linkFor(code))) {
                  setCopied(true);
                  unlock('friend_challenge');
                  window.setTimeout(() => setCopied(false), 1800);
                }
              }}
              data-testid="challenge-copy"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-xs text-gold-2/60">{L('Le nom du champion est chiffré dans le lien : pas de triche possible en le lisant.', 'The champion name is scrambled in the link: no cheating by reading it.')}</p>
        </motion.div>
      )}
    </div>
  );
}

function Player({ payload }: { payload: Payload }) {
  const target = CHAMPION_BY_ID[payload.c];
  const [guesses, setGuesses] = useState<Champion[]>([]);
  const [gaveUp, setGaveUp] = useState(false);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState(0);
  const [copied, setCopied] = useState(false);
  const rewarded = useRef(false);
  const won = guesses.some((c) => c.id === target.id);
  const done = won || gaveUp;
  const rows = useMemo(() => guesses.map((c) => ({ c, cells: compareChampions(c, target) })), [guesses, target]);

  const guess = (c: Champion) => {
    setFresh((f) => new Set(f).add(c.id));
    setGuesses((g) => [c, ...g]);
    if (c.id === target.id) {
      window.setTimeout(() => sfx.victory(), 2600);
      if (!rewarded.current) {
        rewarded.current = true;
        addBonusPoints(60);
      }
    } else setShake((s) => s + 1);
  };

  const shareText = [
    `Oracle Hextech ✦ ${L('Défi de', 'Challenge from')} ${payload.n || '?'}`,
    won ? `${L('Relevé en', 'Beaten in')} ${guesses.length} ${L('essai(s)', 'guess(es)')} 🏆` : L('Défi abandonné 🏳️', 'Challenge abandoned 🏳️'),
    ...[...rows].reverse().slice(0, 8).map((r) => r.cells.map((cell) => VERDICT_EMOJI[cell.verdict]).join('')),
  ].join('\n');

  return (
    <div className="mx-auto max-w-5xl">
      <div className="hx-panel relative mx-auto mb-8 max-w-2xl p-5 text-center" data-testid="challenge-intro">
        <Corners size={18} />
        <Swords className="mx-auto h-6 w-6 text-magic" />
        <p className="mt-2 font-display text-lg uppercase tracking-[0.18em] text-gold-1">
          {L('Défi lancé par', 'Challenge from')} <span className="text-magic">{payload.n || L('un mystérieux invocateur', 'a mysterious summoner')}</span>
        </p>
        {payload.m && <p className="mt-2 font-display italic text-gold-1/80">« {payload.m} »</p>}
        <p className="mt-2 text-xs text-gold-2/60">{L('Trouve son champion au Classique, en un minimum d’essais.', 'Find their champion in Classic, in as few guesses as possible.')}</p>
      </div>
      {!done && (
        <div className="mx-auto max-w-xl space-y-4">
          <ChampionSearch onSelect={guess} exclude={guesses.map((c) => c.id)} shake={shake} />
          {guesses.length > 0 && (
            <div className="flex justify-center">
              <button
                className="hx-btn-ghost"
                onClick={() => {
                  sfx.defeat();
                  setGaveUp(true);
                }}
              >
                <Flag className="h-3.5 w-3.5" /> {L('Abandonner', 'Give up')}
              </button>
            </div>
          )}
        </div>
      )}
      {done && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: won ? 2.4 : 0 }} className="hx-panel relative mx-auto max-w-2xl overflow-hidden p-6 text-center" data-testid="challenge-result">
          <Confetti fire={won} />
          <Corners size={20} />
          <ChampionImage id={target.id} alt={target.name} className="mx-auto h-20 w-20 border-2 border-gold-3 shadow-gold" />
          <p className={`mt-3 flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-[0.3em] ${won ? 'text-magic' : 'text-ko'}`}>
            {won ? <Trophy className="h-4 w-4" /> : <Flag className="h-4 w-4" />} {won ? L('Défi relevé', 'Challenge beaten') : L('Champion révélé', 'Champion revealed')}
          </p>
          <h2 className="hx-title hx-gold-text mt-1 text-3xl font-black">{target.name}</h2>
          <pre className="mx-auto mt-4 w-fit whitespace-pre-wrap border border-gold-4/30 bg-void/60 px-4 py-3 font-mono text-xs text-gold-1/70">{shareText}</pre>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              className="hx-btn"
              onClick={async () => {
                sfx.click();
                if (await copyText(shareText)) {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1800);
                }
              }}
            >
              {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {L('Envoyer mon score', 'Send my score')}
            </button>
            <a href="#/defi" className="hx-btn hx-btn-magic" onClick={() => sfx.click()}>
              <Link2 className="h-4 w-4" /> {L('Créer mon propre défi', 'Create my own challenge')}
            </a>
          </div>
        </motion.div>
      )}
      <ClassicGrid rows={rows} fresh={fresh} targetId={target.id} />
      {rows.length > 0 && <Legend />}
    </div>
  );
}

export function FriendChallenge({ meta, code }: { meta: ModeMeta; code: string | null }) {
  const payload = useMemo(() => (code ? decodeChallenge(code) : null), [code]);
  return (
    <ModeShell meta={meta} daily={false} onDailyChange={() => {}} noSwitch epoch={false}>
      {code && !payload ? (
        <div className="hx-panel relative mx-auto max-w-lg p-6 text-center" data-testid="challenge-invalid">
          <Corners size={18} />
          <p className="font-display text-lg uppercase tracking-[0.18em] text-ko">{L('Lien de défi invalide', 'Invalid challenge link')}</p>
          <p className="mt-2 text-sm text-gold-1/70">{L('Le lien est incomplet ou abîmé. Demande à ton ami de te le renvoyer.', 'The link is incomplete or damaged. Ask your friend to send it again.')}</p>
          <a href="#/defi" className="hx-btn mt-4">
            {L('Créer un défi', 'Create a challenge')}
          </a>
        </div>
      ) : payload ? (
        <Player payload={payload} key={code} />
      ) : (
        <Creator />
      )}
    </ModeShell>
  );
}
