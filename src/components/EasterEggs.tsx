import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

/** Secrets : code Konami (pluie de champignons) et « poro » tapé au clavier (poro qui traverse l'écran). */
export function EasterEggs() {
  const [rain, setRain] = useState(0);
  const [poro, setPoro] = useState(0);

  useEffect(() => {
    let keys: string[] = [];
    let typed = '';
    const on = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => keys[i] === k)) {
        keys = [];
        unlock('egg_konami');
        sfx.victory();
        setRain((r) => r + 1);
      }
      if (e.key.length === 1) {
        typed = (typed + e.key.toLowerCase()).slice(-4);
        if (typed === 'poro') {
          typed = '';
          unlock('egg_poro');
          sfx.correct();
          setPoro((p) => p + 1);
        }
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);

  return createPortal(
    <>
      <AnimatePresence>
        {rain > 0 && (
          <motion.div key={`rain-${rain}`} className="pointer-events-none fixed inset-0 z-[130] overflow-hidden" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onAnimationComplete={() => window.setTimeout(() => setRain(0), 3200)} data-testid="egg-rain">
            {Array.from({ length: 36 }, (_, i) => (
              <motion.span
                key={i}
                className="absolute text-3xl"
                style={{ left: `${(i * 37) % 100}%` }}
                initial={{ y: -60, rotate: 0 }}
                animate={{ y: '110vh', rotate: 360 }}
                transition={{ duration: 2.2 + (i % 5) * 0.35, delay: (i % 9) * 0.12, ease: 'easeIn' }}
              >
                {i % 3 === 0 ? '🍄' : i % 3 === 1 ? '✨' : '💠'}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {poro > 0 && (
          <motion.div
            key={`poro-${poro}`}
            className="pointer-events-none fixed bottom-6 z-[130] text-6xl"
            initial={{ x: '-15vw' }}
            animate={{ x: '110vw' }}
            transition={{ duration: 4, ease: 'linear' }}
            onAnimationComplete={() => setPoro(0)}
            data-testid="egg-poro"
          >
            <motion.span className="inline-block" animate={{ y: [0, -36, 0] }} transition={{ duration: 0.5, repeat: 8 }}>
              🐾
            </motion.span>
            <span className="ml-2 align-middle font-display text-base text-gold-1">poro !</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body,
  );
}

/** Onde de surcharge hextech (logo cliqué 7 fois). */
export function HextechBurst({ trigger }: { trigger: number }) {
  return createPortal(
    <AnimatePresence>
      {trigger > 0 && (
        <motion.div key={trigger} className="pointer-events-none fixed inset-0 z-[130] flex items-center justify-center" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.6, delay: 0.4 }} data-testid="egg-burst">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border-2 border-magic"
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{ width: '160vmax', height: '160vmax', opacity: 0 }}
              transition={{ duration: 1.4, delay: i * 0.18, ease: 'easeOut' }}
              style={{ boxShadow: '0 0 60px rgb(var(--magic) / .8), inset 0 0 60px rgb(var(--magic) / .6)' }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
