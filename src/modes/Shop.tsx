import { motion } from 'framer-motion';
import { Check, Flag, Gem, Lock, MousePointer2, Package, Paintbrush, PartyPopper, Tag, UserRound, Zap, type LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Avatar } from '../components/Avatar';
import { useChests } from '../components/ChestOpener';
import { Corners } from '../components/Deco';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { BIT_COLORS, drawBit } from '../lib/bits';
import { giveBonusChest, openMaster } from '../lib/chests';
import { addOre, boostLeft, fmtLeft, ORES, startBoost, useFoundry, vats } from '../lib/foundry';
import { getLang, L, locale } from '../lib/i18n';
import { BANNERS, BORDERS, buy, BURSTS, equip, equipped, isOwned, ownedSet, saveProfile, spendEssence, TITLES, TRAILS, useProfile, type Cosmetic, type Slot } from '../lib/profile';
import { setTheme, THEMES, useTheme } from '../lib/theme';

type Tab = 'items' | 'themes' | 'bursts' | 'trails' | 'borders' | 'banners' | 'titles';
const num = (n: number) => n.toLocaleString(locale());

function PriceButton({ price, owned, on, onBuy, onEquip }: { price: number; owned: boolean; on: boolean; onBuy: () => boolean; onEquip?: () => void }) {
  const { essence } = useProfile();
  const [flash, setFlash] = useState(false);
  if (on) return <span className="flex items-center justify-center gap-1.5 border border-magic bg-magic/15 py-2 text-sm font-bold text-gold-1"><Check className="h-4 w-4" /> {L('Équipé', 'Equipped')}</span>;
  if (owned) return <button className="hx-btn-ghost w-full justify-center" onClick={onEquip} data-testid="shop-equip">{L('Équiper', 'Equip')}</button>;
  const ok = essence >= price;
  return (
    <button
      className={`flex w-full items-center justify-center gap-1.5 border py-2 font-mono text-sm font-bold transition ${flash ? 'hx-shake border-ko text-ko' : ok ? 'border-gold-3 text-gold-1 hover:border-gold-1 hover:bg-gold-3/10' : 'border-gold-4/40 text-gold-2/60'}`}
      onClick={() => {
        if (onBuy()) {
          sfx.collect();
          unlock('shop_first');
          if (ownedSet().size >= 10) unlock('shop_10');
        } else {
          sfx.wrong();
          setFlash(true);
          window.setTimeout(() => setFlash(false), 500);
        }
      }}
      data-testid="shop-buy"
    >
      {ok ? <Gem className="h-3.5 w-3.5 text-magic" /> : <Lock className="h-3.5 w-3.5" />} {num(price)}
    </button>
  );
}

/** Aperçu animé d'un éclat de victoire ou d'une traînée. */
function BitPreview({ kind, line }: { kind: string; line?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext('2d')!;
    const colors = (BIT_COLORS[kind] ?? BIT_COLORS.shard)();
    g.clearRect(0, 0, 200, 110);
    if (kind === 'none') return;
    for (let i = 0; i < 13; i++) {
      g.save();
      if (line) {
        g.globalAlpha = 0.25 + (i / 13) * 0.75;
        g.translate(16 + i * 13, 74 - Math.sin(i / 2.6) * 26);
      } else {
        const a = (i / 13) * 6.283;
        const d = 22 + (i % 3) * 16;
        g.translate(100 + Math.cos(a) * d * 1.4, 55 + Math.sin(a) * d * 0.75);
      }
      g.rotate(i * 1.3);
      drawBit(g, kind, line ? 4 + i * 0.55 : 7 + (i % 3) * 3, colors[i % colors.length]);
      g.restore();
    }
  }, [kind, line]);
  return <canvas ref={ref} width={200} height={110} className="h-full w-full object-contain" aria-hidden />;
}

export function Shop() {
  const [tab, setTab] = useState<Tab>('items');
  const { profile, essence } = useProfile();
  const theme = useTheme();
  useFoundry(true);
  const chests = useChests();
  const [won, setWon] = useState('');
  const lang = getLang() === 'en' ? 1 : 0;
  const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
    { id: 'items', label: L('Objets', 'Items'), icon: Package },
    { id: 'themes', label: L('Thèmes', 'Themes'), icon: Paintbrush },
    { id: 'bursts', label: L('Victoires', 'Victories'), icon: PartyPopper },
    { id: 'trails', label: L('Traînées', 'Trails'), icon: MousePointer2 },
    { id: 'borders', label: L('Bordures', 'Borders'), icon: UserRound },
    { id: 'banners', label: L('Bannières', 'Banners'), icon: Flag },
    { id: 'titles', label: L('Titres', 'Titles'), icon: Tag },
  ];
  const bag = vats().bag;
  const items: { id: string; name: string; note: string; price: number; have: string; icon: React.ReactNode; use: () => void }[] = [
    { id: 'chest', name: L('Coffre Hextech', 'Hextech chest'), note: L('Essence ou cosmétique, à ouvrir sur ton profil.', 'Essence or a cosmetic, opened on your profile.'), price: 240, have: chests ? L(`${chests} à ouvrir`, `${chests} to open`) : '', icon: <Package className="h-12 w-12 text-gold-2" />, use: () => giveBonusChest() },
    {
      id: 'master', name: L('Coffre de maître', 'Master chest'), note: L('Un cosmétique à coup sûr, tant qu’il t’en manque.', 'A guaranteed cosmetic while you are missing any.'), price: 1200, have: won, icon: <Package className="h-14 w-14 text-magic drop-shadow-[0_0_12px_rgb(var(--magic))]" />,
      use: () => {
        const r = openMaster();
        setWon(r.kind === 'cosmetic' ? r.item.name : `+${r.amount}`);
      },
    },
    { id: 'boost', name: L('Surcharge', 'Overcharge'), note: L('Essence doublée sur toutes tes parties pendant 24 h.', 'Double essence on all your games for 24 hours.'), price: 350, have: boostLeft() ? fmtLeft(boostLeft()) : '', icon: <Zap className="h-12 w-12 text-gold-1" />, use: () => startBoost(24) },
    ...ORES.slice(1).map((o) => ({
      id: o.id, name: `3 × ${o.name}`, note: L(`À charger dans tes cuves. Chacun rapporte ${o.gives}.`, `Load them into your vats. Each gives ${o.gives}.`), price: Math.round((o.price * 2.7) / 10) * 10, have: bag[o.id] ? L(`${bag[o.id]} en stock`, `${bag[o.id]} in stock`) : '',
      icon: <span className="hx-diamond h-14 w-14" style={{ background: `linear-gradient(160deg, #fff, ${o.color} 35%, ${o.dark})` }} />, use: () => addOre(o.id, 3),
    })),
  ];
  const card = (key: string, preview: React.ReactNode, name: string, note: string | null, button: React.ReactNode, i: number) => (
    <motion.div key={key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.03 }} className="hx-panel relative flex flex-col gap-3 p-4" data-testid="shop-item">
      <Corners size={14} />
      <div className="flex h-28 items-center justify-center overflow-hidden">{preview}</div>
      <div className="flex-1 text-center">
        <p className="font-display text-sm font-bold text-gold-1">{name}</p>
        {note && <p className="mt-1 text-xs leading-snug text-gold-2/80">{note}</p>}
      </div>
      {button}
    </motion.div>
  );
  const shelf = (list: Cosmetic[], isOn: (c: Cosmetic) => boolean, preview: (c: Cosmetic) => React.ReactNode, wear: (c: Cosmetic) => void) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {list.filter((c) => c.price >= 0 || isOwned(c.id)).map((c, i) =>
        card(c.id, preview(c), c.name, null, <PriceButton price={c.price} owned={isOwned(c.id, c.price)} on={isOn(c)} onBuy={() => buy(c.id, c.price) && (wear(c), true)} onEquip={() => (sfx.click(), wear(c))} />, i),
      )}
    </div>
  );
  const slot = (s: Slot) => ({ on: (c: Cosmetic) => equipped(s) === c.id.split(':')[1], wear: (c: Cosmetic) => equip(s, c.id) });

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="hx-title hx-gold-text text-4xl font-black sm:text-5xl">{L('Boutique', 'Shop')}</h1>
          <p className="mt-2 max-w-xl text-gold-1/70">{L('Chaque point gagné te donne autant d’essence. La Fonderie et les coffres en donnent aussi.', 'Every point you earn gives you as much essence. The Foundry and chests give some too.')}</p>
        </div>
        <span className="flex items-center gap-2 border border-magic/50 bg-magic-deep/20 px-5 py-3 font-mono text-xl font-bold text-gold-1" data-testid="shop-essence"><Gem className="h-5 w-5 text-magic" /> {num(essence)}</span>
      </header>

      <div className="mb-8 flex flex-wrap gap-1.5" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => (sfx.click(), setTab(t.id))} className={`flex items-center gap-2 border px-4 py-2.5 text-sm font-bold transition ${tab === t.id ? 'border-magic bg-magic/15 text-gold-1' : 'border-gold-4/50 text-gold-2 hover:border-gold-2 hover:text-gold-1'}`} data-testid={`shop-tab-${t.id}`}>
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'items' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((it, i) => card(it.id, it.icon, it.name, it.note, <div><p className="mb-2 h-4 text-center font-mono text-xs text-magic" data-testid={`have-${it.id}`}>{it.have}</p><PriceButton price={it.price} owned={false} on={false} onBuy={() => spendEssence(it.price) && (it.use(), true)} /></div>, i))}
        </div>
      )}
      {tab === 'themes' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((t, i) => {
            const rgb = (k: string) => `rgb(${t.palette[k]})`;
            const wear = () => {
              setTheme(t.id);
              if (t.id !== 'hextech') unlock('theme');
            };
            return card(
              t.id,
              <div className="relative h-full w-full overflow-hidden border" style={{ background: `linear-gradient(160deg, ${rgb('void-2')}, ${rgb('void')})`, borderColor: rgb('gold-4') }}>
                <div className="absolute inset-x-4 top-4 h-3" style={{ background: `linear-gradient(90deg, ${rgb('gold-1')}, ${rgb('gold-3')})` }} />
                <div className="absolute left-4 top-10 h-2 w-1/2" style={{ background: rgb('gold-2'), opacity: 0.6 }} />
                <div className="absolute bottom-4 left-4 h-7 w-24 border" style={{ borderColor: rgb('magic'), background: rgb('void-teal'), boxShadow: `0 0 18px -4px ${rgb('magic')}` }} />
                <div className="absolute bottom-4 right-4 h-7 w-7 rotate-45 border" style={{ borderColor: rgb('gold-3'), background: rgb('magic') }} />
              </div>,
              t.name[lang], t.desc[lang],
              <PriceButton price={t.price} owned={isOwned(`theme:${t.id}`, t.price)} on={theme === t.id} onBuy={() => buy(`theme:${t.id}`, t.price) && (wear(), true)} onEquip={() => (sfx.click(), wear())} />, i,
            );
          })}
        </div>
      )}
      {tab === 'bursts' && shelf(BURSTS, slot('burst').on, (c) => <BitPreview kind={c.id.split(':')[1]} />, slot('burst').wear)}
      {tab === 'trails' && shelf(TRAILS, slot('trail').on, (c) => (c.id === 'trail:none' ? <MousePointer2 className="h-9 w-9 text-gold-4" /> : <BitPreview kind={c.id.split(':')[1]} line />), slot('trail').wear)}
      {tab === 'borders' && shelf(BORDERS, (c) => profile.border === c.id, (c) => <Avatar profile={{ ...profile, border: c.id }} size={76} />, (c) => saveProfile({ border: c.id }))}
      {tab === 'banners' && shelf(BANNERS, slot('banner').on, (c) => <span className={`h-full w-full border border-gold-4/50 ${c.css ?? 'bg-gradient-to-r from-void-teal to-void'}`} />, slot('banner').wear)}
      {tab === 'titles' && shelf(TITLES, (c) => profile.title === c.id, (c) => <span className="px-2 text-center font-display text-base text-magic">{c.name}</span>, (c) => saveProfile({ title: c.id }))}
    </section>
  );
}
