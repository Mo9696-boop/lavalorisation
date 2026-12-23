/** Les champs et blocs partagés de l'atelier, et le contexte que lisent les modules. */
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { Nb, OuiNon, Projet, RessourceGardee } from './modele.ts';
import { HORIZON } from './modele.ts';
import type { CleModule } from './reference.ts';
import type { DonneesAtelier } from './donnees.ts';
import { dateDuMois } from './finance.ts';
import { majuscule, moisLong, nombre } from './format.ts';

export interface Atelier {
  p: Projet;
  /** Modifie une copie du projet. */
  maj: (f: (d: Projet) => void) => void;
  /** Même chose pour une suppression : propose « Annuler » pendant quelques secondes. */
  retirer: (quoi: string, f: (d: Projet) => void) => void;
  dire: (message: string) => void;
  /** `suite` : une place dans l'écran, par exemple le numéro d'une question. */
  aller: (m: CleModule, suite?: string) => void;
  donnees: DonneesAtelier | null;
  erreurDonnees: boolean;
  garder: (r: Omit<RessourceGardee, 'id'>) => void;
}
export const Contexte = createContext<Atelier>(null as unknown as Atelier);
export const useAtelier = () => useContext(Contexte);

/* ------------------------------------------------------------------ */

interface Commun { l: string; aide?: ReactNode; large?: boolean }
function Champ({ l, aide, large, id, erreur, children }: Commun & { id: string; erreur?: string; children: ReactNode }) {
  return (
    <div className={`ch${large ? ' ch--large' : ''}`}>
      <label htmlFor={id}>{l}</label>
      {children}
      {aide && <p className="ch-aide" id={`${id}-a`}>{aide}</p>}
      {erreur && <p className="ch-erreur" role="alert">{erreur}</p>}
    </div>
  );
}

export function Texte({ v, ch, type = 'text', options, ph, max = 300, ...c }: Commun & { v: string; ch: (v: string) => void; type?: 'text' | 'date' | 'month' | 'url'; options?: string[]; ph?: string; max?: number }) {
  const id = useId();
  return (
    <Champ {...c} id={id}>
      <input id={id} type={type} value={v} maxLength={type === 'text' || type === 'url' ? max : undefined} placeholder={ph} list={options ? `${id}-o` : undefined} aria-describedby={c.aide ? `${id}-a` : undefined} onChange={(e) => ch(e.target.value)} />
      {options && <datalist id={`${id}-o`}>{options.map((o) => <option key={o} value={o} />)}</datalist>}
    </Champ>
  );
}
export function Zone({ v, ch, lignes = 3, ph, ...c }: Commun & { v: string; ch: (v: string) => void; lignes?: number; ph?: string }) {
  const id = useId();
  return (
    <Champ {...c} id={id}>
      <textarea id={id} value={v} rows={lignes} maxLength={3000} placeholder={ph} aria-describedby={c.aide ? `${id}-a` : undefined} onChange={(e) => ch(e.target.value)} />
    </Champ>
  );
}
export function lireNombre(t: string): number | null | undefined {
  const s = t.replace(/[\s\u00a0\u202f€%]/g, '').replace(',', '.').replace('\u2212', '-');
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
}
const ecrire = (v: Nb) => (v === null ? '' : nombre(v, 4));
export function Nombre({ v, ch, unite, min = 0, max = 1e12, ph, ...c }: Commun & { v: Nb; ch: (v: Nb) => void; unite?: string; min?: number; max?: number; ph?: string }) {
  const id = useId();
  const [t, setT] = useState(ecrire(v));
  const actif = useRef(false);
  useEffect(() => { if (!actif.current) setT(ecrire(v)); }, [v]);
  const lu = lireNombre(t);
  const erreur = lu === undefined ? 'Écrivez un nombre, par exemple 1 500 ou 2,5.' : lu !== null && lu < min ? `La plus petite valeur possible est ${nombre(min)}.` : lu !== null && lu > max ? `La plus grande valeur possible est ${nombre(max)}.` : undefined;
  return (
    <Champ {...c} id={id} erreur={erreur}>
      <span className="ch-unite">
        <input id={id} type="text" inputMode="decimal" value={t} placeholder={ph} aria-invalid={!!erreur} aria-describedby={c.aide ? `${id}-a` : undefined}
          onFocus={() => { actif.current = true; }}
          onBlur={() => { actif.current = false; if (!erreur) setT(ecrire(lu ?? null)); }}
          onChange={(e) => { setT(e.target.value); const n = lireNombre(e.target.value); if (n === null || (n !== undefined && n >= min && n <= max)) ch(n); }} />
        {unite && <span>{unite}</span>}
      </span>
    </Champ>
  );
}
export function Choix<T extends string>({ v, ch, options, vide, ...c }: Commun & { v: T | ''; ch: (v: T) => void; options: Record<string, string> | string[]; vide?: string }) {
  const id = useId();
  const liste = Array.isArray(options) ? options.map((o) => [o, o]) : Object.entries(options);
  return (
    <Champ {...c} id={id}>
      <select id={id} value={v} aria-describedby={c.aide ? `${id}-a` : undefined} onChange={(e) => ch(e.target.value as T)}>
        {vide !== undefined && <option value="">{vide}</option>}
        {liste.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
      </select>
    </Champ>
  );
}
export function Mois({ v, ch, ...c }: Commun & { v: number; ch: (m: number) => void }) {
  const { p } = useAtelier();
  const options = Object.fromEntries(Array.from({ length: HORIZON }, (_, i) => [String(i + 1), `Mois ${i + 1} · ${moisLong(dateDuMois(p.finance.debut, i + 1))}`]));
  return <Choix {...c} v={String(v)} ch={(x) => ch(Number(x))} options={options} />;
}
/** Boutons exclusifs : Oui, Non, et souvent une troisième réponse. */
export function Reponses<T extends string>({ l, aide, v, ch, options }: Commun & { v: T | ''; ch: (v: T | '') => void; options: [T, string][] }) {
  const id = useId();
  return (
    <fieldset className="ch ch--rep">
      <legend>{l}</legend>
      {aide && <p className="ch-aide">{aide}</p>}
      <div>
        {options.map(([k, n]) => (
          <label key={k} className={v === k ? 'est-choisi' : ''}>
            <input type="radio" name={id} checked={v === k} onChange={() => ch(k)} onClick={() => v === k && ch('')} />{n}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
export const ON: [OuiNon, string][] = [['oui', 'Oui'], ['non', 'Non'], ['inconnu', 'Je ne sais pas']];
export function Case({ l, v, ch }: { l: ReactNode; v: boolean; ch: (v: boolean) => void }) {
  return <label className="ch-case"><input type="checkbox" checked={v} onChange={(e) => ch(e.target.checked)} /><span>{l}</span></label>;
}
/** Curseur chiffré : la valeur s'écrit à côté, en clair. */
export function Curseur({ l, v, ch, min, max, pas = 1, dit }: { l: string; v: number; ch: (v: number) => void; min: number; max: number; pas?: number; dit: (v: number) => string }) {
  const id = useId();
  return (
    <div className="ch ch--curseur">
      <label htmlFor={id}>{l}</label><output htmlFor={id}>{dit(v)}</output>
      <input id={id} type="range" min={min} max={max} step={pas} value={v} aria-valuetext={dit(v)} onChange={(e) => ch(Number(e.target.value))} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

/** `repli` : bloc fermé au départ, avec la phrase qui dit à quoi il sert. */
export function Bloc({ titre, intro, children, id, action, repli }: { titre?: string; intro?: ReactNode; children: ReactNode; id?: string; action?: ReactNode; repli?: string }) {
  if (repli) return (
    <details className="ate-bloc ate-repli" id={id}>
      <summary><h3>{titre}</h3><span>{repli}</span></summary>
      <div>{action}{intro && <p className="ate-intro">{intro}</p>}{children}</div>
    </details>
  );
  return (
    <section className="ate-bloc" id={id}>
      {titre && <header><h3>{titre}</h3>{action}</header>}
      {intro && <p className="ate-intro">{intro}</p>}
      {children}
    </section>
  );
}
export const Grille = ({ children }: { children: ReactNode }) => <div className="ate-grille">{children}</div>;
/** Les champs dont on peut se passer pour commencer. */
export const Plus = ({ children, titre = 'Préciser (facultatif)' }: { children: ReactNode; titre?: string }) => <details className="ate-plus"><summary>{titre}</summary><div>{children}</div></details>;
export const Avis = ({ ton = 'info', children }: { ton?: 'info' | 'attention'; children: ReactNode }) => <div className={`ate-avis ate-avis--${ton}`}>{children}</div>;
/** Un écran sans données : ce qui manque, et le bouton pour aller le remplir. */
export function Vide({ children, vers }: { children: ReactNode; vers?: [CleModule, string] }) {
  const { aller } = useAtelier();
  return <div className="ate-vide"><p>{children}</p>{vers && <button type="button" className="ate-btn ate-btn--fort" onClick={() => aller(vers[0])}>{vers[1]}</button>}</div>;
}

/** Une liste de fiches dépliables : ajouter, modifier, supprimer (avec « Annuler »). */
export function Fiches<T extends { id: string }>({ items, titre, dit, creer, ajout, vide, cle, champs, nom, apresAjout }: {
  items: T[]; titre: (x: T) => string; dit?: (x: T) => ReactNode; creer: () => T; ajout: string; vide: string;
  /** Rend la liste à modifier dans la copie du projet. */
  cle: (d: Projet) => T[];
  champs: (x: T, maj: (patch: Partial<T>) => void) => ReactNode;
  /** « ce segment », « cette dépense »… */
  nom: string;
  apresAjout?: (d: Projet, x: T) => void;
}) {
  const { maj, retirer } = useAtelier();
  const [ouvert, setOuvert] = useState<string | null>(null);
  const zone = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ouvert) zone.current?.querySelector<HTMLElement>(`[data-fiche="${ouvert}"].est-neuf input, [data-fiche="${ouvert}"].est-neuf select, [data-fiche="${ouvert}"].est-neuf textarea`)?.focus(); }, [ouvert]);
  const [neufs, setNeufs] = useState<string[]>([]);
  return (
    <div className="ate-fiches" ref={zone}>
      {!items.length && <Vide>{vide}</Vide>}
      {items.map((x) => (
        <div key={x.id} data-fiche={x.id} className={`ate-fiche${ouvert === x.id ? ' est-ouverte' : ''}${neufs.includes(x.id) ? ' est-neuf' : ''}`}>
          <button type="button" className="ate-fiche-tete" aria-expanded={ouvert === x.id} onClick={() => setOuvert(ouvert === x.id ? null : x.id)}>
            <b>{titre(x)}</b>{dit && <span>{dit(x)}</span>}
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
          </button>
          {ouvert === x.id && (
            <div className="ate-fiche-corps">
              {champs(x, (patch) => maj((d) => { const c = cle(d).find((y) => y.id === x.id); if (c) Object.assign(c, patch); }))}
              <button type="button" className="ate-suppr" onClick={() => retirer(`« ${titre(x)} » supprimé.`, (d) => { const l = cle(d); const i = l.findIndex((y) => y.id === x.id); if (i >= 0) l.splice(i, 1); })}>Supprimer {nom}</button>
            </div>
          )}
        </div>
      ))}
      <button type="button" className="ate-ajout" onClick={() => { const x = creer(); maj((d) => { cle(d).push(x); apresAjout?.(d, x); }); setNeufs((n) => [...n, x.id]); setOuvert(x.id); }}>+ {ajout}</button>
    </div>
  );
}

export function Lien({ url, children }: { url: string; children: ReactNode }) {
  /* Toujours un nouvel onglet : on ne quitte pas l'atelier au milieu d'une saisie. */
  return <a href={url} target="_blank" rel="noopener">{children}<span className="ate-cache"> (nouvel onglet)</span></a>;
}
export const titreOu = (t: string, repli: string) => majuscule(t.trim()) || repli;

/** Une fenêtre par-dessus la page : Échap ou un clic dehors la ferme. */
export function Fenetre({ titre, fermer, children }: { titre: string; fermer: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className="ate-fenetre" aria-label={titre} onClose={fermer} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div><header><h2>{titre}</h2><button type="button" className="ate-btn" onClick={() => ref.current?.close()}>Fermer</button></header>{children}</div>
    </dialog>
  );
}
