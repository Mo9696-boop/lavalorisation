/**
 * Une petite activité par étape : bouger un prix, vider une caisse, cliquer sa région,
 * glisser une date, feuilleter son dossier. Chacune part des vraies réponses, et rien
 * n'est enregistré sans un geste du porteur.
 */
import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { neuf, type Projet } from './modele.ts';
import { dateDuMois, entreeDe, simuler, ventes } from './finance.ts';
import { nomOffre } from './parcours.ts';
import { planifier, versIso, versJour } from './calendrier.ts';
import { JALONS_PROPOSES, MODELES_REVENU, SOURCES, VOIES, type CleSource } from './reference.ts';
import { CARTE_HAUTEUR, CARTE_LARGEUR, REGIONS_CARTE } from '../lib/carte-regions.ts';
import { contexte, sectionsChoisies, sousTitreDe, texteDe, type Bloc } from './documents.ts';
import { Curseur, Lien, useAtelier } from './champs.tsx';
import { Picto } from './dessins.tsx';
import { Puces } from './riche.tsx';
import type { Image } from './conseils.ts';
import { dateCourte, euros, moisLong, nombre, pluriel, typo } from './format.ts';

/* ---------- L'idée ---------- */
/** La même idée, dite deux fois. */
export const FlouClair = ({ flou, clair }: { flou: string; clair: string }) => (
  <dl className="act-flou"><div><dt><Picto n="triste" />Trop vague</dt><dd>{typo(`« ${flou} »`)}</dd></div><div className="est-clair"><dt><Picto n="idee" />On comprend</dt><dd>{typo(`« ${clair} »`)}</dd></div></dl>
);

/** Le chemin de l'idée au produit : on se place sur la ligne, tout ce qui précède se colore. */
export function Chemin({ legende, v, ch, options }: { legende: string; v: string; ch: (v: string) => void; options: [string, string][] }) {
  const rang = options.findIndex(([k]) => k === v);
  return (
    <fieldset className="gui-cartes act-chemin" style={{ '--n': options.length } as CSSProperties}>
      <legend className="ate-cache">{legende}</legend>
      {options.map(([k, titre], i) => (
        <label key={k} className={`${i <= rang ? 'est-passe' : ''}${i === rang ? ' est-choisi' : ''}`} style={{ '--k': i } as CSSProperties}>
          <input type="radio" name="act-chemin" checked={v === k} onChange={() => ch(k)} />
          <i aria-hidden="true"><Picto n={k} /></i>
          <span><b>{titre}</b></span>
        </label>
      ))}
    </fieldset>
  );
}

/* ---------- La protection ---------- */
const PHRASES = {
  presenter: { dit: 'Je peux présenter mon invention en public, puis déposer un brevet.', vrai: false, suite: 'Une invention déjà rendue publique n’est plus nouvelle, même si c’est vous qui l’avez montrée.', source: 'inpiCriteres' },
  brevet: { dit: 'Avec un brevet, je suis sûr de pouvoir vendre.', vrai: false, suite: 'Un brevet permet d’interdire aux autres. Votre produit peut quand même dépendre du brevet de quelqu’un d’autre.', source: 'inpiLiberte' },
  logiciel: { dit: 'Mon logiciel est protégé sans aucun dépôt.', vrai: true, suite: 'Le droit d’auteur le protège dès sa création, s’il est original. Un dépôt sert à prouver la date.', source: 'logicielDroit' },
  prestataire: { dit: 'J’ai payé un prestataire, donc le code est à moi.', vrai: false, suite: 'Sans contrat de cession des droits, le prestataire reste propriétaire du code livré.', source: 'logicielDroit' },
} satisfies Record<string, { dit: string; vrai: boolean; suite: string; source: CleSource }>;
/** Vrai ou faux : on devine, puis on lit pourquoi, avec la page officielle. Ni score, ni trace. */
export function VraiFaux({ cles }: { cles: (keyof typeof PHRASES)[] }) {
  const [rep, setRep] = useState<Record<string, boolean>>({});
  return (
    <section className="act-vf"><h3>Vrai ou faux ?</h3>
      {cles.map((k) => { const x = PHRASES[k]; const r = rep[k]; return (
        <div key={k}><p>{typo(`« ${x.dit} »`)}</p>
          <div role="group" aria-label={x.dit}>{[true, false].map((b) => <button key={String(b)} type="button" className="ate-btn" aria-pressed={r === b} onClick={() => setRep({ ...rep, [k]: b })}>{b ? 'Vrai' : 'Faux'}</button>)}</div>
          <div role="status">{r !== undefined && <p className="act-suite"><b>{r === x.vrai ? 'Oui' : 'Non'}, c’est {x.vrai ? 'vrai' : 'faux'}.</b> {x.suite} <Lien url={SOURCES[x.source].url}>{SOURCES[x.source].editeur}</Lien></p>}</div></div>); })}
    </section>
  );
}
/** La voie choisie : ce qu'on y gagne, ce qu'elle demande. */
export function Voie({ cle }: { cle: string }) {
  const v = VOIES.find((x) => x.cle === cle); if (!v) return null;
  return <div className="act-voie" role="status"><div><h3>Ce que vous y gagnez</h3><ul>{v.avantages.map((x) => <li key={x}>{x}</li>)}</ul></div><div><h3>Ce que cela demande</h3><ul>{v.contraintes.map((x) => <li key={x}>{typo(x)}</li>)}</ul></div></div>;
}

/* ---------- Les ventes ---------- */
const rond = (n: number) => { const k = 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1); return Math.max(1, Math.round(n / k) * k); };
type Vente = Projet['finance']['revenus'][number];
/** Une façon de vendre, avec son dessin et son nom dès qu'il y en a plusieurs. */
export const Offre = ({ r, seule, children }: { r: Vente; seule: boolean; children: ReactNode }) => (seule ? <>{children}</> : <fieldset className="act-offre"><legend><Picto n={r.modele} />{nomOffre(r)}</legend>{children}</fieldset>);
/** Ce que chaque façon de vendre rapporte, sur les douze mois qui suivent la première vente. */
export function Parts() {
  const { p } = useAtelier(); const l = p.finance.revenus;
  const debut = Math.min(...l.map((r) => r.debut));
  const parts = l.map((r) => ({ r, n: Array.from({ length: 12 }, (_, i) => ventes(r, debut + i).montant).reduce((a, b) => a + b, 0) }));
  const total = parts.reduce((s, x) => s + x.n, 0); if (!total) return null;
  return (
    <section className="act-parts" role="status">
      <p>Cela ferait <b>{euros(total)}</b> de ventes sur les douze premiers mois, à partir de {moisLong(dateDuMois(p.finance.debut, debut))}.</p>
      {l.length > 1 && <ul>{parts.map(({ r, n }) => <li key={r.id}><span>{nomOffre(r)}</span><i aria-hidden="true"><i style={{ width: `${(n / total) * 100}%` }} /></i><b>{euros(n)}</b></li>)}</ul>}
    </section>
  );
}
/** Avec plusieurs façons de vendre, on essaie le prix de l'une d'elles. */
export function EssaiPrix() {
  const { p } = useAtelier(); const l = p.finance.revenus.filter((r) => r.modele !== 'redevance' && r.modele !== 'hybride');
  const [id, setId] = useState(''); const r = l.find((x) => x.id === id) ?? l[0]; if (!r) return null;
  return (
    <section className="act-prix"><h3>Et si vous changiez le prix ?</h3>
      {l.length > 1 && <fieldset className="puces"><legend>Le prix de…</legend><div>{l.map((x) => <button key={x.id} type="button" aria-pressed={x.id === r.id} onClick={() => setId(x.id)}>{nomOffre(x)}</button>)}</div></fieldset>}
      <PrixOuNombre key={r.id} r={r} seule={p.finance.revenus.length === 1} />
    </section>
  );
}
/** On bouge le prix : on voit combien de ventes il faut chaque mois pour couvrir ses dépenses. */
function PrixOuNombre({ r, seule }: { r: Vente; seule: boolean }) {
  const { p, maj } = useAtelier();
  const m = MODELES_REVENU[r.modele];
  const [base] = useState(() => r.prix || 100);
  const [essai, setEssai] = useState<number | null>(null);
  const depenses = p.equipe.reduce((s, x) => s + (x.cout ?? 0), 0) + p.finance.depenses.filter((d) => d.nature === 'recurrente').reduce((s, d) => s + (d.montant ?? 0), 0);
  const [but, setBut] = useState(() => Math.min(30000, depenses ? Math.ceil(depenses / 100) * 100 : 3000));
  const prix = essai ?? r.prix ?? base; const marge = prix - (r.coutUnitaire ?? 0);
  const n = marge > 0 ? Math.ceil(but / marge) : 0;
  return (
    <>
      <Curseur l="Prix à l’essai" v={prix} ch={(v) => setEssai(rond(v))} min={Math.max(1, rond(base / 5))} max={Math.max(rond(base * 4), prix)} pas={Math.max(1, rond(base / 50))} dit={(v) => euros(v)} />
      <Curseur l={depenses ? 'À couvrir chaque mois' : 'À gagner chaque mois'} v={but} ch={setBut} min={100} max={30000} pas={100} dit={(v) => euros(v)} />
      <p role="status">{n ? <>Il vous faut <b>{nombre(n)} {n < 2 ? m.unite.replace(/s\b/g, '') : m.unite}</b> par mois{seule ? '' : ', avec cette seule façon de vendre'}.</> : 'À ce prix, chaque vente vous coûte plus qu’elle ne rapporte.'}</p>
      <div className="act-points" aria-hidden="true">{Array.from({ length: Math.min(n, 120) }, (_, i) => <i key={i} />)}{n > 120 && <span>et {nombre(n - 120)} de plus</span>}</div>
      {essai !== null && essai !== r.prix && <button type="button" className="ate-btn" onClick={() => { maj((d) => { d.finance.revenus.find((x) => x.id === r.id)!.prix = essai; }); setEssai(null); }}>Garder {euros(essai)}</button>}
    </>
  );
}

/* ---------- L'argent ---------- */
/** La caisse, mois après mois : elle se remplit, elle se vide, elle est à sec. */
export function Reservoir() {
  const { p } = useAtelier();
  const r = useMemo(() => simuler(entreeDe(p), 'confirmes'), [p]);
  const [k, setK] = useState(1);
  const x = r.mois[k - 1]; 
  /* Pleine : le plus haut niveau atteint jusque-là. Elle part donc pleine, et on la voit baisser. */
  const haut = Math.max(1, p.finance.tresorerieInitiale ?? 0, ...r.mois.slice(0, k).map((m) => m.tresorerie));
  const niveau = Math.max(0, Math.min(1, x.tresorerie / haut)); const sec = x.tresorerie < 0;
  return (
    <section className={`act-caisse${sec ? ' est-sec' : ''}`}><h3>Votre caisse, mois après mois</h3>
      <div>
        <svg viewBox="0 0 120 150" width="120" height="150" aria-hidden="true" fill="none" stroke="#17120c" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M14 26v112a6 6 0 0 0 6 6h80a6 6 0 0 0 6-6V26z" fill="#fffdf8" stroke="none" />
          <g><rect className="act-eau" x="16" y="30" width="88" height="112" fill="#93c47f" stroke="none" style={{ transform: `scaleY(${niveau})` }} /></g>
          <path d="M14 26v112a6 6 0 0 0 6 6h80a6 6 0 0 0 6-6V26" /><path d="M14 58h10M14 86h10M14 114h10" strokeWidth="2" />
          <path d="M8 26h104" />
        </svg>
        <dl><div><dt>Entre ce mois-là</dt><dd>+ {euros(x.encaissements)}</dd></div><div><dt>Sort ce mois-là</dt><dd>− {euros(x.decaissements)}</dd></div><div><dt>{sec ? 'Il manque' : 'Il reste'}</dt><dd><b>{euros(Math.abs(x.tresorerie))}</b></dd></div></dl>
      </div>
      <Curseur l="Avancez dans le temps" v={k} ch={setK} min={1} max={r.mois.length} dit={(v) => moisLong(dateDuMois(p.finance.debut, v))} />
      {r.rupture !== null && k !== r.rupture && <button type="button" className="ate-lien" onClick={() => setK(r.rupture!)}>Aller au premier mois à sec</button>}
    </section>
  );
}
/** Des montants à cliquer, pour ne pas partir d'une case vide. */
export const Montants = ({ l, v, ch, options }: { l: string; v: number | null; ch: (v: number | null) => void; options: number[] }) => (
  <fieldset className="puces"><legend>{l}</legend><div>{options.map((x) => <button key={x} type="button" aria-pressed={v === x} onClick={() => ch(v === x ? null : x)}>{euros(x)}</button>)}</div></fieldset>
);

/* ---------- Les aides ---------- */
/** La France : on clique sa région. La liste déroulante voisine fait la même chose au clavier. */
export function CarteFrance({ v, ch }: { v: string; ch: (region: string) => void }) {
  return (
    <svg className="act-france" viewBox={`0 0 ${CARTE_LARGEUR} ${CARTE_HAUTEUR}`} aria-hidden="true">
      {REGIONS_CARTE.map((r) => <g key={r.cle} className={r.nom === v ? 'est-ici' : ''} onClick={() => ch(r.nom === v ? '' : r.nom)}><title>{r.nom}</title>
        {r.cadre && <rect x={r.cadre[0]} y={r.cadre[1]} width={r.cadre[2]} height={r.cadre[3]} />}<path d={r.d} /></g>)}
    </svg>
  );
}

/* ---------- Le planning ---------- */
const PICTOS_JALONS = ['bulles', 'loupe', 'main', 'cle', 'argent', 'personne', 'vente'];
const PROPOSES: Image[] = JALONS_PROPOSES.map((j, i) => [j.titre, PICTOS_JALONS[i]]);
/** Des dates clés à cliquer, puis à glisser sur dix-huit mois. */
export function DatesCles({ labo }: { labo: boolean }) {
  const { p, maj, retirer } = useAtelier();
  const auj = versJour(new Date().toISOString().slice(0, 10));
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  const l = plan.prevues.filter((x) => x.tache.type === 'jalon' && x.tache.titre.trim()).sort((a, b) => a.debut - b.debut);
  const mis = l.map((x) => x.tache.titre);
  const changer = (v: string[]) => {
    const neuve = JALONS_PROPOSES.find((j) => v.includes(j.titre) && !mis.includes(j.titre));
    if (neuve) return maj((d) => { d.taches.push({ ...neuf.tache(), ...neuve, type: 'jalon', duree: 0, debut: versIso(auj + 30 * (1 + JALONS_PROPOSES.indexOf(neuve))) }); });
    const ote = l.find((x) => PROPOSES.some(([t]) => t === x.tache.titre) && !v.includes(x.tache.titre));
    if (ote) retirer(`« ${ote.tache.titre} » supprimé.`, (d) => oterTache(d, ote.tache.id));
  };
  return (
    <>
      <Puces libre={false} l="Ajoutez celles qui comptent" v={mis} ch={changer} options={PROPOSES.filter(([t]) => labo || !/Preuve de concept|Propriété/.test(t))} />
      {l.length > 0 && <div className="act-dates"><h3>Glissez-les à la bonne date</h3>
        {l.map((x) => { const attend = x.debut > versJour(x.tache.debut); return <div key={x.tache.id}>
          <Curseur l={x.tache.titre} v={x.debut} min={Math.min(auj, x.debut)} max={Math.max(auj + 548, x.debut)} ch={(v) => maj((d) => { d.taches.find((t) => t.id === x.tache.id)!.debut = versIso(v); })} dit={(v) => dateCourte(versIso(v))} />
          {attend && <p className="ate-note">Elle attend une autre tâche : pas avant le {dateCourte(versIso(x.debut))}.</p>}</div>; })}
      </div>}
    </>
  );
}
const oterTache = (d: Projet, id: string) => {
  d.taches = d.taches.filter((t) => t.id !== id).map((t) => ({ ...t, dependances: t.dependances.filter((x) => x !== id) }));
  d.finance.depenses = d.finance.depenses.filter((x) => x.tache !== id);
};

/* ---------- Le dossier ---------- */
const DESSINS: Partial<Record<Bloc['t'], string>> = { graph: 'Un graphique', schema: 'Un schéma', gantt: 'Votre calendrier', visuel: 'Un graphique' };
/** Le vrai dossier, chapitre par chapitre, à feuilleter avant de le télécharger. */
export function Livret() {
  const { p } = useAtelier();
  const c = useMemo(() => contexte(p, p.documents.dossier), [p]);
  const l = useMemo(() => sectionsChoisies('dossier', c), [c]);
  const [n, setN] = useState(0);
  const s = l[Math.min(n, l.length) - 1];
  const bloc = (b: Bloc, i: number) => {
    switch (b.t) {
      case 'p': return <p key={i}>{texteDe(c.cfg, `dossier.${b.cle}`, b.texte).texte}</p>;
      case 'h': return <h5 key={i}>{b.texte}</h5>;
      case 'liste': return <ul key={i}>{b.items.slice(0, 5).map((x, k) => <li key={k}>{x}</li>)}</ul>;
      case 'chiffres': return <dl key={i}>{b.items.map((x) => <div key={x.l}><dd>{x.v}</dd><dt>{x.l}</dt></div>)}</dl>;
      case 'table': return <table key={i}><thead><tr>{b.colonnes.slice(0, 2).map((x, k) => <th key={k}>{x}</th>)}</tr></thead><tbody>{b.lignes.slice(0, 5).map((x, k) => <tr key={k}>{x.slice(0, 2).map((y, j) => <td key={j}>{y}</td>)}</tr>)}</tbody></table>;
      case 'cartes': return <ul key={i} className="act-cartes">{b.items.map((x, k) => <li key={k}>{x.n && <Picto n={x.n} />}<div>{x.titre && <h5>{x.titre}</h5>}{x.gros && <b>{x.gros}</b>}{x.texte && <p>{x.cle ? texteDe(c.cfg, `dossier.${x.cle}`, x.texte).texte : x.texte}</p>}{x.lignes?.map((y) => <p key={y}>{y}</p>)}</div></li>)}</ul>;
      case 'dates': return <ol key={i} className="act-dates">{b.items.map((x, k) => <li key={k}><b>{x.titre}</b> {x.dit}</li>)}</ol>;
      case 'parts': return <dl key={i}>{b.items.map((x) => <div key={x.nom}><dd>{euros(x.v)}</dd><dt>{x.nom}</dt></div>)}</dl>;
      case 'note': return null;
      default: return <p key={i} className="act-dessin"><Picto n="tableur" />{DESSINS[b.t]}</p>;
    }
  };
  return (
    <section className="act-livret" aria-label="Feuilleter mon dossier">
      <nav aria-label="Chapitres"><ol><li><button type="button" aria-current={n === 0 || undefined} onClick={() => setN(0)}>Couverture</button></li>{l.map((x, k) => <li key={x.id}><button type="button" aria-current={n === k + 1 || undefined} onClick={() => setN(k + 1)}>{x.titre}</button></li>)}</ol></nav>
      <article key={n} tabIndex={0} aria-live="polite">{s ? <><h4>{s.titre}</h4>{s.blocs.slice(0, 7).map(bloc)}</> : <div className="act-couverture"><Picto n="cahier" /><h4>{p.nom || 'Votre projet'}</h4><p>{sousTitreDe('dossier', p)}</p></div>}</article>
      <footer><button type="button" className="ate-btn" disabled={n === 0} onClick={() => setN(n - 1)}>Page d’avant</button><span>{n + 1} sur {pluriel(l.length + 1, 'page')}</span><button type="button" className="ate-btn" disabled={n >= l.length} onClick={() => setN(n + 1)}>Tourner la page</button></footer>
    </section>
  );
}
