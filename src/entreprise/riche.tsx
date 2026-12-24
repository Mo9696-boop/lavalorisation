/**
 * Répondre sans remplir un formulaire : des images à cliquer, un conseil qui suit la
 * réponse, un portrait qui se complète et une ou deux pages à aller voir. Les textes
 * sont dans conseils.ts, les activités de chaque étape dans activites.tsx.
 */
import { useState, type ReactNode } from 'react';
import type { Projet } from './modele.ts';
import { INSEE_SECTEURS } from './reference.ts';
import { basculerPhrase, basculerSuite, enSuite, etapes, PLUS, QUESTIONS, reponseA, titreQuestion, type CleEtape, type CleQuestion } from './parcours.ts';
import { conseil, pagesDe, pareil, PORTRAITS, presentes, RICHES, type Image } from './conseils.ts';
import { Lien, useAtelier } from './champs.tsx';
import { Picto } from './dessins.tsx';
import { dateCourte } from './format.ts';

/** La ponctuation française reste collée au mot qui la précède. */
const colle = (t: string) => t.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

const Plusieurs = () => <small> Plusieurs réponses possibles</small>;
/** Des réponses à cliquer, avec ou sans image, et la sienne derrière un bouton. */
export function Puces({ l, v, ch, options, seule = false, libre = true }: { l: string; v: string[]; ch: (v: string[]) => void; options: (string | Image)[]; seule?: boolean; /** Peut-on écrire sa propre réponse ? */ libre?: boolean }) {
  const [autre, setAutre] = useState('');
  const [ouvert, setOuvert] = useState(false);
  /* La réponse écrite est gardée à chaque lettre ; `base` : les réponses d'avant, tant qu'on écrit. */
  const [base, setBase] = useState<string[] | null>(null);
  const noms = options.map((o) => (typeof o === 'string' ? o : o[0]));
  const image = new Map(options.filter((o): o is Image => typeof o !== 'string'));
  const mises = v.filter((x) => x.trim());
  const liste = !libre ? noms : [...noms, ...mises.filter((x) => !noms.some((o) => pareil(o, x)) && !(base && pareil(x, autre.trim())))];
  const finir = () => { setAutre(''); setBase(null); };
  const basculer = (x: string) => { finir(); ch(mises.some((y) => pareil(x, y)) ? mises.filter((y) => !pareil(x, y)) : seule ? [x] : [...mises, x]); };
  const ecrire = (texte: string) => { const b = base ?? mises; const t = texte.trim(); setBase(b); setAutre(texte); ch(!t || b.some((y) => pareil(t, y)) ? b : seule ? [t] : [...b, t]); };
  return (
    <fieldset className={`puces${image.size ? ' puces--images' : ''}`}>
      <legend>{l}{!seule && <Plusieurs />}</legend>
      <div>{liste.map((x) => <button key={x} type="button" aria-pressed={mises.some((y) => pareil(x, y))} onClick={() => basculer(x)}>{image.size > 0 && <Picto n={image.get(x) ?? 'ecrit'} />}{x}</button>)}</div>
      {!libre ? null : ouvert ? <label><span>Votre réponse</span>
        <input type="text" autoFocus value={autre} maxLength={120} onChange={(e) => ecrire(e.target.value)} onBlur={finir} onKeyDown={(e) => { if (e.key === 'Enter' && autre.trim()) { e.preventDefault(); finir(); } }} />
      </label> : <button type="button" className="ate-lien" onClick={() => setOuvert(true)}>Autre réponse</button>}
    </fieldset>
  );
}

/** Des réponses toutes faites, puis un champ pour préciser. Chaque clic ajoute ou retire sa phrase ; le texte du porteur reste. */
export function Amorces({ l, v, poser, options, children, suite = false }: { l: string; v: string; poser: (d: Projet, texte: string) => void; options: Image[]; children: ReactNode; /** « de…, de… et de… » plutôt que des phrases. */ suite?: boolean }) {
  const { maj } = useAtelier();
  const mises = suite ? enSuite(v) : presentes(options, v);
  return (
    <>
      <fieldset className="puces puces--images">
        <legend>{l}<Plusieurs /></legend>
        <div>{options.map(([x, n]) => <button key={x} type="button" aria-pressed={mises.includes(x)} onClick={() => maj((d) => poser(d, (suite ? basculerSuite : basculerPhrase)(v, x)))}><Picto n={n} />{x.replace(/\.$/, '')}</button>)}</div>
      </fieldset>
      {children}
    </>
  );
}

export const Conseil = ({ q }: { q: CleQuestion }) => { const { p } = useAtelier(); return <div className="ri-conseil"><h3><Picto n="idee" />À retenir</h3><p role="status">{colle(conseil(q, p))}</p></div>; };

/** Les questions d’une étape, l’essentiel d’abord. */
const deEtape = (cle: CleEtape, p: Projet) => { const e = etapes(p).find((x) => x.cle === cle)!; return [...e.questions, ...e.plus]; };
/** Le portrait de l’étape : une image par question, qui prend ses couleurs avec la réponse. */
export function Portrait({ ici }: { ici: CleQuestion }) {
  const { p, aller } = useAtelier();
  const cle = [...QUESTIONS, ...PLUS].find((q) => q.cle === ici)!.etape; const l = deEtape(cle, p);
  if (l.length < 2) return null;
  const faits = l.filter((q) => q.repondu(p)).length; const dit = reponseA(ici, p);
  return (
    <section className="ri-portrait" aria-labelledby="ri-portrait">
      <h3 id="ri-portrait">{PORTRAITS[cle]} <span>{faits} sur {l.length}</span></h3>
      <ul>{l.map((q, k) => { const oui = q.repondu(p); return (
        <li key={q.cle}><button type="button" className={`${oui ? 'est-plein' : ''}${q.cle === ici ? ' est-ici' : ''}`} aria-current={q.cle === ici ? 'step' : undefined} aria-label={`${titreQuestion(q, p)} ${oui ? 'Répondu.' : 'Sans réponse.'}`} title={RICHES[q.cle].ligne} onClick={() => aller('guide', `${cle}/${k + 1}`)}><Picto n={RICHES[q.cle].picto} /></button></li>); })}</ul>
      <p><b>{RICHES[ici].ligne}{'\u00a0'}:</b> {dit || 'votre réponse s’écrira ici, et dans votre dossier.'}</p>
    </section>
  );
}

/** Le résumé de l'étape : le portrait en grand. Une carte par question, à cliquer pour répondre ou corriger. */
export function PortraitCartes({ cle }: { cle: CleEtape }) {
  const { p, aller } = useAtelier(); const l = deEtape(cle, p);
  /* Le planning et le document se modifient dans leur écran, une fois créés. */
  const ouvrir = (q: CleQuestion, k: number, fait: boolean) => (fait && q === 'planning' ? aller('route') : fait && q === 'document' ? aller('studio') : aller('guide', `${cle}/${k + 1}`));
  return <ul className="ri-fiche">{l.map((q, k) => { const v = q.repondu(p) ? reponseA(q.cle, p) : ''; return (
    <li key={q.cle}><button type="button" className={v ? 'est-plein' : ''} aria-label={v ? `Modifier : ${titreQuestion(q, p)} ${v}` : `Répondre : ${titreQuestion(q, p)}`} onClick={() => ouvrir(q.cle, k, !!v)}>
      <Picto n={RICHES[q.cle].picto} /><span>{v ? <><small>{RICHES[q.cle].ligne}</small><b>{v}</b></> : <b>{colle(titreQuestion(q, p))}</b>}</span></button></li>); })}</ul>;
}

export function AllerVoir({ q }: { q: CleQuestion }) {
  const { p } = useAtelier(); const l = pagesDe(q, p); if (!l.length) return null;
  return <section className="ri-voir"><h3>Pour aller voir</h3><ul>{l.map((x) => <li key={x.titre}><Lien url={x.url}><b>{x.titre}</b><span>{x.dit}</span></Lien></li>)}</ul></section>;
}

/* ---------- Trois petits dessins qui répondent ---------- */
const JOURS: Record<string, (j: number) => number> = { 'Plusieurs fois par jour': () => 2, 'Tous les jours': () => 1, 'Chaque semaine': (j) => (j % 7 === 2 ? 1 : 0), 'Chaque mois': (j) => (j === 16 ? 1 : 0) };
const PAR_AN: Record<string, string> = { 'Plusieurs fois par jour': 'plus de 700 fois', 'Tous les jours': '365 fois', 'Chaque semaine': '52 fois', 'Chaque mois': '12 fois' };
/** Quatre semaines, jour par jour : on voit le problème revenir. */
export function Rythme({ f }: { f: string }) {
  if (!JOURS[f]) return null;
  return <div className="ri-rythme"><div aria-hidden="true">{Array.from({ length: 28 }, (_, j) => <i key={j} className={['', 'a-un', 'a-deux'][JOURS[f](j)]} />)}</div><p role="status">Le même client le vit <b>{PAR_AN[f]}</b> par an.</p></div>;
}
/** Du marché entier à votre part : trois marches, de haut en bas. */
export function Entonnoir({ lignes }: { lignes: [string, string][] }) {
  return <ol className="ri-entonnoir">{lignes.map(([n, v]) => <li key={n}><b>{v}</b><span>{n}</span></li>)}</ol>;
}
export function Insee() {
  const max = Math.max(...INSEE_SECTEURS.map(([, n]) => n));
  return (
    <figure className="ri-insee"><figcaption>Combien d’entreprises y a-t-il en France{'\u00a0'}?</figcaption>
      <p>Si vos clients sont des entreprises, partez du nombre de leur secteur, puis gardez seulement celles qui ont le problème.</p>
      <ul>{INSEE_SECTEURS.map(([nom, n]) => <li key={nom}><span>{nom}</span><i style={{ width: `${(n / max) * 100}%` }} aria-hidden="true" /><b>{n.toLocaleString('fr-FR')}</b></li>)}</ul>
      <p className="ate-note">Chiffres de l’Insee pour l’année 2024, publiés le {dateCourte('2026-12-02')}. Hors agriculture et finance.</p></figure>
  );
}
const A_POSER: [string, string][] = [
  ['« Racontez-moi la dernière fois que c’est arrivé. »', 'Un souvenir précis est plus fiable qu’un avis général.'],
  ['« Comment avez-vous fait ? »', 'Vous découvrez les vraies étapes, et les astuces déjà trouvées.'],
  ['« Qu’avez-vous déjà essayé, et à quel prix ? »', 'Quelqu’un qui a déjà payé pour régler le problème est un client sérieux.'],
];
/** Trois cartes à retourner : la question à poser, puis pourquoi. */
export const Questions = () => <div className="ri-cartes"><h3>Trois questions à leur poser</h3><div>{A_POSER.map(([q, r]) => <details key={q}><summary>{colle(q)}<span>Pourquoi ?</span></summary><p>{r}</p></details>)}</div></div>;
