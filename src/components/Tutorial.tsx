import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CHAMPION_BY_ID } from '../data/champions';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { compareChampions } from '../lib/compare';
import { L } from '../lib/i18n';
import { ClassicGrid } from '../modes/ClassicMode';
import { ChampionImage } from './ChampionImage';
import { Modal } from './Modal';

const TARGET = 'Lux';
const SCRIPT = ['Darius', 'Garen', 'Lux'];

export function tutorialSeen() {
  return localStorage.getItem('hx:tutorial') === '1';
}

/** Première partie guidée : trois essais scénarisés au Classique pour apprendre à lire les tuiles. */
export function Tutorial({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const target = CHAMPION_BY_ID[TARGET];
  const guesses = SCRIPT.slice(0, Math.max(0, step - 1)).map((id) => CHAMPION_BY_ID[id]);
  const rows = useMemo(() => [...guesses].reverse().map((c) => ({ c, cells: compareChampions(c, target) })), [guesses, target]);
  const fresh = useMemo(() => new Set(guesses.length ? [guesses[guesses.length - 1].id] : []), [guesses]);

  const TEXTS = [
    {
      title: L('Bienvenue dans les Archives !', 'Welcome to the Archives!'),
      body: L(
        'Oracle Hextech propose 23 modes pour deviner les champions de League of Legends. On commence par le Classique : un champion mystère est tiré, et tu dois le retrouver grâce à ses attributs.',
        'Oracle Hextech offers 23 modes to guess League of Legends champions. Let’s start with Classic: a mystery champion is drawn, and you have to find it from its attributes.',
      ),
    },
    {
      title: L('Premier essai : Darius', 'First guess: Darius'),
      body: L('Propose un champion pour révéler ses tuiles. Essayons Darius.', 'Guess a champion to reveal its tiles. Let’s try Darius.'),
    },
    {
      title: L('Lis les couleurs', 'Read the colours'),
      body: L(
        'Rouge : aucun point commun. Orange : en partie commun. Vert : identique. La flèche de l’année indique que le champion mystère est sorti plus tôt ou plus tard. Ici, le mystère est plus ancien que Darius ⬇️… et pas de Noxus !',
        'Red: nothing in common. Orange: partly shared. Green: identical. The year arrow tells you whether the mystery champion came out earlier or later. Here it is older than Darius ⬇️… and not from Noxus!',
      ),
    },
    {
      title: L('Deuxième essai : Garen', 'Second guess: Garen'),
      body: L(
        'Garen vient de Demacia et la tuile Régions devient verte : notre champion mystère est demacien ! Le genre est rouge : c’est donc une femme. Qui est une Demacienne sortie en 2010 ?',
        'Garen is from Demacia and the Regions tile turns green: our mystery champion is Demacian! The gender is red, so it’s a woman. Which Demacian woman came out in 2010?',
      ),
    },
    {
      title: L('Victoire !', 'Victory!'),
      body: L(
        'C’était Lux ! Tu sais lire le Classique. Les autres modes utilisent d’autres indices (splash zoomé, citations, émojis…) mais le principe reste le même. Bonne chasse, invocateur !',
        'It was Lux! You can now read Classic. The other modes use other clues (zoomed splashes, quotes, emojis…) but the idea is the same. Happy hunting, summoner!',
      ),
    },
  ];

  const t = TEXTS[Math.min(step, TEXTS.length - 1)];
  const nextLabel = step === 1 ? `${L('Essayer', 'Try')} Darius` : step === 2 ? `${L('Essayer', 'Try')} Garen` : step === 3 ? `${L('Essayer', 'Try')} Lux` : step >= 4 ? L('Terminer', 'Finish') : L('C’est parti', 'Let’s go');

  const advance = () => {
    if (step >= 4) {
      sfx.victory();
      unlock('tutorial');
      localStorage.setItem('hx:tutorial', '1');
      onClose();
      window.setTimeout(() => setStep(0), 400);
      return;
    }
    sfx.click();
    setStep((s) => s + 1);
  };

  return (
    <Modal open={open} onClose={onClose} title={L('Tutoriel', 'Tutorial')} wide>
      <div className="p-5 sm:p-6" data-testid="tutorial">
        <div className="mb-4 flex gap-1.5">
          {TEXTS.map((_, i) => (
            <span key={i} className={`h-1 flex-1 ${i <= step ? 'bg-gradient-to-r from-gold-3 to-magic' : 'bg-gold-4/30'}`} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex gap-4">
            <span className="hx-diamond flex h-12 w-12 shrink-0 items-center justify-center bg-gradient-to-b from-gold-2 to-gold-4">
              <span className="hx-diamond flex h-11 w-11 items-center justify-center bg-void">
                {step >= 4 ? <Sparkles className="h-5 w-5 text-magic" /> : <GraduationCap className="h-5 w-5 text-magic" />}
              </span>
            </span>
            <div>
              <h3 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-gold-1">{t.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gold-1/80">{t.body}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        {step >= 4 && (
          <div className="mt-4 flex items-center justify-center gap-3">
            <ChampionImage id={TARGET} alt="Lux" className="h-16 w-16 border-2 border-ok shadow-gold" />
          </div>
        )}
        <div className="-mx-2">
          <ClassicGrid rows={rows} fresh={fresh} targetId={TARGET} />
        </div>
        <div className="mt-5 flex justify-end">
          <button className="hx-btn hx-btn-magic" onClick={advance} data-testid="tutorial-next">
            {nextLabel} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
}
