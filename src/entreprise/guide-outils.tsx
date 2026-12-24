/** Les pièces communes aux questions du parcours : grandes réponses, effet immédiat. */
import { useMemo, type ReactNode } from 'react';
import { entreeDe, simuler } from './finance.ts';
import type { CleModule } from './reference.ts';
import { argentEnClair } from './parcours.ts';
import { useAtelier } from './champs.tsx';
import { Picto } from './dessins.tsx';
import { Courbes, TEINTES } from './graphes.tsx';

/** De grandes réponses à cliquer : boutons radio, ou cases à cocher quand `v` est une liste. */
export function Cartes({ legende, v, ch, options, images = false }: { /** Vrai : l’image porte le nom de la réponse. Sinon, le nom de chaque image. */ images?: boolean | Record<string, string>; legende: string; v: string | string[]; ch: (v: string) => void; options: [string, string, string?][] }) {
  return (
    <fieldset className={`gui-cartes${images ? ' gui-cartes--images' : ''}`}>
      <legend className="ate-cache">{legende}</legend>
      {options.map(([k, titre, texte]) => { const oui = Array.isArray(v) ? v.includes(k) : v === k; return (
        <label key={k} className={oui ? 'est-choisi' : ''}>
          <input type={Array.isArray(v) ? 'checkbox' : 'radio'} name="gui-cartes" checked={oui} onChange={() => ch(k)} />
          <span><b>{titre}</b>{texte && <small>{texte}</small>}</span>
          {images && <Picto n={images === true ? k : images[k] ?? 'ecrit'} />}
        </label>); })}
    </fieldset>
  );
}
/** Ce que la réponse donne, dit aussitôt. */
export const Aussitot = ({ children, ton = '' }: { children: ReactNode; ton?: '' | 'attention' }) => <div className={`gui-aussitot${ton ? ` gui-aussitot--${ton}` : ''}`} role="status">{children}</div>;
/** Le porteur a déjà détaillé ce point ailleurs : on ne l'écrase pas avec une réponse rapide. */
export function DejaDetaille({ children, module, bouton }: { children: ReactNode; module: CleModule; bouton: string }) {
  const { aller } = useAtelier();
  return <div className="gui-aussitot"><p>{children}</p><button type="button" className="ate-lien" onClick={() => aller(module)}>{bouton}</button></div>;
}

export function Resultat({ courbe = false }: { courbe?: boolean }) {
  const { p } = useAtelier();
  const r = useMemo(() => simuler(entreeDe(p), 'confirmes'), [p]);
  const a = argentEnClair(p, r);
  return <Aussitot><p>{a.avant} <b>{a.gros}</b>. {a.apres}</p>{courbe && <Courbes titre="Votre argent, mois par mois" hauteur={190} dates={r.mois.map((m) => m.date)} series={[{ nom: 'Trésorerie', valeurs: r.mois.map((m) => m.tresorerie), couleur: TEINTES[0], tirets: '', epaisseur: 3 }]} />}</Aussitot>;
}
