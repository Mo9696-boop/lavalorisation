/**
 * Répondre sans remplir un formulaire : des images à cliquer, un conseil qui suit la
 * réponse, un portrait qui se complète et une ou deux pages à aller voir. Une étape
 * devient « riche » dès que ses questions figurent dans `RICHES`.
 */
import { useState, type ReactNode } from 'react';
import type { Projet } from './modele.ts';
import { INSEE_SECTEURS, SOURCES, type CleSource } from './reference.ts';
import { enPuces, etapes, reponseA, titreQuestion, type CleQuestion } from './parcours.ts';
import { Lien, useAtelier } from './champs.tsx';
import { Picto } from './dessins.tsx';
import { dateCourte } from './format.ts';

export type Image = [reponse: string, picto: string];
/** La ponctuation française reste collée au mot qui la précède. */
const colle = (t: string) => t.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const pareil = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Des réponses à cliquer, avec ou sans image, et la sienne derrière un bouton. */
export function Puces({ l, v, ch, options, seule = false }: { l: string; v: string[]; ch: (v: string[]) => void; options: (string | Image)[]; seule?: boolean }) {
  const [autre, setAutre] = useState('');
  const [ouvert, setOuvert] = useState(false);
  /* La réponse écrite est gardée à chaque lettre ; `base` : les réponses d'avant, tant qu'on écrit. */
  const [base, setBase] = useState<string[] | null>(null);
  const noms = options.map((o) => (typeof o === 'string' ? o : o[0]));
  const image = new Map(options.filter((o): o is Image => typeof o !== 'string'));
  const mises = v.filter((x) => x.trim());
  const liste = [...noms, ...mises.filter((x) => !noms.some((o) => pareil(o, x)) && !(base && pareil(x, autre.trim())))];
  const finir = () => { setAutre(''); setBase(null); };
  const basculer = (x: string) => { finir(); ch(mises.some((y) => pareil(x, y)) ? mises.filter((y) => !pareil(x, y)) : seule ? [x] : [...mises, x]); };
  const ecrire = (texte: string) => { const b = base ?? mises; const t = texte.trim(); setBase(b); setAutre(texte); ch(!t || b.some((y) => pareil(t, y)) ? b : seule ? [t] : [...b, t]); };
  return (
    <fieldset className={`puces${image.size ? ' puces--images' : ''}`}>
      <legend>{l}</legend>
      <div>{liste.map((x) => <button key={x} type="button" aria-pressed={mises.some((y) => pareil(x, y))} onClick={() => basculer(x)}>{image.size > 0 && <Picto n={image.get(x) ?? 'ecrit'} />}{x}</button>)}</div>
      {ouvert ? <label><span>Votre réponse</span>
        <input type="text" autoFocus value={autre} maxLength={120} onChange={(e) => ecrire(e.target.value)} onBlur={finir} onKeyDown={(e) => { if (e.key === 'Enter' && autre.trim()) { e.preventDefault(); finir(); } }} />
      </label> : <button type="button" className="ate-lien" onClick={() => setOuvert(true)}>Autre réponse</button>}
    </fieldset>
  );
}

/** Une réponse toute faite à cliquer, puis un champ pour la préciser. Un texte déjà écrit n'est remplacé qu'avec « Annuler ». */
export function Amorces({ l, v, poser, options, children }: { l: string; v: string; poser: (d: Projet, texte: string) => void; options: Image[]; children: ReactNode }) {
  const { maj, retirer } = useAtelier();
  const cliquer = (x: string) => {
    if (v.trim() && !options.some(([o]) => o === v)) retirer('Votre texte a été remplacé.', (d) => poser(d, x));
    else maj((d) => poser(d, v === x ? '' : x));
  };
  return (
    <>
      <fieldset className="puces puces--images">
        <legend>{l}</legend>
        <div>{options.map(([x, n]) => <button key={x} type="button" aria-pressed={v === x} onClick={() => cliquer(x)}><Picto n={n} />{x.replace(/\.$/, '')}</button>)}</div>
      </fieldset>
      {children}
    </>
  );
}

/* ---------- Ce que chaque question apprend ---------- */
export const CLIENTS: Image[] = [['Des entreprises', 'entreprise'], ['Des hôpitaux et des cliniques', 'sante'], ['Des laboratoires', 'recherche'], ['Des commerces', 'commerce'], ['Des collectivités', 'mairie'], ['Des particuliers', 'personne']];
export const PROBLEMES: Image[] = [['Ils perdent trop de temps.', 'temps'], ['Ils dépensent trop d’argent.', 'argent'], ['Ils font des erreurs.', 'erreur'], ['Ils ne trouvent pas l’information.', 'loupe'], ['Ils prennent un risque.', 'bouclier'], ['Leur travail est trop compliqué.', 'noeud']];
export const ACTUELS: Image[] = [['Un cahier', 'cahier'], ['Un tableur', 'tableur'], ['Un logiciel', 'logiciel'], ['Un appareil', 'usage'], ['Un prestataire', 'prestation'], ['Un travail à la main', 'main']];
export const RYTHMES: Image[] = [['Plusieurs fois par jour', 'temps'], ['Tous les jours', 'soleil'], ['Chaque semaine', 'agenda'], ['Chaque mois', 'lune'], ['Quelques fois par an', 'feuille']];
export const LIMITES: Image[] = [['Trop lent', 'temps'], ['Trop cher', 'argent'], ['Trop compliqué', 'noeud'], ['Source d’erreurs', 'erreur'], ['Pas assez précis', 'cible'], ['Difficile à partager', 'groupe']];
export const CONSEQUENCES: Image[] = [['Du temps perdu', 'temps'], ['De l’argent perdu', 'argent'], ['Des erreurs', 'erreur'], ['Des clients mécontents', 'triste'], ['Des décisions tardives', 'agenda'], ['Un risque pour la sécurité', 'bouclier']];
export const BENEFICES: Image[] = [['de gagner du temps', 'temps'], ['de dépenser moins', 'argent'], ['de faire moins d’erreurs', 'erreur'], ['de décider plus vite', 'fusee']];

interface Page { titre: string; dit: string; url: string }
const officielle = (c: CleSource, titre: string): Page => ({ titre, dit: c === 'annuaire' ? 'L’Annuaire des Entreprises, site de l’État' : SOURCES[c].editeur, url: SOURCES[c].url });
interface Riche { /** Le conseil de départ, puis celui de la dernière réponse cliquée. */ retenir: string; selon?: Record<string, string>; pages?: Page[]; picto: string }
export const RICHES: Partial<Record<CleQuestion, Riche>> = {
  client: {
    picto: 'personne', retenir: 'Un petit groupe précis est plus facile à convaincre que « tout le monde ». Vous élargirez ensuite.',
    selon: {
      'Des entreprises': 'Précisez la taille et le métier. « Les garages de moins de dix salariés » se trouvent, « les entreprises » non.',
      'Des hôpitaux et des cliniques': 'Nommez le service. Une pharmacie d’hôpital et un bloc opératoire n’ont pas les mêmes besoins.',
      'Des laboratoires': 'Dites s’ils sont publics ou privés : ils n’achètent pas de la même façon.',
      'Des commerces': 'Partez d’un seul type de commerce, et allez en voir cinq près de chez vous.',
      'Des collectivités': 'Une commune, un département et une région décident différemment. Prenez-en un pour commencer.',
      'Des particuliers': 'Décrivez leur situation plutôt que leur âge : « ceux qui rentrent d’une opération du genou ».',
    },
    pages: [officielle('annuaire', 'Trouver des entreprises d’un métier et d’une région')],
  },
  probleme: {
    picto: 'besoin', retenir: 'Décrivez leur journée, pas votre solution. Le lecteur doit reconnaître la situation.',
    selon: {
      'Ils perdent trop de temps.': 'Ajoutez combien, et sur quelle tâche : « une heure par jour à recopier des mesures ».',
      'Ils dépensent trop d’argent.': 'Ajoutez le montant et ce qu’il paie. C’est lui qui rendra votre prix acceptable.',
      'Ils font des erreurs.': 'Racontez une erreur réelle et ce qu’elle a coûté.',
      'Ils ne trouvent pas l’information.': 'Dites où ils la cherchent aujourd’hui, et combien de temps.',
      'Ils prennent un risque.': 'Dites lequel, et qui en répond si l’accident arrive.',
      'Leur travail est trop compliqué.': 'Comptez les étapes. Le nombre parle plus que l’adjectif.',
    },
    pages: [officielle('entretiens', 'Comprendre pourquoi un client achète')],
  },
  actuel: {
    picto: 'cahier', retenir: 'Ce qu’ils utilisent déjà est votre premier concurrent, même si c’est une feuille de papier.',
    selon: {
      'Un cahier': 'Un cahier ne coûte presque rien et ne tombe jamais en panne. Dites ce que vous faites de mieux.',
      'Un tableur': 'Un tableur est déjà payé et chacun l’arrange à sa façon. Reprendre leurs fichiers aidera à les convaincre.',
      'Un logiciel': 'Demandez ce qu’ils n’utilisent jamais dedans. Vous saurez quoi ne pas construire.',
      'Un appareil': 'Demandez quand il sera remplacé : c’est le bon moment pour proposer le vôtre.',
      'Un prestataire': 'Demandez une facture. Elle donne le prix que le client accepte déjà.',
      'Un travail à la main': 'Observez la tâche une fois en entier, montre en main.',
    },
    pages: [officielle('etudeMarche', 'Repérer les concurrents directs et indirects')],
  },
  moment: {
    picto: 'agenda', retenir: 'Plus un problème revient souvent, plus vite le client voit l’effet de votre solution.',
    selon: {
      'Plusieurs fois par jour': 'Chaque geste compte : une minute gagnée l’est plusieurs fois dans la journée.',
      'Tous les jours': 'Votre solution entre dans une habitude. Elle doit être au moins aussi simple que l’ancienne.',
      'Chaque semaine': 'Assez souvent pour agacer, assez rarement pour oublier le mode d’emploi : restez simple.',
      'Chaque mois': 'Regardez ce qui se passe ce jour-là : une clôture, un contrôle, une livraison.',
      'Quelques fois par an': 'Un problème rare se vend bien s’il coûte cher à chaque fois. Cherchez ce coût.',
    },
    pages: [officielle('questionnaire', 'Écrire un questionnaire pour vérifier la fréquence')],
  },
  limites: {
    picto: 'erreur', retenir: 'Reprenez les mots de vos clients. Ce sont ceux qu’ils liront avec attention.',
    selon: {
      'Trop lent': 'Chronométrez la tâche avec un client. Une durée mesurée convainc mieux qu’un adjectif.',
      'Trop cher': 'Demandez ce que le client paie aujourd’hui. Ce montant vous aide à fixer votre prix.',
      'Trop compliqué': 'Regardez quelqu’un s’en servir sans l’aider. Notez l’endroit où il s’arrête.',
      'Source d’erreurs': 'Demandez le récit de la dernière erreur : ce qui s’est passé, et ce qu’elle a coûté.',
      'Pas assez précis': 'Demandez quelle précision leur suffit. Au-delà, ils ne paieront pas plus.',
      'Difficile à partager': 'Demandez qui a besoin de l’information, et comment elle lui arrive aujourd’hui.',
    },
    pages: [{ titre: 'Voir comment d’autres décrivent le même problème', dit: 'Google Patents, notre mode d’emploi', url: '/ressources/google-patents' }],
  },
  consequence: {
    picto: 'argent', retenir: 'La conséquence fixe la valeur : personne ne paie 1 000 € pour éviter une perte de 100 €.',
    selon: {
      'Du temps perdu': 'Multipliez les heures perdues par le coût d’une heure de travail : vous obtenez un montant.',
      'De l’argent perdu': 'Un montant par an se compare directement à votre prix.',
      'Des erreurs': 'Dites qui les corrige, et combien de temps cela prend.',
      'Des clients mécontents': 'Cherchez combien partent, ou combien réclament.',
      'Des décisions tardives': 'Donnez un exemple : quelle décision, avec combien de jours de retard ?',
      'Un risque pour la sécurité': 'Cherchez si une règle oblige déjà à l’éviter. Elle devient un argument.',
    },
    pages: [officielle('prix', 'Fixer un prix en partant de la valeur et des coûts')],
  },
  promesse: {
    picto: 'fusee', retenir: 'Dites ce que le client pourra faire, pas comment votre solution marche.',
    selon: {
      'de gagner du temps': 'Précisez dès que vous le pouvez : « de préparer un audit en une heure ».',
      'de dépenser moins': 'Précisez sur quoi : l’énergie, les déplacements, les produits jetés.',
      'de faire moins d’erreurs': 'Précisez lesquelles : une saisie, un dosage, une livraison.',
      'de décider plus vite': 'Précisez quelle décision, et qui la prend.',
    },
  },
  decide: { picto: 'groupe', retenir: 'Celui qui s’en sert veut du confort, celui qui paie regarde le prix. Préparez un argument pour chacun.', pages: [officielle('etudeMarche', 'Distinguer le client de l’utilisateur')] },
  autres: { picto: 'balance', retenir: 'Reconnaissez ce que les autres font bien. Un dossier sans concurrent inquiète plus qu’il ne rassure.', pages: [officielle('annuaire', 'Vérifier l’activité d’un concurrent français'), officielle('prix', 'Relever les prix des concurrents')] },
  taille: { picto: 'cible', retenir: 'Comptez les clients un par un avant de parler de millions : combien sont-ils, et combien pouvez-vous en appeler ?', pages: [officielle('inseeSecteurs', 'Le nombre d’entreprises de chaque secteur')] },
  terrain: { picto: 'bulles', retenir: 'Laissez parler. Si vous présentez votre solution trop tôt, on vous répondra par politesse.', pages: [officielle('entretiens', 'Préparer et mener un entretien'), officielle('questionnaire', 'Écrire un questionnaire')] },
};

const premier = (p: Projet) => p.segments.find((s) => s.id === p.segmentPrincipal) ?? p.segments[0];
/** Le conseil : celui de la dernière réponse cliquée, sinon celui de la question. */
export function conseil(q: CleQuestion, p: Projet): string {
  const r = RICHES[q]; if (!r) return '';
  const s = premier(p); const fin = (t = '') => enPuces(t);
  const dites = q === 'client' ? [s?.nom ?? ''] : q === 'probleme' ? [p.resultat.probleme] : q === 'actuel' ? [p.concurrents[0]?.nom ?? ''] : q === 'moment' ? [s?.frequence ?? ''] : q === 'limites' ? fin(s?.limites) : q === 'consequence' ? fin(s?.consequence) : q === 'promesse' ? [p.proposition.benefice] : [];
  for (const x of dites.reverse()) { const c = Object.entries(r.selon ?? {}).find(([k]) => pareil(k, x)); if (c) return c[1]; }
  return r.retenir;
}
export const Conseil = ({ q }: { q: CleQuestion }) => { const { p } = useAtelier(); return <div className="ri-conseil"><h3><Picto n="idee" />À retenir</h3><p role="status">{colle(conseil(q, p))}</p></div>; };

const LIGNES: Partial<Record<CleQuestion, string>> = { client: 'Votre client', probleme: 'Son problème', actuel: 'Aujourd’hui', moment: 'Fréquence', limites: 'Ce qui le gêne', consequence: 'Ce qu’il risque', promesse: 'Votre promesse', decide: 'Qui achète', autres: 'Autres solutions', taille: 'Votre marché', terrain: 'Vos échanges' };
/** Le portrait du client : une image par question, qui prend ses couleurs avec la réponse. */
export function Portrait({ ici }: { ici?: CleQuestion }) {
  const { p, aller } = useAtelier();
  const e = etapes(p).find((x) => x.cle === 'clients')!; const l = [...e.questions, ...e.plus];
  const faits = l.filter((q) => q.repondu(p)).length; const dit = ici ? reponseA(ici, p) : '';
  return (
    <section className="ri-portrait" aria-labelledby="ri-portrait">
      <h3 id="ri-portrait">Le portrait de votre client <span>{faits} sur {l.length}</span></h3>
      <ul>{l.map((q, k) => { const oui = q.repondu(p); return (
        <li key={q.cle}><button type="button" className={`${oui ? 'est-plein' : ''}${q.cle === ici ? ' est-ici' : ''}`} aria-current={q.cle === ici ? 'step' : undefined} aria-label={`${titreQuestion(q, p)} ${oui ? 'Répondu.' : 'Sans réponse.'}`} title={LIGNES[q.cle]} onClick={() => aller('guide', `clients/${k + 1}`)}><Picto n={RICHES[q.cle]!.picto} /></button></li>); })}</ul>
      {ici && <p><b>{LIGNES[ici]} :</b> {dit || 'votre réponse s’écrira ici, et dans votre dossier.'}</p>}
    </section>
  );
}

/** Le résumé de l'étape : le portrait en grand. Une carte par question, à cliquer pour répondre ou corriger. */
export function PortraitCartes() {
  const { p, aller } = useAtelier();
  const e = etapes(p).find((x) => x.cle === 'clients')!; const l = [...e.questions, ...e.plus];
  return <ul className="ri-fiche">{l.map((q, k) => { const v = q.repondu(p) ? reponseA(q.cle, p) : ''; return (
    <li key={q.cle}><button type="button" className={v ? 'est-plein' : ''} aria-label={v ? `Modifier : ${titreQuestion(q, p)} ${v}` : `Répondre : ${titreQuestion(q, p)}`} onClick={() => aller('guide', `clients/${k + 1}`)}>
      <Picto n={RICHES[q.cle]!.picto} /><span>{v ? <><small>{LIGNES[q.cle]}</small><b>{v}</b></> : <b>{colle(titreQuestion(q, p))}</b>}</span></button></li>); })}</ul>;
}

export function AllerVoir({ q }: { q: CleQuestion }) {
  const l = RICHES[q]?.pages; if (!l) return null;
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
