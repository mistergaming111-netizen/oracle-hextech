import { motion } from 'framer-motion';
import { Award, Check, Gem, Pencil, Search, Store, UserCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Avatar } from '../components/Avatar';
import { ChampionImage } from '../components/ChampionImage';
import { ChestOpener } from '../components/ChestOpener';
import { Corners, Ornament } from '../components/Deco';
import { SavePanel } from '../components/SavePanel';
import { WeeklyCard } from '../components/WeeklyCard';
import { CHAMPIONS } from '../data/champions';
import type { Route } from '../data/modes';
import { unlockedMap, ACHIEVEMENTS } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { L, locale } from '../lib/i18n';
import { BORDERS, TITLES, cosmeticById, equipped, isOwned, saveProfile, useProfile } from '../lib/profile';
import { normalize } from '../lib/text';

function foundIds(): string[] {
  try {
    return JSON.parse(localStorage.getItem('hx:found:v1') ?? '[]') as string[];
  } catch {
    return [];
  }
}

export function ProfilePage({ go }: { go: (r: Route) => void }) {
  const { profile, level, essence, owned, score } = useProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [q, setQ] = useState('');
  const found = useMemo(() => new Set(foundIds()), []);
  const unlockedAch = Object.keys(unlockedMap()).length;
  const avatars = CHAMPIONS.filter((c) => found.has(c.id) && (!q || normalize(c.name).includes(normalize(q))));
  void owned;

  const saveName = () => {
    const n = name.trim().slice(0, 20);
    if (n) saveProfile({ name: n });
    setEditing(false);
    sfx.click();
  };

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-10">
      <header className="text-center">
        <UserCircle className="mx-auto h-8 w-8 text-magic" />
        <h1 className="hx-title hx-gold-text mt-3 text-4xl font-black sm:text-5xl">{L('Profil', 'Profile')}</h1>
        <Ornament className="my-6" />
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {/* Carte d'invocateur */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="hx-panel relative overflow-hidden p-6" data-testid="profile-card">
            <Corners size={22} />
            {equipped('banner') !== 'splash' ? (
              <div className={`absolute inset-0 ${cosmeticById(`banner:${equipped('banner')}`)?.css ?? ''}`}><div className="absolute inset-0 bg-void/70" /></div>
            ) : profile.avatar && (
              <div className="absolute inset-0 opacity-25">
                <ChampionImage id={profile.avatar} variant="splash" className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-void-3 via-void-3/85 to-void-3/40" />
              </div>
            )}
            <div className="relative flex flex-col items-center gap-5 sm:flex-row">
              <Avatar profile={profile} size={112} />
              <div className="flex-1 text-center sm:text-left">
                {editing ? (
                  <div className="flex gap-2">
                    <input className="hx-input !py-2" value={name} maxLength={20} autoFocus onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && saveName()} data-testid="profile-name-input" />
                    <button className="hx-btn !px-4" onClick={saveName} aria-label={L('Enregistrer', 'Save')}>
                      <Check className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button className="group inline-flex items-center gap-2" onClick={() => setEditing(true)} data-testid="profile-name">
                    <span className="hx-title hx-gold-text text-3xl font-black">{profile.name}</span>
                    <Pencil className="h-4 w-4 text-gold-3 opacity-60 transition group-hover:opacity-100" />
                  </button>
                )}
                <p className="mt-1 font-display text-sm uppercase tracking-[0.2em] text-magic">{cosmeticById(profile.title)?.name}</p>
                <div className="mt-4">
                  <div className="flex items-baseline justify-between font-mono text-xs">
                    <span className="text-gold-1">
                      {L('Niveau', 'Level')} <span className="text-2xl font-bold text-magic">{level.level}</span>
                    </span>
                    <span className="text-gold-2/70">
                      {level.current}/{level.needed} XP
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden border border-gold-4/50 bg-void">
                    <motion.div className="h-full bg-gradient-to-r from-gold-4 via-gold-2 to-magic" initial={{ width: 0 }} animate={{ width: `${level.ratio * 100}%` }} transition={{ duration: 1, ease: 'easeOut' }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-6 grid grid-cols-3 gap-2 text-center">
              <div className="border border-gold-4/50 bg-void/60 p-3">
                <p className="font-mono text-lg font-bold text-gold-1">{score.toLocaleString(locale())}</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-2/60">XP {L('totale', 'total')}</p>
              </div>
              <div className="border border-gold-4/50 bg-void/60 p-3">
                <p className="flex items-center justify-center gap-1 font-mono text-lg font-bold text-magic">
                  <Gem className="h-4 w-4" /> {essence.toLocaleString(locale())}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-2/60">{L('Essence', 'Essence')}</p>
              </div>
              <div className="border border-gold-4/50 bg-void/60 p-3">
                <p className="flex items-center justify-center gap-1 font-mono text-lg font-bold text-gold-1">
                  <Award className="h-4 w-4 text-gold-3" /> {unlockedAch}/{ACHIEVEMENTS.length}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-2/60">{L('Succès', 'Achievements')}</p>
              </div>
            </div>
          </motion.div>

          {/* Bordures et titres */}
          <div className="hx-panel relative p-5">
            <Corners size={18} />
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="hx-title text-sm font-bold">{L('Bordure et titre', 'Border and title')}</h2>
              <button className="hx-btn-ghost" onClick={() => go('boutique')}>
                <Store className="h-3.5 w-3.5" /> {L('Boutique', 'Shop')}
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {BORDERS.filter((b) => isOwned(b.id, b.price)).map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    sfx.click();
                    saveProfile({ border: b.id });
                  }}
                  className={`flex flex-col items-center gap-1 border p-2 transition ${profile.border === b.id ? 'border-magic bg-magic/10' : 'border-gold-4/50 hover:border-gold-2'}`}
                  title={b.name}
                >
                  <Avatar profile={{ ...profile, border: b.id }} size={44} />
                  <span className="max-w-[72px] truncate text-[10px] text-gold-2">{b.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {TITLES.filter((t) => isOwned(t.id, t.price)).map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    sfx.click();
                    saveProfile({ title: t.id });
                  }}
                  className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${profile.title === t.id ? 'border-magic bg-magic/15 text-gold-1' : 'border-gold-4/50 text-gold-2 hover:border-gold-2'}`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          {/* Choix de l'avatar */}
          <div className="hx-panel relative p-5" data-testid="avatar-picker">
            <Corners size={18} />
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="hx-title text-sm font-bold">{L('Icône d’invocateur', 'Summoner icon')}</h2>
              <span className="font-mono text-xs text-gold-2/60">
                {found.size} {L('débloquée(s)', 'unlocked')}
              </span>
            </div>
            {found.size === 0 ? (
              <p className="text-sm text-gold-1/60">{L('Trouve des champions dans les modes de jeu pour débloquer leurs icônes.', 'Find champions in the game modes to unlock their icons.')}</p>
            ) : (
              <>
                <div className="relative mb-3">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-3" />
                  <input className="hx-input !py-2 pl-9 text-sm" value={q} onChange={(e) => setQ(e.target.value)} placeholder={L('Filtrer…', 'Filter…')} />
                </div>
                <div className="grid max-h-64 grid-cols-6 gap-2 overflow-y-auto pr-1 sm:grid-cols-8">
                  {avatars.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        sfx.click();
                        saveProfile({ avatar: c.id });
                      }}
                      className={`relative aspect-square border-2 transition ${profile.avatar === c.id ? 'border-magic shadow-magic' : 'border-gold-4/40 hover:border-gold-2'}`}
                      title={c.name}
                    >
                      <ChampionImage id={c.id} alt={c.name} className="h-full w-full" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <ChestOpener />
          <WeeklyCard />
          <SavePanel />
        </div>
      </div>
    </section>
  );
}
