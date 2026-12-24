import { Download, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import { exportSave, readSave, restoreSave } from '../lib/backup';
import { L } from '../lib/i18n';
import { Corners } from './Deco';
import { Modal } from './Modal';

/** Sauvegarde de la progression dans un fichier, et restauration. */
export function SavePanel() {
  const input = useRef<HTMLInputElement>(null);
  const [data, setData] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState('');
  let found = 0;
  try {
    found = (JSON.parse(data?.['hx:found:v1'] ?? '[]') as string[]).length;
  } catch {
    /* liste illisible : on affiche zéro */
  }
  return (
    <div className="hx-panel relative p-5" data-testid="save-panel">
      <Corners size={18} />
      <h2 className="font-display text-lg font-bold text-gold-1">{L('Sauvegarde', 'Backup')}</h2>
      <p className="mt-2 text-sm text-gold-1/70">{L('Ta progression reste dans ce navigateur. Garde-la dans un fichier pour la retrouver sur un autre appareil.', 'Your progress stays in this browser. Keep it in a file to pick it up on another device.')}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="hx-btn-ghost" onClick={() => (sfx.click(), exportSave())} data-testid="save-export"><Download className="h-4 w-4" /> {L('Enregistrer un fichier', 'Save a file')}</button>
        <button className="hx-btn-ghost" onClick={() => input.current?.click()}><Upload className="h-4 w-4" /> {L('Charger un fichier', 'Load a file')}</button>
        <input
          ref={input}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            setError('');
            try {
              setData(await readSave(f));
            } catch (err) {
              setError((err as Error).message);
            }
          }}
          data-testid="save-input"
        />
      </div>
      {error && <p className="mt-3 text-sm font-bold text-ko" role="alert">{error}</p>}
      <Modal open={!!data} onClose={() => setData(null)} title={L('Charger cette sauvegarde ?', 'Load this save?')}>
        <div className="p-6">
          <p className="text-gold-1">{L(`Elle contient ${found} champions trouvés. Elle remplacera ta progression actuelle sur cet appareil.`, `It holds ${found} found champions. It will replace your current progress on this device.`)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="hx-btn hx-btn-magic" onClick={() => data && restoreSave(data)} data-testid="save-confirm">{L('Remplacer ma progression', 'Replace my progress')}</button>
            <button className="hx-btn" onClick={() => setData(null)}>{L('Annuler', 'Cancel')}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
