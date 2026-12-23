/**
 * « Mon planning » : les mêmes tâches sur une frise, un tableau à colonnes, un
 * calendrier ou une liste. Une tâche s'ouvre dans une fenêtre depuis chaque vue.
 * Tout ce qui se fait à la souris se fait aussi au clavier ou au doigt.
 */
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { neuf, nouvelId, type CategorieTache, type StatutTache, type Tache } from './modele.ts';
import { avancement, creeraitCycle, planifier, versIso, versJour, type Plan, type Prevue } from './calendrier.ts';
import { CATEGORIES_TACHE, JALONS_PROPOSES, LU_LE, STATUTS_TACHE } from './reference.ts';
import { COLONNES, enRetard, groupeDe, GROUPES, icsDuPlan, pointPlan, type Groupe } from './planning.ts';
import { planDepart } from './plans.ts';
import { Avis, Bloc, Case, Choix, Fenetre, Grille, Lien, Nombre, Plus, Texte, Zone, useAtelier } from './champs.tsx';
import { Actions } from './modules-projet.tsx';
import { reperesSimulation } from './schemas.tsx';
import { Frise as FriseProjet } from './graphes-pilotage.tsx';
import { useLargeur } from './graphes.tsx';
import { nomFichier, telecharger } from './stockage.ts';
import { dateCourte, majuscule, moisCourt, moisLong, pluriel, typo, jourMois } from './format.ts';

const NATURES = { estimation: 'Votre estimation', officiel: 'Délai officiel', cible: 'Date visée' };
const nomDe = (t: Tache) => t.titre || 'Sans titre';
const quand = (x: Prevue) => (x.tache.type === 'jalon' || x.fin === x.debut ? dateCourte(versIso(x.debut)) : `${dateCourte(versIso(x.debut))} au ${dateCourte(versIso(x.fin))}`);
const aujourdhui = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000; };

function Editeur({ x, fermer }: { x: Prevue; fermer: () => void }) {
  const { p, maj, retirer } = useAtelier();
  const [refus, setRefus] = useState('');
  const t = x.tache;
  const U = (patch: Partial<Tache>) => maj((d) => { Object.assign(d.taches.find((y) => y.id === t.id)!, patch); });
  const jalon = t.type === 'jalon';
  const depense = p.finance.depenses.find((d) => d.tache === t.id);
  const basculer = (id: string, v: boolean) => {
    if (v && creeraitCycle(p.taches, t.id, id)) return setRefus('Impossible : ces deux tâches s’attendraient l’une l’autre.');
    setRefus('');
    U({ dependances: v ? [...t.dependances, id] : t.dependances.filter((y) => y !== id) });
  };
  return (
    <div className="pla-editeur">
      <Grille>
        <Texte l="Titre" v={t.titre} ch={(titre) => U({ titre })} max={140} />
        <Choix l="Avancement" v={t.statut} ch={(statut) => U({ statut })} options={STATUTS_TACHE} />
        <Texte type="date" l={jalon ? 'Date souhaitée' : 'Début souhaité'} v={t.debut} ch={(debut) => U({ debut })} />
        {!jalon && <Nombre l="Durée" unite="jours" min={1} max={3650} v={t.duree} ch={(n) => U({ duree: Math.round(n ?? 1) })} />}
      </Grille>
      {x.retard > 0 && <p className="ate-note">Prévue le {dateCourte(versIso(x.debut))} : elle attend la fin d’une autre tâche.</p>}
      {p.taches.length > 1 && <details className="ate-plus" open={t.dependances.length > 0}><summary>Ne peut commencer qu’après… ({t.dependances.length})</summary>
        <div className="ate-deps">{p.taches.filter((y) => y.id !== t.id).map((y) => <Case key={y.id} l={nomDe(y)} v={t.dependances.includes(y.id)} ch={(v) => basculer(y.id, v)} />)}</div></details>}
      {refus && <div role="alert"><Avis ton="attention">{refus}</Avis></div>}
      <Plus><Grille>
        <Choix l="Type" v={t.type} ch={(type) => U({ type, duree: type === 'jalon' ? 0 : t.duree || 30 })} options={{ tache: 'Tâche, avec une durée', jalon: 'Jalon, à une date' }} />
        <Choix l="Catégorie" v={t.categorie} ch={(categorie) => U({ categorie })} options={CATEGORIES_TACHE} />
        <Texte l="Responsable" v={t.responsable} ch={(responsable) => U({ responsable })} options={p.equipe.map((m) => m.nom || m.role).filter(Boolean)} />
        <Texte l="Preuve que c’est terminé" v={t.preuve} ch={(preuve) => U({ preuve })} />
        <Choix l="D’où vient ce délai ?" v={t.nature} ch={(nature) => U({ nature })} options={NATURES} />
        <Nombre l="Coût estimé" unite="€" v={t.cout} ch={(cout) => maj((d) => { d.taches.find((y) => y.id === t.id)!.cout = cout; const dep = d.finance.depenses.find((y) => y.tache === t.id); if (dep) dep.montant = cout; })} />
      </Grille>
      {t.cout !== null && t.cout > 0 && <Case l="Compter ce coût dans mes chiffres, au mois de la tâche" v={!!depense} ch={(v) => maj((d) => {
        if (v) d.finance.depenses.push({ ...neuf.depense(), libelle: t.titre, categorie: 'autre', nature: 'ponctuelle', montant: t.cout, tache: t.id });
        else d.finance.depenses = d.finance.depenses.filter((y) => y.tache !== t.id);
      })} />}
      <Zone large lignes={2} l="Description" v={t.description} ch={(description) => U({ description })} /></Plus>
      {t.source && <p className="ate-note">Source : <Lien url={t.source}>page officielle</Lien>, lue le {dateCourte(LU_LE)}.</p>}
      <button type="button" className="ate-suppr" onClick={() => { fermer(); retirer(`« ${nomDe(t)} » supprimé.`, (d) => { d.taches = d.taches.filter((y) => y.id !== t.id).map((y) => ({ ...y, dependances: y.dependances.filter((z) => z !== t.id) })); d.finance.depenses = d.finance.depenses.filter((y) => y.tache !== t.id); }); }}>Supprimer {jalon ? 'ce jalon' : 'cette tâche'}</button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Les quatre vues                                                      */
/* ------------------------------------------------------------------ */

interface PropsVue { l: Prevue[]; plan: Plan; auj: number; ouvrir: (id: string) => void; changer: (id: string, patch: Partial<Tache>) => void }

const H = 40;
const ZOOMS = { tout: 'Tout voir', mois: 'Par mois', semaine: 'Par semaine' };
function VueFrise({ l, plan, auj, ouvrir, changer }: PropsVue) {
  const [ref, L] = useLargeur();
  const [zoom, setZoom] = useState<keyof typeof ZOOMS>('tout');
  const [geste, setGeste] = useState<{ id: string; etire: boolean; j: number } | null>(null);
  const depart = useRef<{ x: number; bouge: boolean } | null>(null);
  const boite = useRef<HTMLDivElement>(null);
  const tri = [...l].sort((a, b) => a.debut - b.debut || a.fin - b.fin);
  const nom = L < 560 ? 116 : 230;
  const un = versJour(`${versIso(Math.min(auj, ...tri.map((x) => x.debut))).slice(0, 7)}-01`);
  const bout = Math.max(auj, ...tri.map((x) => x.fin)) + 14;
  const jours = bout - un;
  const px = Math.max((L - nom - 2) / jours, zoom === 'tout' ? 0.5 : zoom === 'mois' ? 6 : 18);
  const X = (j: number) => (j - un) * px;
  const mois: number[] = [];
  for (let d = new Date(un * 86_400_000); d.getTime() / 86_400_000 < bout; d.setUTCMonth(d.getUTCMonth() + 1)) mois.push(d.getTime() / 86_400_000);
  const saute = Math.max(1, Math.ceil(52 / (px * 30)));
  const lundis = zoom === 'semaine' ? Array.from({ length: Math.ceil(jours / 7) + 1 }, (_, i) => un + ((4 - (un % 7) + 7) % 7) + i * 7).filter((j) => j < bout) : [];
  const rang = new Map(tri.map((x, i) => [x.tache.id, i]));
  useEffect(() => { if (boite.current && zoom !== 'tout') boite.current.scrollLeft = Math.max(0, X(auj) - 60); }, [zoom, L]); // eslint-disable-line react-hooks/exhaustive-deps

  const poser = (x: Prevue, etire: boolean, j: number) => {
    if (!j) return;
    if (etire) changer(x.tache.id, { duree: Math.max(1, x.tache.duree + j) }); else changer(x.tache.id, { debut: versIso(x.debut + j) });
  };
  /* Au doigt, glisser fait défiler la frise : la tâche s'ouvre et se date dans sa fenêtre. */
  const bas = (e: PointerEvent, x: Prevue, etire: boolean) => { if (e.pointerType === 'touch' || e.button) return; e.stopPropagation(); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); depart.current = { x: e.clientX, bouge: false }; setGeste({ id: x.tache.id, etire, j: 0 }); };
  const bouge = (e: PointerEvent) => { if (!depart.current || !geste) return; e.stopPropagation(); const d = e.clientX - depart.current.x; if (Math.abs(d) > 4) depart.current.bouge = true; if (depart.current.bouge) setGeste({ ...geste, j: Math.round(d / px) }); };
  /* La date vient de l'endroit où l'on relâche, pas du dernier dessin : un geste rapide ne perd rien. */
  const haut = (e: PointerEvent, x: Prevue) => { if (!geste || !depart.current) return; e.stopPropagation(); const d = e.clientX - depart.current.x; if (Math.abs(d) > 4) depart.current.bouge = true; if (depart.current.bouge) poser(x, geste.etire, Math.round(d / px)); setGeste(null); };
  const touche = (e: KeyboardEvent, x: Prevue) => {
    const s = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!s) return;
    e.preventDefault(); poser(x, e.shiftKey && x.tache.type === 'tache', s);
  };
  const largeur = X(bout);
  return (
    <>
      <div className="pla-outils"><div className="ate-onglets" role="group" aria-label="Échelle">{(Object.keys(ZOOMS) as (keyof typeof ZOOMS)[]).map((z) => <button key={z} type="button" aria-pressed={zoom === z} onClick={() => setZoom(z)}>{ZOOMS[z]}</button>)}</div>
        <ul className="gr-legende pla-legende">{COLONNES.map((s) => <li key={s}><i className={`pla-puce est-${s}`} />{STATUTS_TACHE[s]}</li>)}</ul></div>
      <div ref={ref}><div className="pla-frise" ref={boite} tabIndex={0} role="region" aria-label="Frise des tâches">
        <div style={{ width: nom + largeur, position: 'relative' }}>
          <div className="pla-mois" style={{ marginLeft: nom, width: largeur }} aria-hidden="true">{mois.map((m, i) => i % saute === 0 && <span key={m} style={{ left: X(m) }}>{moisCourt(versIso(m))}</span>)}
            <b className="pla-auj" style={{ left: Math.min(Math.max(88, X(auj)), Math.max(88, largeur - 88)) }}>Aujourd’hui, {jourMois(versIso(auj))}</b></div>
          <svg className="pla-fond" style={{ left: nom }} width={largeur} height={tri.length * H} aria-hidden="true">
            {lundis.map((j) => <line key={`s${j}`} x1={X(j)} x2={X(j)} y1={0} y2={tri.length * H} stroke="#efe9dc" />)}
            {mois.map((m) => <line key={m} x1={X(m)} x2={X(m)} y1={0} y2={tri.length * H} stroke="#d6cdbb" />)}
            {tri.map((x, i) => x.tache.dependances.map((d) => {
              const k = rang.get(d); const am = plan.parId.get(d); if (k === undefined || !am) return null;
              const x1 = X(am.fin + 1); const x2 = X(x.debut); const mx = Math.max(x1 + 4, Math.min(x2 - 4, x1 + 8));
              return <path key={d + x.tache.id} d={`M${x1} ${k * H + H / 2}H${mx}V${i * H + H / 2}H${Math.max(x2, mx)}`} fill="none" stroke="#8a8172" strokeWidth="1.2" />;
            }))}
            <line x1={X(auj)} x2={X(auj)} y1={0} y2={tri.length * H} stroke="#1a7a3c" strokeWidth="2.5" />
          </svg>
          <ol>{tri.map((x) => {
            const t = x.tache; const g = geste?.id === t.id ? geste : null; const jalon = t.type === 'jalon';
            const gauche = X(x.debut + (g && !g.etire ? g.j : 0)); const large = Math.max(10, (Math.max(1, x.fin + 1 - x.debut + (g?.etire ? g.j : 0))) * px);
            return (
              <li key={t.id} style={{ height: H }}>
                <button type="button" className="pla-nom" style={{ width: nom }} title={nomDe(t)} onClick={() => ouvrir(t.id)}>{enRetard(x, auj) && <i className="pla-alerte" aria-hidden="true">!</i>}<span>{nomDe(t)}</span></button>
                <button type="button" className={`pla-barre est-${t.statut}${jalon ? ' est-jalon' : ''}${g ? ' est-prise' : ''}`} style={{ left: nom + (jalon ? gauche - 9 : gauche), width: jalon ? 18 : large }}
                  title={typo(`${nomDe(t)} : ${quand(x)}`)} aria-label={typo(`${nomDe(t)}, ${quand(x)}, ${STATUTS_TACHE[t.statut].toLowerCase()}${enRetard(x, auj) ? ', en retard' : ''}. Entrée pour ouvrir, flèches pour déplacer d’un jour.`)}
                  onPointerDown={(e) => bas(e, x, false)} onPointerMove={bouge} onPointerUp={(e) => haut(e, x)} onPointerCancel={() => setGeste(null)} onKeyDown={(e) => touche(e, x)}
                  onClick={() => { if (depart.current?.bouge) { depart.current = null; return; } depart.current = null; ouvrir(t.id); }}>
                  {!jalon && large > 26 && <i className="pla-poignee" onPointerDown={(e) => bas(e, x, true)} onPointerMove={bouge} onPointerUp={(e) => haut(e, x)} />}
                </button>
                {g && depart.current?.bouge && <b className="pla-bulle" style={{ left: nom + gauche }}>{g.etire ? pluriel(Math.max(1, t.duree + g.j), 'jour') : dateCourte(versIso(x.debut + g.j))}</b>}
              </li>
            );
          })}</ol>
        </div>
      </div></div>
      <p className="ate-note">Le trait vert marque aujourd’hui. Glissez une barre pour changer sa date, son bord droit pour changer sa durée. Cliquez pour l’ouvrir. Une tâche en retard décale celles qui l’attendent.</p>
    </>
  );
}

function VueTableau({ l, auj, ouvrir, changer }: PropsVue) {
  const [survol, setSurvol] = useState<StatutTache | null>(null);
  return (
    <div className="pla-tableau">{COLONNES.map((s) => {
      const c = l.filter((x) => x.tache.statut === s).sort((a, b) => a.debut - b.debut);
      return (
        <section key={s} className={survol === s ? 'est-visee' : ''} aria-label={STATUTS_TACHE[s]}
          onDragOver={(e) => { e.preventDefault(); if (survol !== s) setSurvol(s); }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setSurvol(null); }}
          onDrop={(e) => { e.preventDefault(); setSurvol(null); const id = e.dataTransfer.getData('text/plain'); if (l.some((x) => x.tache.id === id)) changer(id, { statut: s }); }}>
          <h4><i className={`pla-puce est-${s}`} />{STATUTS_TACHE[s]} <span>{c.length}</span></h4>
          <ul>{c.map((x) => (
            <li key={x.tache.id} draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', x.tache.id); e.dataTransfer.effectAllowed = 'move'; }}>
              <button type="button" onClick={() => ouvrir(x.tache.id)}>{x.tache.type === 'jalon' && '◆ '}{nomDe(x.tache)}</button>
              <small>{quand(x)}{x.tache.responsable && ` · ${x.tache.responsable}`}</small>
              {enRetard(x, auj) && <b className="pla-retard">En retard</b>}
              <select aria-label={typo(`Avancement : ${nomDe(x.tache)}`)} value={s} onChange={(e) => changer(x.tache.id, { statut: e.target.value as StatutTache })}>{Object.entries(STATUTS_TACHE).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
            </li>
          ))}</ul>
          {!c.length && <p>Glissez une tâche ici.</p>}
        </section>
      );
    })}</div>
  );
}

function VueCalendrier({ l, auj, ouvrir }: PropsVue) {
  const [m, setM] = useState(versIso(auj).slice(0, 7));
  const premier = versJour(`${m}-01`);
  const [a, mo] = m.split('-').map(Number);
  const nb = new Date(Date.UTC(a, mo, 0)).getUTCDate();
  const avant = (new Date(premier * 86_400_000).getUTCDay() + 6) % 7;
  const aller = (k: number) => setM(new Date(Date.UTC(a, mo - 1 + k, 1)).toISOString().slice(0, 7));
  const du = (j: number) => l.flatMap((x) => {
    if (x.tache.type === 'jalon') return x.debut === j ? [{ x, dit: 'Jalon' }] : [];
    return [...(x.debut === j ? [{ x, dit: x.fin === j ? 'À faire' : 'Début' }] : []), ...(x.fin === j && x.fin !== x.debut ? [{ x, dit: 'Fin' }] : [])];
  });
  const encours = l.filter((x) => x.tache.type === 'tache' && x.tache.statut !== 'fait' && x.debut < premier && x.fin >= premier + nb);
  const vide = !Array.from({ length: nb }, (_, i) => du(premier + i).length).some(Boolean);
  return (
    <>
      <div className="pla-outils"><h4 aria-live="polite">{majuscule(moisLong(`${m}-01`))}</h4><div className="ate-boutons"><button type="button" className="ate-btn" onClick={() => aller(-1)}>Mois précédent</button><button type="button" className="ate-btn" onClick={() => setM(versIso(auj).slice(0, 7))}>Aujourd’hui</button><button type="button" className="ate-btn" onClick={() => aller(1)}>Mois suivant</button></div></div>
      <div className="pla-cal"><ul className="pla-jours" aria-hidden="true">{['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'].map((j) => <li key={j}>{j}</li>)}</ul>
        <ol>{Array.from({ length: nb }, (_, i) => { const j = premier + i; const e = du(j); return (
          <li key={j} className={`${e.length ? '' : 'est-vide'}${j === auj ? ' est-auj' : ''}`} style={i === 0 ? { gridColumnStart: avant + 1 } : undefined}>
            <time dateTime={versIso(j)}>{i + 1}</time>
            {e.map(({ x, dit }) => <button key={x.tache.id + dit} type="button" className={`est-${x.tache.statut}`} onClick={() => ouvrir(x.tache.id)}><small>{dit}</small> {nomDe(x.tache)}</button>)}
          </li>); })}</ol></div>
      {vide && <p className="ate-note">Rien ne commence ni ne finit ce mois-ci.</p>}
      {encours.length > 0 && <p className="ate-note">En cours tout le mois : {encours.map((x) => nomDe(x.tache)).join(', ')}.</p>}
    </>
  );
}

function VueListe({ l, auj, ouvrir, changer }: PropsVue) {
  return (
    <>{(Object.keys(GROUPES) as Groupe[]).map((g) => {
      const c = l.filter((x) => groupeDe(x, auj) === g).sort((a, b) => a.debut - b.debut);
      return c.length > 0 && (
        <section key={g} className="pla-liste"><h4>{GROUPES[g]} <span>{c.length}</span></h4>
          <ul>{c.map((x) => (
            <li key={x.tache.id} className={`est-${x.tache.statut}`}>
              <input type="checkbox" checked={x.tache.statut === 'fait'} aria-label={typo(`Terminé : ${nomDe(x.tache)}`)} onChange={(e) => changer(x.tache.id, { statut: e.target.checked ? 'fait' : 'a-faire' })} />
              <button type="button" onClick={() => ouvrir(x.tache.id)}><b>{x.tache.type === 'jalon' && '◆ '}{nomDe(x.tache)}</b><span>{quand(x)} · {STATUTS_TACHE[x.tache.statut]}{x.tache.responsable && ` · ${x.tache.responsable}`}</span></button>
            </li>
          ))}</ul>
        </section>
      );
    })}</>
  );
}

/* ------------------------------------------------------------------ */

const VUES_PLAN = { frise: 'Frise', tableau: 'Tableau', calendrier: 'Calendrier', liste: 'Liste' };
type VuePlan = keyof typeof VUES_PLAN;
/** La vue choisie reste la même quand on revient sur l'écran. */
let gardee: VuePlan | null = null;

export function Route() {
  const { p, maj, dire, retirer, aller } = useAtelier();
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  const [vue, setVue] = useState<VuePlan>(() => gardee ?? (matchMedia('(width < 40rem)').matches ? 'liste' : 'frise'));
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [filtre, setFiltre] = useState<CategorieTache | ''>('');
  const [neuve, setNeuve] = useState('');
  const auj = aujourdhui();
  const av = avancement(p.taches);
  const pt = pointPlan(plan, auj);
  const l = plan.prevues.filter((x) => !filtre || x.tache.categorie === filtre);
  const changer = (id: string, patch: Partial<Tache>) => {
    const suite = planifier(p.taches.map((t) => (t.id === id ? { ...t, ...patch } : t)), p.finance.debut).parId.get(id)!;
    /* Trop tôt : la tâche garde la première date que ses dépendances permettent. */
    const tot = patch.debut !== undefined && suite.debut > versJour(patch.debut);
    maj((d) => { Object.assign(d.taches.find((t) => t.id === id)!, patch, tot ? { debut: versIso(suite.debut) } : {}); });
    if (tot) dire(`« ${nomDe(suite.tache)} » attend une autre tâche : pas avant le ${dateCourte(versIso(suite.debut))}.`);
  };
  const ajouter = (o: Partial<Tache>) => { const id = nouvelId('t'); maj((d) => { d.taches.push({ ...neuf.tache(), debut: versIso(auj), duree: 14, ...o, id }); }); setFiltre(''); return id; };
  const pret = planDepart(p, versIso(auj)).filter((t) => !p.taches.some((y) => y.id === t.id));
  const poserPlan = () => retirer(`${pluriel(pret.length, 'tâche ajoutée', 'tâches ajoutées')} au planning.`, (d) => { d.taches.push(...pret); });
  const proposes = JALONS_PROPOSES.filter((j) => !p.taches.some((t) => t.titre === j.titre));
  const reperes = reperesSimulation(p);
  const retiennent = plan.prevues.filter((x) => x.tache.statut !== 'fait' && (x.tache.statut === 'bloque' || x.fin < auj) && plan.prevues.some((y) => y.attend.includes(x.tache.id)));
  const props: PropsVue = { l, plan, auj, ouvrir: setOuvert, changer };
  const choisie = ouvert ? plan.parId.get(ouvert) : undefined;
  const saisie = (
    <form className="pla-ajout" onSubmit={(e) => { e.preventDefault(); const titre = neuve.trim(); if (!titre) return; ajouter({ titre }); setNeuve(''); dire('Tâche ajoutée. Cliquez dessus pour changer ses dates.'); }}>
      <label htmlFor="pla-neuve">Ajouter une tâche</label><input id="pla-neuve" type="text" value={neuve} maxLength={140} placeholder="Appeler trois clients" onChange={(e) => setNeuve(e.target.value)} />
      <button type="submit" className="ate-btn">Ajouter</button>
    </form>
  );
  if (!p.taches.length) return (
    <>
      <section className="pla-depart">
        <h3>Partir d’un planning tout prêt</h3>
        <p>L’outil pose {pluriel(pret.length, 'tâche', 'tâches')} dans l’ordre à partir d’aujourd’hui, selon vos réponses. Les durées sont des suppositions : vous changez les dates, vous supprimez, vous ajoutez.</p>
        <ol>{pret.map((t) => <li key={t.id}>{t.type === 'jalon' && '◆ '}{t.titre}</li>)}</ol>
        <button type="button" className="ate-btn ate-btn--fort" onClick={poserPlan}>Créer mon planning</button>
      </section>
      <Bloc titre="Ou commencer de zéro">{saisie}</Bloc>
    </>
  );
  return (
    <>
      <ul className="pla-point">
        <li><span>Avancement</span><b>{av.faites} sur {av.total}</b><i className="ate-jauge"><i style={{ width: `${av.pct ?? 0}%` }} /></i></li>
        <li className={pt.retards ? 'est-alerte' : ''}><span>En retard</span><b>{pt.retards || 'Rien'}</b></li>
        <li><span>Dans les sept jours</span><b>{pt.semaine ? pluriel(pt.semaine, 'tâche') : 'Rien'}</b></li>
        <li><span>Prochain jalon</span>{pt.jalon ? <button type="button" onClick={() => setOuvert(pt.jalon!.tache.id)}>{nomDe(pt.jalon.tache)}, {dateCourte(versIso(pt.jalon.debut))}</button> : <b>Aucun</b>}</li>
      </ul>
      {plan.cycles.map((c, i) => <Avis key={i} ton="attention"><b>Ces tâches s’attendent en boucle :</b> {[...c, c[0]].map((id) => nomDe(plan.parId.get(id)!.tache)).join(' → ')}. Ouvrez l’une d’elles et retirez une dépendance.</Avis>)}
      {saisie}
      <section className="pla-vues" aria-label="Vos tâches">
        <div className="pla-barre-vues">
          <div className="ate-onglets" role="group" aria-label="Façon de voir">{(Object.keys(VUES_PLAN) as VuePlan[]).map((v) => <button key={v} type="button" aria-pressed={vue === v} onClick={() => { gardee = v; setVue(v); }}>{VUES_PLAN[v]}</button>)}</div>
          <Choix l="Montrer" v={filtre} vide="Toutes les catégories" ch={(v) => setFiltre(v)} options={Object.fromEntries(Object.entries(CATEGORIES_TACHE).filter(([k]) => p.taches.some((t) => t.categorie === k)))} />
        </div>
        {!l.length ? <p className="ate-note">Aucune tâche dans cette catégorie.</p> : vue === 'frise' ? <VueFrise {...props} /> : vue === 'tableau' ? <VueTableau {...props} /> : vue === 'calendrier' ? <VueCalendrier {...props} /> : <VueListe {...props} />}
      </section>
      {retiennent.length > 0 && <Bloc titre="À débloquer en premier"><ul className="ate-liste">{retiennent.map((x) => <li key={x.tache.id}><b>{nomDe(x.tache)}</b>{x.tache.statut === 'bloque' ? ' (bloqué)' : ' (en retard)'} retient {plan.prevues.filter((y) => y.attend.includes(x.tache.id)).map((y) => typo(`« ${nomDe(y.tache)} »`)).join(', ')}.</li>)}</ul></Bloc>}
      <Bloc titre="Ajouter des tâches toutes prêtes" repli="Un planning de départ, des jalons, les démarches pour créer la société.">
        <div className="ate-boutons">
          {pret.length > 0 && <button type="button" className="ate-btn" onClick={poserPlan}>Ajouter le planning de départ ({pluriel(pret.length, 'tâche')})</button>}
          <button type="button" className="ate-btn" onClick={() => aller('creation')}>Voir les démarches de création</button>
        </div>
        {proposes.length > 0 && <><p>Jalons souvent utiles</p><div className="ate-boutons">{proposes.map((j) => <button key={j.titre} type="button" className="ate-btn" onClick={() => setOuvert(ajouter({ type: 'jalon', duree: 0, nature: 'cible', titre: j.titre, categorie: j.categorie, preuve: j.preuve }))}>+ {j.titre}</button>)}</div></>}
      </Bloc>
      <Bloc titre="Ce que l’outil vous conseille de faire" repli="Des actions tirées de vos réponses, à ajouter au planning."><Actions /></Bloc>
      {(reperes.length > 0 || p.taches.some((t) => t.type === 'jalon')) && <Bloc titre="Jalons, argent et ventes sur une seule ligne de temps" repli="Vos jalons à côté des arrivées, des financements et des ventes prévus."><FriseProjet p={p} plan={plan} /></Bloc>}
      <Bloc titre="Mettre ces dates dans mon agenda" repli="Un fichier que les agendas courants savent ouvrir.">
        <p className="ate-intro">Le fichier contient les tâches qui restent à faire. Il ne se met pas à jour tout seul : téléchargez-le de nouveau si vos dates changent.</p>
        <button type="button" className="ate-btn" onClick={() => telecharger(`${nomFichier(p.nom)}-planning.ics`, icsDuPlan(plan, p.nom), 'text/calendar;charset=utf-8')}>Télécharger le fichier</button>
      </Bloc>
      {choisie && <Fenetre titre={choisie.tache.type === 'jalon' ? 'Jalon' : 'Tâche'} fermer={() => setOuvert(null)}><Editeur key={choisie.tache.id} x={choisie} fermer={() => setOuvert(null)} /></Fenetre>}
    </>
  );
}
