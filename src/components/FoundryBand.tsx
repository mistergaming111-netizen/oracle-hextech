import { ArrowRight } from 'lucide-react';
import type { Route } from '../data/modes';
import { sfx } from '../lib/audio';
import { contractsReady, gift, mission, passReady, useFoundry, vats, vatsReady } from '../lib/foundry';
import { L } from '../lib/i18n';
import { Corners } from './Deco';
import { VatSvg } from './VatSvg';

/** Bandeau de l'accueil : dit en une phrase ce qui attend à la Fonderie. */
export function FoundryBand({ go }: { go: (r: Route) => void }) {
  useFoundry(true);
  const m = mission();
  const v = vatsReady();
  const c = contractsReady();
  const p = passReady();
  const news = [
    gift().ready && L('ton cadeau du jour', 'your daily gift'),
    v > 0 && L(`${v} ${v > 1 ? 'cristaux prêts' : 'cristal prêt'}`, `${v} ripe crystal${v > 1 ? 's' : ''}`),
    m && m.back <= Date.now() && L('une mission terminée', 'a finished mission'),
    c > 0 && L(`${c} contrat${c > 1 ? 's' : ''} à encaisser`, `${c} contract${c > 1 ? 's' : ''} to claim`),
    p > 0 && L(`${p} palier${p > 1 ? 's' : ''} du passe`, `${p} pass tier${p > 1 ? 's' : ''}`),
  ].filter(Boolean);
  return (
    <button onClick={() => (sfx.click(), go('fonderie'))} className="hx-panel group relative flex w-full items-center gap-5 p-4 text-left transition hover:border-gold-2 sm:p-5" data-testid="foundry-band">
      <Corners size={18} />
      <span className="hidden shrink-0 gap-1 sm:flex">{vats().vats.slice(0, 3).map((x, i) => <VatSvg key={i} vat={x} className="h-20 w-16" />)}</span>
      <span className="flex-1">
        <span className="block font-display text-2xl font-bold text-gold-1">{L('La Fonderie', 'The Foundry')}</span>
        <span className="mt-1 block text-sm text-gold-1/70">{news.length ? `${L('T’attendent :', 'Waiting for you:')} ${news.join(', ')}.` : L('Fais pousser des cristaux, envoie tes champions en mission et avance dans le passe du mois.', 'Grow crystals, send your champions on missions and move up the monthly pass.')}</span>
      </span>
      <ArrowRight className="h-6 w-6 shrink-0 text-magic transition-transform group-hover:translate-x-1" />
    </button>
  );
}
