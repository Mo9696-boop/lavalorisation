/**
 * L'accueil : le projet entier sur une ligne. Chaque étape est un point ; on y
 * entre, on répond, et on revient ici, où la carte de l'étape montre ce qu'on a mis.
 * Les curseurs du bas font bouger les cartes « ventes » et « argent » en direct.
 */
import { useEffect, useMemo, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { LEVIERS_NEUTRES } from './modele.ts';
import { appliquer, entreeDe, simuler, type Resultat } from './finance.ts';
import { avancement, planifier, versIso, versJour } from './calendrier.ts';
import { aDesChiffres } from './analyse.ts';
import { aidesPour } from './donnees.ts';
import { phraseStade } from './nature.ts';
import { argentEnClair, etapes, reponseA, richesse, type CleEtape, type Etape } from './parcours.ts';
import { suggestions } from './regles.ts';
import { aVenir } from './planning.ts';
import { Curseur, useAtelier } from './champs.tsx';
import { Courbes, TEINTES, TIRETS } from './graphes.tsx';
import { Dessin } from './dessins.tsx';
import { Scene } from './scene.tsx';
import { retour } from './guide.tsx';
import { dateCourte, euroCourt, pluriel } from './format.ts';

/** Un tout petit graphique, sans axe : la forme suffit, les chiffres sont dans l'étape. */
function Mini({ valeurs, barres = false }: { valeurs: number[]; barres?: boolean }) {
  const [a, b] = [Math.min(0, ...valeurs), Math.max(0, ...valeurs)];
  const Y = (v: number) => 2 + ((b - v) / (b - a || 1)) * 36; const pas = 160 / valeurs.length;
  return (
    <svg className="par-mini" viewBox="0 0 160 40" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" x2="160" y1={Y(0)} y2={Y(0)} stroke="#a69d8e" vectorEffect="non-scaling-stroke" />
      {barres ? valeurs.map((v, i) => v > 0 && <rect key={i} x={i * pas + pas * 0.15} width={pas * 0.7} y={Y(v)} height={Math.max(1, Y(0) - Y(v))} fill={TEINTES[0]} />)
        : <polyline points={valeurs.map((v, i) => `${(i / (valeurs.length - 1)) * 160},${Y(v)}`).join(' ')} fill="none" stroke={TEINTES[0]} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />}
    </svg>
  );
}

/** Ce que l'étape contient déjà. Rien d'écrit : à quoi elle sert. */
function Contenu({ e, r }: { e: Etape; r: Resultat }): ReactNode {
  const { p, donnees } = useAtelier();
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  const vide = <span>{e.sert}</span>;
  if (!e.faites) return vide;
  const R: Record<CleEtape, () => ReactNode> = {
    idee: () => <><span>{reponseA('resultat', p) || e.sert}</span>{phraseStade(p) && <strong>{phraseStade(p)}</strong>}</>,
    clients: () => <><strong>{reponseA('client', p)}</strong><span>{p.resultat.probleme}</span></>,
    protection: () => <span>{reponseA(e.questions[0].cle, p)}</span>,
    ventes: () => <><strong>{reponseA('prix', p) || reponseA('vente', p)}</strong>{r.mois.some((m) => m.facture > 0) && <><Mini barres valeurs={Array.from({ length: 12 }, (_, i) => r.mois.slice(i * 3, i * 3 + 3).reduce((s, m) => s + m.facture, 0))} /><span>{euroCourt(r.mois.reduce((s, m) => s + m.facture, 0))} en trois ans</span></>}</>,
    argent: () => { if (!aDesChiffres(p, r)) return vide; const a = argentEnClair(p, r); return <><span>{a.avant}</span><strong>{a.gros}</strong><Mini valeurs={r.mois.map((m) => m.tresorerie)} /></>; },
    aides: () => { const n = donnees ? aidesPour(donnees, p).length : 0; return <><strong>{n ? pluriel(n, 'aide à regarder', 'aides à regarder') : p.domaine}</strong><span>{[n ? p.domaine : '', p.region].filter(Boolean).join(', ')}</span></>; },
    planning: () => { const av = avancement(p.taches); const x = aVenir(plan, 1)[0]; const auj = versJour(new Date().toISOString()); return <><strong>{av.faites} sur {av.total} terminés</strong><i className="ate-jauge"><i style={{ width: `${av.pct ?? 0}%` }} /></i>{x && <span>{x.tache.titre || 'Sans titre'}, {x.debut > auj ? `le ${dateCourte(versIso(x.debut))}` : x.fin < auj ? 'en retard' : 'en ce moment'}</span>}</>; },
    dossier: () => <strong>{reponseA('document', p)}</strong>,
  };
  return R[e.cle]();
}

const NEUTRE = { clientsPct: 100, prixPct: 100, depensesPct: 100, decalageLancement: 0 };
const pct = (v: number) => (v === 100 ? 'Comme prévu' : `${v > 100 ? '+' : '−'}${Math.abs(v - 100)} %`);

export function Accueil() {
  const { p, aller } = useAtelier();
  const [essai, setEssai] = useState(NEUTRE);
  const l = etapes(p);
  const ici = l.find((e) => !e.finie);
  const urgents = useMemo(() => suggestions(p).filter((s) => s.urgent), [p]);
  const base = useMemo(() => simuler(entreeDe(p), 'confirmes'), [p]);
  const bouge = JSON.stringify(essai) !== JSON.stringify(NEUTRE);
  const r = useMemo(() => (bouge ? simuler(appliquer(entreeDe(p), { ...LEVIERS_NEUTRES, ...essai }), 'confirmes') : base), [p, essai, bouge, base]);
  const a = argentEnClair(p, r);
  const finies = l.filter((e) => e.finie).length; const t = richesse(p);
  const aEnrichir = l.find((e) => e.finie && e.plusFaits < e.plus.length);
  /* L'étape qu'on vient de remplir : dite dans le bandeau, animée sur la ligne. */
  const [neuve] = useState(retour.cle);
  useEffect(() => { retour.cle = ''; }, []);
  const remplie = l.find((e) => e.cle === neuve && e.finie);
  const touche = (x: KeyboardEvent) => {
    const s = x.key === 'ArrowRight' || x.key === 'ArrowDown' ? 1 : x.key === 'ArrowLeft' || x.key === 'ArrowUp' ? -1 : 0; if (!s) return;
    const t = [...x.currentTarget.querySelectorAll('a')]; const k = t.indexOf(document.activeElement as HTMLAnchorElement); if (k < 0 || !t[k + s]) return;
    x.preventDefault(); t[k + s].focus();
  };
  return (
    <div className="par">
      <section className="par-suite" aria-labelledby="par-suite">
        <Scene p={p} l={l} ici={ici?.cle} neuve={remplie?.cle} ouvrir={(cle) => aller('guide', cle)} />
        <div>
          <p>{remplie ? `${remplie.nom} : étape remplie. ` : ''}{ici ? `${remplie ? 'Ensuite, étape' : 'Étape'} ${l.indexOf(ici) + 1} sur ${l.length}` : 'Tout votre parcours est rempli.'}</p>
          <h3 id="par-suite">{ici ? ici.nom : 'Relisez et présentez votre projet'}</h3>
          <p>{ici ? ici.sert : 'Vos réponses sont prêtes à servir dans vos documents.'}</p>
          <p className="par-riche"><i className="ate-jauge" aria-hidden="true"><i style={{ width: `${(t.faits / t.total) * 100}%` }} /></i>{pluriel(t.faits, 'réponse', 'réponses')} sur {t.total} dans vos documents</p>
          {!ici && aEnrichir && <button type="button" className="ate-lien" onClick={() => aller('guide', `${aEnrichir.cle}/${aEnrichir.questions.length + 1 + aEnrichir.plus.findIndex((q) => !q.repondu(p))}`)}>Ajouter des détails</button>}
        </div>
        <button type="button" className="ate-btn ate-btn--fort" onClick={() => (ici ? aller('guide', ici.cle) : aller('studio'))}>{ici ? (ici.faites ? 'Continuer cette étape' : 'Commencer cette étape') : 'Ouvrir mes documents'}</button>
      </section>
      <ol className="par-ligne" onKeyDown={touche} aria-label={`Votre parcours : ${pluriel(finies, 'étape remplie', 'étapes remplies')} sur ${l.length}`}>
        {l.map((e, k) => {
          const alerte = urgents.find((s) => e.modules.includes(s.module));
          const etat = e.finie ? 'est-finie' : e.faites ? 'est-commencee' : 'est-vide';
          return (
            <li key={e.cle} className={`${etat}${e === ici ? ' est-ici' : ''}${e === remplie ? ' est-neuve' : ''}`} style={{ '--k': k + 1 } as CSSProperties}>
              <a href={`#guide/${e.cle}`} onClick={(x) => { x.preventDefault(); aller('guide', e.cle); }}>
                <i className="par-point" aria-hidden="true">{e.finie ? <svg viewBox="0 0 20 20" width="20" height="20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3" /></svg> : k + 1}</i>
                <span className="par-carte" style={{ viewTransitionName: `etape-${e.cle}` }}>
                  <Dessin e={e.cle} plein={e.finie} />
                  <b>{e.nom}</b>
                  <Contenu e={e} r={r} />
                  {alerte && <em>{alerte.titre}</em>}
                  {e.finie ? <><span className="ate-cache">Étape remplie</span>{e.plusFaits < e.plus.length && <small>{pluriel(e.plus.length - e.plusFaits, 'détail à ajouter', 'détails à ajouter')}</small>}</> : <small>{e === ici ? 'Vous êtes ici' : e.faites ? `${e.faites} sur ${e.questions.length}` : e.acreer ? 'À créer' : pluriel(e.questions.length, 'question')}</small>}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      {aDesChiffres(p, base) && <section className="par-essai" aria-labelledby="par-essai">
        <div>
          <h3 id="par-essai">Et si… ?</h3>
          <p>Bougez les curseurs : la ligne et la courbe suivent. C’est un essai, vos chiffres ne changent pas.</p>
          {p.finance.revenus.length > 0 && <>
            <Curseur l="Clients et ventes" v={essai.clientsPct} ch={(clientsPct) => setEssai({ ...essai, clientsPct })} min={0} max={200} pas={5} dit={pct} />
            <Curseur l="Prix" v={essai.prixPct} ch={(prixPct) => setEssai({ ...essai, prixPct })} min={50} max={200} pas={5} dit={pct} />
            <Curseur l="Première vente" v={essai.decalageLancement} ch={(decalageLancement) => setEssai({ ...essai, decalageLancement })} min={-6} max={12} dit={(v) => (v ? `${pluriel(Math.abs(v), 'mois', 'mois')} plus ${v > 0 ? 'tard' : 'tôt'}` : 'Comme prévu')} />
          </>}
          <Curseur l="Dépenses, hors équipe" v={essai.depensesPct} ch={(depensesPct) => setEssai({ ...essai, depensesPct })} min={50} max={200} pas={5} dit={pct} />
          <button type="button" className="ate-btn" disabled={!bouge} onClick={() => setEssai(NEUTRE)}>Revenir à mes chiffres</button>
        </div>
        <div>
          <p className="par-verdict" role="status">{a.avant} <b>{a.gros}</b>. {a.apres}</p>
          <Courbes titre="Votre argent, mois par mois" hauteur={260} dates={r.mois.map((m) => m.date)} series={[{ nom: bouge ? 'Votre essai' : 'Vos chiffres', valeurs: r.mois.map((m) => m.tresorerie), couleur: TEINTES[0], tirets: '', epaisseur: 3 }, ...(bouge ? [{ nom: 'Vos chiffres', valeurs: base.mois.map((m) => m.tresorerie), couleur: TEINTES[4], tirets: TIRETS[1], epaisseur: 2 }] : [])]} />
        </div>
      </section>}
    </div>
  );
}
