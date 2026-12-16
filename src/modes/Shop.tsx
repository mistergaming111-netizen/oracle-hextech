import { motion } from 'framer-motion';
import { Check, Gem, Lock, Paintbrush, Store, Tag, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Avatar } from '../components/Avatar';
import { Corners, Ornament } from '../components/Deco';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { getLang, L, locale } from '../lib/i18n';
import { BORDERS, TITLES, buy, isOwned, saveProfile, useProfile, type Cosmetic } from '../lib/profile';
import { setTheme, THEMES, useTheme, type ThemeId } from '../lib/theme';

type Tab = 'themes' | 'borders' | 'titles';

function PriceButton({ id, price, owned, equipped, onEquip }: { id: string; price: number; owned: boolean; equipped: boolean; onEquip: () => void }) {
  const { essence } = useProfile();
  const [flash, setFlash] = useState(false);
  if (equipped)
    return (
      <span className="flex items-center justify-center gap-1.5 border border-magic bg-magic/15 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-1">
        <Check className="h-3.5 w-3.5" /> {L('Équipé', 'Equipped')}
      </span>
    );
  if (owned)
    return (
      <button className="hx-btn-ghost w-full justify-center" onClick={onEquip} data-testid="shop-equip">
        {L('Équiper', 'Equip')}
      </button>
    );
  const affordable = essence >= price;
  return (
    <button
      className={`flex w-full items-center justify-center gap-1.5 border py-2 font-mono text-sm font-bold transition ${flash ? 'hx-shake border-ko text-ko' : affordable ? 'border-gold-3 text-gold-1 hover:border-gold-1 hover:bg-gold-3/10' : 'border-gold-4/40 text-gold-2/40'}`}
      onClick={() => {
        if (buy(id, price)) {
          sfx.victory();
          unlock('shop_first');
          onEquip();
        } else {
          sfx.wrong();
          setFlash(true);
          window.setTimeout(() => setFlash(false), 500);
        }
      }}
      data-testid="shop-buy"
    >
      {affordable ? <Gem className="h-3.5 w-3.5 text-magic" /> : <Lock className="h-3.5 w-3.5" />} {price.toLocaleString(locale())}
    </button>
  );
}

export function Shop() {
  const [tab, setTab] = useState<Tab>('themes');
  const { profile, essence } = useProfile();
  const theme = useTheme();
  const lang = getLang() === 'en' ? 1 : 0;

  const equipTheme = (id: ThemeId) => {
    sfx.click();
    setTheme(id);
    if (id !== 'hextech') unlock('theme');
  };

  const tabs: { id: Tab; label: string; icon: typeof Store }[] = [
    { id: 'themes', label: L('Thèmes', 'Themes'), icon: Paintbrush },
    { id: 'borders', label: L('Bordures', 'Borders'), icon: UserRound },
    { id: 'titles', label: L('Titres', 'Titles'), icon: Tag },
  ];

  const cosmeticCard = (c: Cosmetic, preview: React.ReactNode, equipped: boolean, onEquip: () => void, i: number) => (
    <motion.div key={c.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="hx-panel relative flex flex-col gap-3 p-4" data-testid="shop-item">
      <Corners size={14} />
      <div className="flex h-24 items-center justify-center">{preview}</div>
      <p className="text-center font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-1">{c.name}</p>
      <PriceButton id={c.id} price={c.price} owned={isOwned(c.id, c.price)} equipped={equipped} onEquip={onEquip} />
    </motion.div>
  );

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-10">
      <header className="text-center">
        <Store className="mx-auto h-8 w-8 text-magic" />
        <h1 className="hx-title hx-gold-text mt-3 text-4xl font-black sm:text-5xl">{L('Boutique', 'Shop')}</h1>
        <p className="mt-2 text-sm text-gold-1/70">{L('Chaque point Hextech gagné te donne autant d’essence bleue à dépenser.', 'Every Hextech point you earn gives you the same amount of blue essence to spend.')}</p>
        <p className="mt-4 inline-flex items-center gap-2 border border-magic/50 bg-magic-deep/20 px-4 py-2 font-mono text-lg font-bold text-gold-1" data-testid="shop-essence">
          <Gem className="h-5 w-5 text-magic" /> {essence.toLocaleString(locale())}
        </p>
        <Ornament className="my-6" />
      </header>

      <div className="mx-auto mb-8 flex max-w-md border border-gold-4/50" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              sfx.click();
              setTab(t.id);
            }}
            className={`flex flex-1 items-center justify-center gap-1.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition ${tab === t.id ? 'bg-magic/15 text-gold-1' : 'text-gold-2/60 hover:text-gold-1'}`}
            data-testid={`shop-tab-${t.id}`}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'themes' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((t, i) => {
            const id = `theme:${t.id}`;
            const p = t.palette;
            const rgb = (k: string) => `rgb(${p[k]})`;
            return (
              <motion.div key={t.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="hx-panel relative flex flex-col gap-3 p-4" data-testid="shop-theme">
                <Corners size={14} />
                <div className="relative h-28 overflow-hidden border" style={{ background: `linear-gradient(160deg, ${rgb('void-2')}, ${rgb('void')})`, borderColor: rgb('gold-4') }}>
                  <div className="absolute inset-x-4 top-4 h-3" style={{ background: `linear-gradient(90deg, ${rgb('gold-1')}, ${rgb('gold-3')})` }} />
                  <div className="absolute left-4 top-10 h-2 w-1/2" style={{ background: rgb('gold-2'), opacity: 0.6 }} />
                  <div className="absolute bottom-4 left-4 h-7 w-24 border" style={{ borderColor: rgb('magic'), background: rgb('void-teal'), boxShadow: `0 0 18px -4px ${rgb('magic')}` }} />
                  <div className="absolute bottom-4 right-4 h-7 w-7 rotate-45 border" style={{ borderColor: rgb('gold-3'), background: rgb('magic') }} />
                </div>
                <div className="text-center">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-gold-1">{t.name[lang]}</p>
                  <p className="text-xs text-gold-2/70">{t.desc[lang]}</p>
                </div>
                <PriceButton id={id} price={t.price} owned={isOwned(id, t.price)} equipped={theme === t.id} onEquip={() => equipTheme(t.id)} />
              </motion.div>
            );
          })}
        </div>
      )}

      {tab === 'borders' && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BORDERS.map((b, i) =>
            cosmeticCard(b, <Avatar profile={{ ...profile, border: b.id }} size={72} />, profile.border === b.id, () => {
              sfx.click();
              saveProfile({ border: b.id });
            }, i),
          )}
        </div>
      )}

      {tab === 'titles' && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {TITLES.map((t, i) =>
            cosmeticCard(
              t,
              <span className="text-center font-display text-base uppercase tracking-[0.18em] text-magic">« {t.name} »</span>,
              profile.title === t.id,
              () => {
                sfx.click();
                saveProfile({ title: t.id });
              },
              i,
            ),
          )}
        </div>
      )}
    </section>
  );
}
