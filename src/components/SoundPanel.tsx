import { Bell, Factory, Music, Volume2, VolumeX, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { unlock } from '../lib/achievements';
import { sfx } from '../lib/audio';
import { humWanted, startHum, stopHum } from '../lib/hum';
import { L } from '../lib/i18n';
import { setMuted, setVolume, useMixer, type Bus } from '../lib/mixer';
import { setTrack, startMusic, stopMusic, TRACKS, useMusic } from '../lib/music';
import { Modal } from './Modal';

function Switch({ on, onChange, label, testid }: { on: boolean; onChange: (v: boolean) => void; label: string; testid: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} data-testid={testid} className={`relative h-7 w-14 shrink-0 border transition-colors ${on ? 'border-magic bg-magic/30' : 'border-gold-4/60 bg-void'}`}>
      <span className={`hx-diamond absolute left-1 top-[3px] h-5 w-5 transition-transform ${on ? 'translate-x-6 bg-magic' : 'bg-gold-4'}`} />
    </button>
  );
}

/** Pupitre de réglage des sons. */
export function SoundPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { muted, volumes } = useMixer();
  const music = useMusic();
  const [hum, setHum] = useState(humWanted);
  const rows: { bus: Bus; icon: LucideIcon; name: string; note: string; on?: boolean; toggle?: (v: boolean) => void; test?: () => void }[] = [
    { bus: 'music', icon: Music, name: L('Musique', 'Music'), note: L('Quatre morceaux au choix', 'Four tracks to choose from'), on: music.on, toggle: (v) => (v ? (startMusic(), unlock('music')) : stopMusic()) },
    { bus: 'hum', icon: Factory, name: L('Machinerie', 'Machinery'), note: L('Le noyau qui ronronne, les soupapes', 'The humming core, the valves'), on: hum, toggle: (v) => (setHum(v), v ? startHum() : stopHum()) },
    { bus: 'sfx', icon: Bell, name: L('Effets', 'Effects'), note: L('Cristaux, enclume, victoires', 'Crystals, anvil, victories'), test: () => sfx.correct() },
  ];
  return (
    <Modal open={open} onClose={onClose} title={L('Sons', 'Sound')}>
      <div className="p-5 sm:p-6" data-testid="sound-panel">
        <button className={`hx-btn w-full justify-center ${muted ? 'hx-btn-magic' : ''}`} onClick={() => setMuted(!muted)} data-testid="panel-mute">
          {muted ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />} {muted ? L('Remettre le son', 'Turn sound back on') : L('Tout couper', 'Mute everything')}
        </button>
        <ul className={`mt-3 divide-y divide-gold-4/30 transition-opacity ${muted ? 'opacity-50' : ''}`}>
          {rows.map((r) => (
            <li key={r.bus} className="py-4">
              <div className="flex items-center gap-3">
                <r.icon className="h-5 w-5 shrink-0 text-magic" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-bold text-gold-1">{r.name}</span>
                  <span className="block text-sm text-gold-2/80">{r.note}</span>
                </span>
                {r.toggle && <Switch on={!!r.on} onChange={r.toggle} label={r.name} testid={`switch-${r.bus}`} />}
              </div>
              <input type="range" min={0} max={100} value={Math.round(volumes[r.bus] * 100)} onChange={(e) => (setVolume(r.bus, Number(e.target.value) / 100), unlock('mixer'))} onPointerUp={r.test} aria-label={`${L('Volume', 'Volume')} : ${r.name}`} className="hx-range mt-3 w-full" style={{ '--v': `${volumes[r.bus] * 100}%` } as React.CSSProperties} data-testid={`volume-${r.bus}`} />
              {r.bus === 'music' && (
                <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {TRACKS.map((t) => (
                    <button key={t.id} aria-pressed={music.track === t.id} onClick={() => (setTrack(t.id), startMusic())} className={`border px-3 py-2 text-left ${music.track === t.id ? 'border-magic bg-magic/10' : 'border-gold-4/40 hover:border-gold-2'}`} data-testid={`track-${t.id}`}>
                      <span className="block text-sm font-bold text-gold-1">{t.name}</span>
                      <span className="block text-xs text-gold-2/80">{t.note}</span>
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
