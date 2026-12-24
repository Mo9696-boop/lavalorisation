/** Vue « Mes simulations » : trésorerie, scénarios « Et si… ? », financements. */
import { useMemo, useState } from 'react';
import { LEVIERS_NEUTRES, neuf, nouvelId, type Leviers, type Projet } from './modele.ts';
import { appliquer, dateDuMois, entreeDe, simuler, versCsv, type Resultat } from './finance.ts';
import { planAvecRetard } from './calendrier.ts';
import { changements, LIMITES_MODELE, nomsCouts } from './documents.ts';
import { correspond, structuresPour, type DispositifCourt } from './donnees.ts';
import { horsRecherche } from './nature.ts';
import { argentEnClair } from './parcours.ts';
import { CATEGORIES_DEPENSE, STATUTS_FINANCEMENT, TYPES_FINANCEMENT } from './reference.ts';
import { statutEnClair } from '../lib/echeances.ts';
import { Avis, Bloc, Case, Choix, Curseur, Fiches, Grille, Lien, Mois, Nombre, ON, Plus, Reponses, Texte, Vide, titreOu, useAtelier } from './champs.tsx';
import { Barres, BarreEmpilee, Colonnes, Courbes, TEINTES, TIRETS } from './graphes.tsx';
import { FichesRevenus, useSimulation } from './modules-projet.tsx';
import { nomFichier, telecharger } from './stockage.ts';
import { dateCourte, euros, majuscule, moisCourt, moisLong, nombre, pluriel, pourcent } from './format.ts';

const CONF = { nom: 'Financements confirmés seulement', couleur: TEINTES[0], tirets: '', epaisseur: 3 };
const TOUS = { nom: 'Avec les financements demandés ou envisagés', couleur: TEINTES[3], tirets: TIRETS[1], epaisseur: 2.5 };

/** La courbe principale, partagée avec les documents. */
export function GrapheTresorerie({ sans, avec, largeur, hauteur }: { sans: Resultat; avec: Resultat; largeur?: number; hauteur?: number }) {
  const diff = sans.mois.some((m, i) => Math.abs(m.tresorerie - avec.mois[i].tresorerie) > 0.5);
  return <Courbes titre="Trésorerie" largeur={largeur} hauteur={hauteur} dates={sans.mois.map((m) => m.date)}
    series={[{ ...CONF, valeurs: sans.mois.map((m) => m.tresorerie) }, ...(diff ? [{ ...TOUS, valeurs: avec.mois.map((m) => m.tresorerie) }] : [])]} />;
}
const trimestres = (r: Resultat) => Array.from({ length: 12 }, (_, i) => r.mois.slice(i * 3, i * 3 + 3));
export function GrapheRevenus({ r, largeur, hauteur }: { r: Resultat; largeur?: number; hauteur?: number }) {
  const T = trimestres(r);
  const s = (f: (m: Resultat['mois'][number]) => number) => T.map((l) => l.reduce((x, m) => x + f(m), 0));
  return <Colonnes titre="Ventes encaissées et dépenses" unite="en euros, par trimestre" largeur={largeur} hauteur={hauteur} noms={T.map((l) => moisCourt(l[0].date))}
    series={[{ nom: 'Ventes encaissées', valeurs: s((m) => m.encaisse), couleur: TEINTES[0] }, { nom: 'Dépenses payées', valeurs: s((m) => m.decaissements), couleur: TEINTES[1] }]} />;
}
export function GrapheCouts({ r, largeur }: { r: Resultat; largeur?: number }) {
  return <Barres titre="Répartition des dépenses" unite="en euros, sur 36 mois" largeur={largeur} lignes={nomsCouts(r).map((x) => ({ ...x, couleur: x.nom === 'Équipe' ? TEINTES[2] : TEINTES[1] }))} />;
}
export function GrapheEquipe({ r, largeur }: { r: Resultat; largeur?: number }) {
  const T = trimestres(r);
  return <Colonnes titre="Coût de l’équipe" unite="en euros, par trimestre" largeur={largeur} hauteur={200} noms={T.map((l) => moisCourt(l[0].date))} series={[{ nom: 'Équipe', valeurs: T.map((l) => l.reduce((s, m) => s + m.salaires, 0)), couleur: TEINTES[2] }]} />;
}
export function GrapheFinancements({ p, r }: { p: Projet; r: Resultat }) {
  const s = (st: string) => p.finance.financements.filter((f) => f.statut === st).reduce((x, f) => x + (f.montant ?? 0), 0);
  const ventes = r.mois.reduce((x, m) => x + m.encaisse, 0);
  return <BarreEmpilee titre="Besoins et ressources" unite="en euros, sur 36 mois" lignes={[
    { nom: 'Dépenses', parts: [{ nom: 'Dépenses payées', valeur: r.mois.reduce((x, m) => x + m.decaissements, 0), couleur: TEINTES[1] }] },
    { nom: 'Ressources', parts: [
      { nom: 'Trésorerie de départ', valeur: p.finance.tresorerieInitiale ?? 0, couleur: TEINTES[4] }, { nom: 'Ventes encaissées', valeur: ventes, couleur: TEINTES[0] },
      { nom: 'Financements confirmés', valeur: s('confirme'), couleur: TEINTES[3] }, { nom: 'Financements non confirmés', valeur: s('demande') + s('envisage'), couleur: TEINTES[3], hachure: true },
    ] },
  ]} />;
}

function Verdict({ p, sans, avec }: { p: Projet; sans: Resultat; avec: Resultat }) {
  const d = (m: number) => moisLong(dateDuMois(p.finance.debut, m));
  const nc = p.finance.financements.some((f) => f.statut !== 'confirme' && f.montant);
  const a = argentEnClair(p, sans);
  return (
    <div className={`ate-verdict${a.ton === 'attention' ? ' est-negatif' : ''}`} aria-live="polite">
      <p className="ate-verdict-titre">{a.avant} {a.gros}.</p>
      <p>{a.apres}{nc && ` Ce résultat ne compte que les financements confirmés. En ajoutant ceux que vous demandez ou envisagez, ${avec.rupture === null ? 'votre compte reste au-dessus de zéro.' : `votre compte passe sous zéro en ${d(avec.rupture)}.`}`}</p>
      <ul className="ate-chiffres">
        <li><b>{euros(sans.besoin)}</b><span>argent à trouver{p.finance.reserve ? `, réserve de ${euros(p.finance.reserve)} comprise` : ''}</span></li>
        <li><b>{euros(sans.minimum)}</b><span>point le plus bas, en {d(sans.moisMinimum)}</span></li>
        <li><b>{euros(sans.mois[35].tresorerie)}</b><span>à la fin des 36 mois</span></li>
      </ul>
    </div>
  );
}

/* ================================================================== */
/* 9. Simulateur                                                        */
/* ================================================================== */

export function Finances() {
  const { p, maj } = useAtelier();
  const { sans, avec } = useSimulation(p);
  const [vue, setVue] = useState<'annees' | 'mois'>('annees');
  const F = (patch: Partial<Projet['finance']>) => maj((d) => { Object.assign(d.finance, patch); });
  const commence = p.finance.tresorerieInitiale !== null || sans.mois.some((m) => m.encaissements || m.decaissements) || avec.mois.some((m) => m.financements);
  const lignesM: [string, (m: Resultat['mois'][number]) => number][] = [
    ['Trésorerie en début de mois', (m) => m.debut], ['Chiffre d’affaires facturé', (m) => m.facture], ['Ventes encaissées', (m) => m.encaisse], ['Équipe', (m) => -m.salaires], ['Production', (m) => -m.production],
    ['Autres dépenses', (m) => -Object.values(m.depenses).reduce((s, v) => s + (v ?? 0), 0)], ['Flux opérationnel', (m) => m.fluxOperationnel], ['Flux d’investissement', (m) => m.fluxInvestissement], ['Flux de financement (confirmés)', (m) => m.fluxFinancement], ['Trésorerie en fin de mois', (m) => m.tresorerie],
  ];
  return (
    <>
      {commence ? <Bloc titre="Le résultat"><Verdict p={p} sans={sans} avec={avec} /><GrapheTresorerie sans={sans} avec={avec} />
        {sans.manquants.length > 0 && <Avis ton="attention"><b>Il manque des données :</b><ul>{sans.manquants.map((m) => <li key={m}>{m}</li>)}</ul></Avis>}
      </Bloc> : <Vide>Renseignez la trésorerie de départ et une première dépense : la courbe apparaît ici.</Vide>}
      <Bloc titre="Le point de départ">
        <Grille>
          <Texte type="month" l="Premier mois de la simulation" v={p.finance.debut} ch={(debut) => /^\d{4}-(0[1-9]|1[0-2])$/.test(debut) && F({ debut })} />
          <Nombre l="Argent disponible au départ" unite="€" min={-1e9} v={p.finance.tresorerieInitiale} ch={(tresorerieInitiale) => F({ tresorerieInitiale })} aide="Ce qui est déjà sur le compte. Un apport déjà versé va ici, et pas dans les financements." />
        </Grille>
        <Plus><Grille>
          <Nombre l="Réserve de sécurité" unite="€" v={p.finance.reserve} ch={(reserve) => F({ reserve })} aide="Ajoutée au besoin de financement, si vous le souhaitez." />
          <Nombre l="Délai pour payer vos fournisseurs" unite="mois" max={12} v={p.finance.delaiFournisseurs} ch={(x) => F({ delaiFournisseurs: Math.round(x ?? 0) })} />
        </Grille></Plus>
      </Bloc>
      <Bloc titre="Vos dépenses" intro="Hors taxes. Les salaires se règlent dans « Équipe et capital » : ne les ajoutez pas ici.">
        <Fiches items={p.finance.depenses} cle={(d) => d.finance.depenses} creer={neuf.depense} nom="cette dépense" ajout="Ajouter une dépense" vide="Aucune dépense."
          titre={(d) => titreOu(d.libelle, 'Dépense sans nom')} dit={(d) => `${euros(d.montant)}${d.nature === 'recurrente' ? ' par mois' : ', une fois'}`}
          champs={(d, U) => (
            <><Grille>
              <Texte l="Nom" v={d.libelle} ch={(libelle) => U({ libelle })} /><Nombre l="Montant" unite="€" v={d.montant} ch={(montant) => U({ montant })} />
              <Choix l="Rythme" v={d.nature} ch={(nature) => U({ nature })} options={{ recurrente: 'Tous les mois', ponctuelle: 'Une seule fois' }} />
              {d.tache && p.taches.some((t) => t.id === d.tache) ? <p className="ate-note">Le mois suit la tâche « {p.taches.find((t) => t.id === d.tache)!.titre} » de votre planning.</p>
                : <Mois l={d.nature === 'recurrente' ? 'À partir du' : 'Mois de la dépense'} v={d.debut} ch={(debut) => U({ debut })} />}
            </Grille>
            <Plus><Grille>
              <Choix l="Catégorie" v={d.categorie} ch={(categorie) => U({ categorie })} options={CATEGORIES_DEPENSE} />
              {d.nature === 'recurrente' && <Nombre l="Dernier mois (de 1 à 36)" min={1} max={36} v={d.fin} ch={(fin) => U({ fin })} aide="Laissez vide si elle continue." />}
              <Choix l="Nature du flux" v={d.flux} ch={(flux) => U({ flux })} options={{ operationnel: 'Fonctionnement courant', investissement: 'Investissement (matériel durable…)' }} />
            </Grille></Plus></>
          )} />
      </Bloc>
      <Bloc titre="Vos revenus"><FichesRevenus /></Bloc>
      <Bloc titre="Vos financements" intro="Tant qu’un financement n’est pas confirmé, il n’entre pas dans le résultat principal.">
        <Fiches items={p.finance.financements} cle={(d) => d.finance.financements} creer={neuf.financement} nom="ce financement" ajout="Ajouter un financement" vide="Aucun financement noté."
          titre={(f) => titreOu(f.libelle, 'Financement sans nom')} dit={(f) => `${euros(f.montant)} · ${STATUTS_FINANCEMENT[f.statut]}`}
          champs={(f, U) => (
            <Grille>
              <Texte l="Nom" v={f.libelle} ch={(libelle) => U({ libelle })} /><Choix l="Nature" v={f.type} ch={(type) => U({ type })} options={TYPES_FINANCEMENT} />
              <Nombre l="Montant supposé" unite="€" v={f.montant} ch={(montant) => U({ montant })} /><Mois l="Mois du versement" v={f.mois} ch={(mois) => U({ mois })} />
              <Choix l="Statut" v={f.statut} ch={(statut) => U({ statut })} options={STATUTS_FINANCEMENT} aide="« Confirmé » : vous avez une réponse écrite." />
              {f.type === 'pret' && <p className="ate-note">Le remboursement n’est pas calculé : ajoutez-le dans vos dépenses.</p>}
            </Grille>
          )} />
      </Bloc>
      {commence && <>
        <Bloc titre="Les graphiques" repli="Ventes, équipe, dépenses et ressources sur trois ans.">
          <div className="ate-graphes"><GrapheRevenus r={sans} />{sans.totalEquipe > 0 && <GrapheEquipe r={sans} />}{nomsCouts(sans).length > 0 && <GrapheCouts r={sans} />}<GrapheFinancements p={p} r={sans} /></div>
        </Bloc>
        <Bloc titre="Les tableaux" repli="Tous les chiffres, par année ou par mois, à télécharger." action={<button type="button" className="ate-btn" onClick={() => telecharger(`${nomFichier(p.nom)}-previsions.csv`, '\ufeff' + versCsv(sans, avec, 'Scénario de référence'), 'text/csv;charset=utf-8')}>Télécharger en CSV</button>}>
          <div className="ate-onglets" role="group" aria-label="Période">{(['annees', 'mois'] as const).map((v) => <button key={v} type="button" aria-pressed={vue === v} onClick={() => setVue(v)}>{v === 'annees' ? 'Par année' : 'Par mois'}</button>)}</div>
          <div className="ate-defile" tabIndex={0} role="region" aria-label="Tableau des prévisions">
            {vue === 'mois' ? <table className="ate-table ate-table--nb"><thead><tr><th scope="col">En euros HT</th>{sans.mois.map((m) => <th key={m.m} scope="col">{moisCourt(m.date)}</th>)}</tr></thead>
              <tbody>{lignesM.map(([n, f], i) => <tr key={n} className={i === 0 || i === 6 || i === 9 ? 'est-total' : ''}><th scope="row">{n}</th>{sans.mois.map((m) => <td key={m.m}>{nombre(Math.round(f(m)) || 0)}</td>)}</tr>)}</tbody></table>
              : <table className="ate-table ate-table--nb"><thead><tr><th scope="col">En euros HT</th>{sans.annees.map((a) => <th key={a.n} scope="col">Année {a.n}</th>)}</tr></thead>
              <tbody>{([['Chiffre d’affaires facturé', (a) => euros(a.facture)], ['Ventes encaissées', (a) => euros(a.encaisse)], ['Équipe', (a) => euros(a.salaires)], ['Production', (a) => euros(a.production)], ['Autres dépenses', (a) => euros(a.autres)], ['Investissements', (a) => euros(a.investissements)], ['Financements confirmés', (a) => euros(a.financements)], ['Trésorerie en fin d’année', (a) => euros(a.tresorerie)], ['Seuil de rentabilité simplifié', (a) => (a.seuil === null ? 'Non calculable' : euros(a.seuil))]] as [string, (a: Resultat['annees'][number]) => string][]).map(([n, f]) => <tr key={n}><th scope="row">{n}</th>{sans.annees.map((a) => <td key={a.n}>{f(a)}</td>)}</tr>)}</tbody></table>}
          </div>
          {sans.creances > 0 && <p className="ate-note">{euros(sans.creances)} de ventes facturées ne sont pas encore payées à la fin de la période.</p>}
        </Bloc>
      </>}
      <Bloc titre="Comment c’est calculé" repli="Les formules, et ce que la simulation ne compte pas.">
        <ul className="ate-liste"><li>Trésorerie de fin de mois = trésorerie de début + argent reçu − argent payé.</li><li>Besoin de financement = le point le plus bas sous zéro, plus votre réserve.</li><li>Seuil de rentabilité = coûts fixes de l’année ÷ marge sur chaque euro vendu. Il demande le coût de production de chaque revenu.</li></ul>
        <Avis>{LIMITES_MODELE} Faites relire vos chiffres par un expert-comptable.</Avis>
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 10. Et si… ?                                                         */
/* ================================================================== */

const COULEURS_SC = [TEINTES[1], TEINTES[2], TEINTES[3], TEINTES[4], '#17130c'];
const dmois = (v: number) => (v === 0 ? 'Aucun changement' : `${pluriel(Math.abs(v), 'mois', 'mois')} plus ${v > 0 ? 'tard' : 'tôt'}`);
const dpct = (v: number) => (v === 100 ? 'Comme la référence' : `${pourcent(v)} de la référence`);

export function EtSi() {
  const { p, maj, retirer } = useAtelier();
  const [id, setId] = useState(p.scenarios[0]?.id ?? '');
  const [vus, setVus] = useState<string[]>(p.scenarios.slice(0, 2).map((s) => s.id));
  const [inclure, setInclure] = useState(true);
  const s = p.scenarios.find((x) => x.id === id) ?? p.scenarios[0];
  const calculs = useMemo(() => {
    const e = entreeDe(p);
    const mode = inclure ? 'tous' : 'confirmes';
    return { ref: simuler(e, mode), sc: new Map(p.scenarios.map((x) => [x.id, simuler(appliquer(e, x.leviers), mode)])) };
  }, [p, inclure]);
  const retard = useMemo(() => (s ? planAvecRetard(p, s.leviers.dureeDeveloppement) : null), [p, s]);
  if (!calculs.ref.mois.some((m) => m.encaissements || m.decaissements)) return <Vide vers={['finances', 'Remplir mes chiffres']}>Remplissez d’abord vos dépenses et votre argent disponible : les scénarios partent de ces chiffres.</Vide>;
  const L = (patch: Partial<Leviers>) => maj((d) => { Object.assign(d.scenarios.find((x) => x.id === s!.id)!.leviers, patch); });
  const rs = s && calculs.sc.get(s.id)!;
  const affiches = p.scenarios.filter((x) => vus.includes(x.id) || x.id === s?.id);
  const d = (r: Resultat) => (r.rupture === null ? 'Aucune' : moisLong(dateDuMois(p.finance.debut, r.rupture)));
  const ca = (r: Resultat) => r.annees.reduce((x, a) => x + a.facture, 0);
  const prevus = p.equipe.filter((m) => m.statut === 'prevu');
  return (
    <>
      <Bloc titre="Vos scénarios" intro="Chaque scénario est indépendant. Si vous changez la référence, ils suivent.">
        <ul className="ate-scenarios">
          <li className="est-ref"><b>Scénario de référence</b><span>Vos données, sans changement</span></li>
          {p.scenarios.map((x) => (
            <li key={x.id} className={x.id === s?.id ? 'est-choisi' : ''}>
              <button type="button" aria-pressed={x.id === s?.id} onClick={() => setId(x.id)}>{x.nom || 'Sans nom'}</button>
              <Case l="Sur le graphique" v={vus.includes(x.id) || x.id === s?.id} ch={(v) => setVus(v ? [...vus, x.id] : vus.filter((y) => y !== x.id))} />
            </li>
          ))}
        </ul>
        <button type="button" className="ate-ajout" disabled={p.scenarios.length >= 5} onClick={() => { const n = nouvelId('sc'); maj((q) => { q.scenarios.push({ id: n, nom: `Mon scénario ${q.scenarios.length - 1}`, leviers: { ...LEVIERS_NEUTRES, recrutements: {} } }); }); setId(n); }}>+ Créer un scénario</button>
      </Bloc>
      <Bloc titre="Trésorerie, scénario par scénario">
        <Case l="Compter aussi les financements demandés ou envisagés" v={inclure} ch={setInclure} />
        <Courbes titre="Trésorerie" dates={calculs.ref.mois.map((m) => m.date)} series={[{ nom: 'Référence', valeurs: calculs.ref.mois.map((m) => m.tresorerie), couleur: TEINTES[0], tirets: '', epaisseur: 3 },
          ...affiches.map((x) => { const k = p.scenarios.indexOf(x) % 5; return { nom: x.nom || 'Sans nom', valeurs: calculs.sc.get(x.id)!.mois.map((m) => m.tresorerie), couleur: COULEURS_SC[k], tirets: TIRETS[(k % 4) + 1] }; })]} />
        <div className="ate-defile"><table className="ate-table ate-table--nb">
          <thead><tr><th scope="col">Scénario</th><th scope="col">Point le plus bas</th><th scope="col">Écart</th><th scope="col">Rupture</th><th scope="col">Besoin</th><th scope="col">Ventes sur 3 ans</th><th scope="col">Fin de période</th></tr></thead>
          <tbody>{[{ id: '', nom: 'Référence', r: calculs.ref }, ...p.scenarios.map((x) => ({ id: x.id, nom: x.nom, r: calculs.sc.get(x.id)! }))].map((x) => (
            <tr key={x.id}><th scope="row">{x.nom || 'Sans nom'}</th><td>{euros(x.r.minimum)}</td><td>{x.id ? `${x.r.minimum > calculs.ref.minimum ? '+' : ''}${euros(x.r.minimum - calculs.ref.minimum)}` : ''}</td><td>{d(x.r)}</td><td>{euros(x.r.besoin)}</td><td>{euros(ca(x.r))}</td><td>{euros(x.r.mois[35].tresorerie)}</td></tr>
          ))}</tbody></table></div>
      </Bloc>
      {s && rs && <Bloc titre={`Et si… ? Régler « ${s.nom || 'Sans nom'} »`}>
        <Texte l="Nom du scénario" v={s.nom} ch={(nom) => maj((q) => { q.scenarios.find((x) => x.id === s.id)!.nom = nom; })} max={60} />
        <div className="ate-leviers">
          <Curseur l="Lancement commercial" v={s.leviers.decalageLancement} ch={(v) => L({ decalageLancement: v })} min={-6} max={18} dit={dmois} />
          <Curseur l="Durée du développement" v={s.leviers.dureeDeveloppement} ch={(v) => L({ dureeDeveloppement: v })} min={-6} max={18} dit={(v) => (v === 0 ? 'Aucun changement' : `${pluriel(Math.abs(v), 'mois', 'mois')} de ${v > 0 ? 'plus' : 'moins'}`)} />
          <Curseur l="Tous les recrutements" v={s.leviers.decalageRecrutements} ch={(v) => L({ decalageRecrutements: v })} min={-6} max={18} dit={dmois} />
          {prevus.map((m) => <Curseur key={m.id} l={`Recrutement : ${m.role || m.nom || 'poste'}`} v={s.leviers.recrutements[m.id] ?? 0} ch={(v) => L({ recrutements: { ...s.leviers.recrutements, [m.id]: v } })} min={-6} max={18} dit={dmois} />)}
          <Curseur l="Nombre de clients et de ventes" v={s.leviers.clientsPct} ch={(v) => L({ clientsPct: v })} min={0} max={300} pas={5} dit={dpct} />
          <Curseur l="Prix" v={s.leviers.prixPct} ch={(v) => L({ prixPct: v })} min={10} max={300} pas={5} dit={dpct} />
          <Curseur l="Coût de production" v={s.leviers.coutProductionPct} ch={(v) => L({ coutProductionPct: v })} min={10} max={300} pas={5} dit={dpct} />
          <Curseur l="Dépenses, hors équipe" v={s.leviers.depensesPct} ch={(v) => L({ depensesPct: v })} min={10} max={300} pas={5} dit={dpct} />
          <Curseur l="Montant des financements" v={s.leviers.financementPct} ch={(v) => L({ financementPct: v })} min={0} max={200} pas={5} dit={dpct} />
          <Curseur l="Date des financements" v={s.leviers.decalageFinancements} ch={(v) => L({ decalageFinancements: v })} min={-6} max={18} dit={dmois} />
          <Curseur l="Délai de paiement des clients" v={s.leviers.delaiClients} ch={(v) => L({ delaiClients: v })} min={-3} max={6} dit={(v) => (v === 0 ? 'Aucun changement' : `${pluriel(Math.abs(v), 'mois', 'mois')} de ${v > 0 ? 'plus' : 'moins'}`)} />
        </div>
        <div className="ate-ecarts" aria-live="polite">
          <p><b>Ce que ce scénario change :</b> {changements(s.leviers, p).join(', ') || 'rien pour l’instant'}.</p>
          <p><b>Effet :</b> point le plus bas à {euros(rs.minimum)} au lieu de {euros(calculs.ref.minimum)} ; rupture : {d(rs).toLowerCase()}, contre {d(calculs.ref).toLowerCase()} dans la référence.</p>
          {retard && retard.decales.length > 0 && <><p><b>Dans le planning,</b> un développement plus long décalerait :</p><ul>{retard.decales.map((x) => <li key={x.titre}>{x.jalon ? 'Jalon : ' : ''}{x.titre}, {pluriel(Math.abs(x.jours), 'jour')} plus {x.jours > 0 ? 'tard' : 'tôt'}</li>)}</ul></>}
          {s.leviers.dureeDeveloppement !== 0 && retard?.decales.length === 0 && <p className="ate-note">Aucune tâche « Technologie » en cours dans votre planning : aucun jalon n’est décalé.</p>}
        </div>
        <div className="ate-boutons">
          <button type="button" className="ate-btn" onClick={() => L({ ...LEVIERS_NEUTRES, recrutements: {} })}>Remettre à zéro</button>
          <button type="button" className="ate-btn" onClick={() => { const e = appliquer(entreeDe(p), s.leviers); telecharger(`${nomFichier(`${p.nom} ${s.nom}`)}.csv`, '\ufeff' + versCsv(simuler(e), simuler(e, 'tous'), s.nom), 'text/csv;charset=utf-8'); }}>Télécharger en CSV</button>
          <button type="button" className="ate-suppr" onClick={() => retirer(`« ${s.nom} » supprimé.`, (q) => { q.scenarios = q.scenarios.filter((x) => x.id !== s.id); })}>Supprimer ce scénario</button>
        </div>
      </Bloc>}
    </>
  );
}

/* ================================================================== */
/* 11. Financements du site                                             */
/* ================================================================== */

const TYPE_DE: Record<string, Projet['finance']['financements'][number]['type']> = { subvention: 'subvention', bourse: 'subvention', pret: 'pret', 'avance-recuperable': 'pret', equity: 'capital', 'quasi-fonds-propres': 'capital' };

function FicheAide({ d, raisons }: { d: DispositifCourt; raisons: string[] }) {
  const { p, maj, garder, dire } = useAtelier();
  const deja = p.finance.financements.find((f) => f.dispositif === d.id);
  const [montant, setMontant] = useState<number | null>(null);
  const [mois, setMois] = useState(6);
  const [ouvert, setOuvert] = useState(false);
  const statut = statutEnClair(d.statuable, new Date());
  return (
    <li className="ate-aide">
      <p className="ate-sur">{d.type} · {d.niveau}{d.region ? ` · ${d.region}` : ''}</p>
      <h4>{d.nom}</h4>
      <p>{d.resume}</p>
      <dl><div><dt>Organisme</dt><dd>{d.operateur || 'Voir la fiche'}</dd></div><div><dt>Montant</dt><dd>{d.montant ? majuscule(d.montant) : 'Voir la page officielle'}</dd></div>{statut && <div><dt>Dates</dt><dd>{majuscule(statut.texte)}</dd></div>}{d.relu && <div><dt>Fiche relue le</dt><dd>{dateCourte(d.relu)}</dd></div>}</dl>
      <p className="ate-note">{raisons.length ? `Potentiellement pertinent : la fiche cite ${raisons.join(', ')}. ` : ''}À confirmer avec l’organisme.</p>
      <div className="ate-boutons">
        <Lien url={d.page}>Lire la fiche</Lien>{d.officiel && <Lien url={d.officiel}>Page officielle</Lien>}
        <button type="button" className="ate-lien" onClick={() => garder({ titre: d.nom, url: d.page, type: 'financement' })}>Garder</button>
        {deja ? <span className="ate-fait">Dans votre simulation ({STATUTS_FINANCEMENT[deja.statut].toLowerCase()})</span> : <button type="button" className="ate-btn" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>Ajouter à ma simulation</button>}
      </div>
      {ouvert && !deja && <div className="ate-aide-ajout">
        <Grille><Nombre l="Montant que vous supposez" unite="€" v={montant} ch={setMontant} aide={d.montant ? `Fiche : ${d.montant}.` : undefined} /><Mois l="Mois supposé du versement" v={mois} ch={setMois} /></Grille>
        {montant !== null && d.max !== null && montant > d.max && <Avis ton="attention">C’est plus que le maximum indiqué dans la fiche ({euros(d.max)}).</Avis>}
        <button type="button" className="ate-btn ate-btn--fort" disabled={montant === null} onClick={() => { maj((q) => { q.finance.financements.push({ ...neuf.financement(), libelle: d.nom, type: TYPE_DE[d.categorie] ?? 'autre', montant, mois, statut: 'envisage', dispositif: d.id }); }); dire('Ajouté comme financement envisagé, non confirmé.'); }}>Ajouter, comme non confirmé</button>
      </div>}
    </li>
  );
}

export function Aides() {
  const { p, maj, donnees, erreurDonnees, aller, garder } = useAtelier();
  const { sans, avec } = useSimulation(p);
  const [cherche, setCherche] = useState('');
  const [tous, setTous] = useState(false);
  const [n, setN] = useState(8);
  const liste = useMemo(() => {
    const q = cherche.trim().toLowerCase();
    return (donnees?.dispositifs ?? []).map((d) => ({ d, ...correspond(d, p) }))
      .filter((x) => (tous || x.retenu) && (!q || `${x.d.nom} ${x.d.resume} ${x.d.operateur}`.toLowerCase().includes(q)))
      .sort((a, b) => b.raisons.length - a.raisons.length || a.d.nom.localeCompare(b.d.nom, 'fr'));
  }, [donnees, p, cherche, tous]);
  const acteurs = useMemo(() => (donnees ? structuresPour(donnees, p) : []), [donnees, p]);
  const nc = p.finance.financements.filter((f) => f.statut !== 'confirme');
  const manque = [!p.resultat.stade && 'votre stade', !p.domaine && 'votre domaine', !p.region && 'votre région', !p.porteur && !horsRecherche(p) && 'votre situation'].filter(Boolean).join(', ');
  if (erreurDonnees) return <Avis ton="attention">Les fiches de financement n’ont pas pu être chargées. Vérifiez votre connexion, puis rechargez la page. Votre projet est intact.</Avis>;
  if (!donnees) return <Vide>Chargement des fiches…</Vide>;
  return (
    <>
      {nc.length > 0 && <Bloc titre="Avec ou sans ces financements">
        <ul className="ate-chiffres"><li><b>{euros(sans.minimum)}</b><span>trésorerie la plus basse, sans {nc.length > 1 ? `les ${nc.length} financements non confirmés` : 'le financement non confirmé'}</span></li><li><b>{euros(avec.minimum)}</b><span>trésorerie la plus basse, avec {nc.length > 1 ? 'eux' : 'lui'}</span></li></ul>
        <GrapheTresorerie sans={sans} avec={avec} />
      </Bloc>}
      <Bloc titre="Financements potentiellement pertinents" intro="Le tri compare votre domaine, votre stade, votre région et votre situation à ce que dit chaque fiche. Il ne vérifie pas toutes les conditions.">
        {horsRecherche(p) && <Reponses l="Développez-vous une technologie nouvelle ?" aide="Un procédé ou un calcul que personne ne propose encore. Si oui, les aides à la recherche et développement s’ajoutent à la liste." v={p.rd} ch={(rd) => maj((d) => { d.rd = rd; })} options={ON.slice(0, 2)} />}
        {manque && <Avis>Pour un tri plus juste, renseignez {manque}. <button type="button" className="ate-lien" onClick={() => aller('science')}>Compléter</button></Avis>}
        <Grille><Texte l="Chercher un mot" v={cherche} ch={(v) => { setCherche(v); setN(8); }} /><Case l="Montrer aussi les financements hors de vos critères" v={tous} ch={setTous} /></Grille>
        <p aria-live="polite"><b>{pluriel(liste.length, 'financement')}</b></p>
        {!liste.length && <Vide>Aucune fiche ne correspond. Retirez un mot, ou montrez aussi celles hors de vos critères.</Vide>}
        <ul className="ate-aides">{liste.slice(0, n).map((x) => <FicheAide key={x.d.id} d={x.d} raisons={x.raisons} />)}</ul>
        {liste.length > n && <button type="button" className="ate-btn" onClick={() => setN(n + 12)}>En voir plus</button>}
      </Bloc>
      <Bloc titre={p.region ? `Qui peut vous aider en ${p.region}` : 'Qui peut vous aider dans votre région'}>
        {!p.region ? <Vide vers={['science', 'Choisir ma région']}>Indiquez votre région dans la description de votre projet.</Vide> : !acteurs.length ? <Vide>Aucune structure recensée dans cette région.</Vide> : (
          <ul className="ate-acteurs">{acteurs.map((a) => <li key={a.id}><Lien url={a.page}>{a.nom}</Lien><span>{a.type}{a.ville ? `, ${a.ville}` : ''}</span><button type="button" className="ate-lien" onClick={() => garder({ titre: a.nom, url: a.page, type: 'acteur' })}>Garder</button></li>)}</ul>
        )}
      </Bloc>
    </>
  );
}
