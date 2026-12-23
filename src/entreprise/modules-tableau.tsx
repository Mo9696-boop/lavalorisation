/**
 * Le tableau de bord : tout le projet sur un écran. Un seul grand chiffre (la
 * date jusqu'à laquelle l'argent suffit), puis indicateurs, histogrammes,
 * profil, risques, frise, actions, pistes et ressources. Chaque panneau ouvre
 * l'écran où ses données se modifient.
 */
import { useMemo, useState, type ReactNode } from 'react';
import { LEVIERS_NEUTRES, neuf, type ModeleRevenu, type Nb } from './modele.ts';
import { appliquer, dateDuMois, entreeDe, simuler, type Inclure } from './finance.ts';
import { planifier } from './calendrier.ts';
import { aDesChiffres, etapesCascade, indicateurs, profil, type Dimension } from './analyse.ts';
import { pistes, FAMILLES } from './pistes.ts';
import { correspond } from './donnees.ts';
import { etatDe, bornes, statutEnClair } from '../lib/echeances.ts';
import { DOMAINES, MODELES_REVENU, STADES_PROJET, type CleModule } from './reference.ts';
import { REGIONS } from '../lib/trouver.ts';
import { Choix, Grille, Lien, Mois, Nombre, Texte, useAtelier } from './champs.tsx';
import { Barres, Colonnes, Courbes, TEINTES, TIRETS } from './graphes.tsx';
import { Cascade, Frise, MatriceRisques, Radar, Tuile } from './graphes-pilotage.tsx';
import { Chemin } from './schemas.tsx';
import { Actions } from './modules-projet.tsx';
import { nomsCouts } from './documents.ts';
import { A_RENSEIGNER, euroCourt, euros, moisCourt, moisLong, pluriel } from './format.ts';

function Panneau({ titre, module, lien, children, l = 12, classe = '' }: { titre: string; module?: CleModule; lien?: string; children: ReactNode; l?: 4 | 5 | 6 | 7 | 8 | 12; classe?: string }) {
  const { aller } = useAtelier();
  return (
    <section className={`pil-pan pil-${l} ${classe}`}>
      <header><h3>{titre}</h3>{module && <button type="button" className="ate-lien" onClick={() => aller(module)}>{lien ?? 'Ouvrir'}</button>}</header>
      {children}
    </section>
  );
}
function Creux({ children, module, bouton }: { children: ReactNode; module: CleModule; bouton: string }) {
  const { aller } = useAtelier();
  return <div className="pil-creux"><p>{children}</p><button type="button" className="ate-btn" onClick={() => aller(module)}>{bouton}</button></div>;
}

/* ------------------------------------------------------------------ */

/** Huit réponses suffisent pour une première simulation. Elles deviennent de vraies données du projet. */
function Demarrage() {
  const { p, maj, dire } = useAtelier();
  const [x, setX] = useState<{ nom: string; domaine: string; region: string; caisse: Nb; equipe: Nb; frais: Nb; modele: ModeleRevenu; prix: Nb; volume: Nb; plus: Nb; debut: number }>(
    { nom: p.nom, domaine: p.domaine, region: p.region, caisse: null, equipe: null, frais: null, modele: 'abonnement', prix: null, volume: null, plus: null, debut: 9 });
  const S = (y: Partial<typeof x>) => setX({ ...x, ...y });
  const m = MODELES_REVENU[x.modele];
  const pret = x.caisse !== null && (x.equipe !== null || x.frais !== null);
  const construire = () => {
    maj((d) => {
      if (x.nom.trim()) d.nom = x.nom.trim();
      if (x.domaine) d.domaine = x.domaine;
      if (x.region) d.region = x.region;
      d.finance.tresorerieInitiale = x.caisse;
      if (x.equipe) d.equipe.push({ ...neuf.membre(), role: 'Équipe de départ', statut: 'present', cout: x.equipe });
      if (x.frais) d.finance.depenses.push({ ...neuf.depense(), libelle: 'Autres dépenses (total de départ)', categorie: 'autre', montant: x.frais });
      if (x.prix && x.volume !== null) d.finance.revenus.push({ ...neuf.revenu(), libelle: 'Première offre', modele: x.modele, prix: x.prix, volume: x.volume, evolution: 'unites', croissance: x.plus ?? 0, debut: x.debut });
    });
    dire('Tableau de bord construit. Vous pouvez tout préciser ensuite.');
  };
  return (
    <section className="pil-pan pil-12 pil-depart">
      <header><h3>Votre tableau de bord en deux minutes</h3></header>
      <p className="ate-intro">Répondez à ce que vous savez, même à peu près. Les graphiques se dessinent aussitôt, et vous préciserez chaque chiffre plus tard. Vos réponses restent sur votre appareil : nous ne les recevons pas.</p>
      <Grille>
        <Texte l="Nom du projet" v={x.nom} ch={(nom) => S({ nom })} max={120} />
        <Choix l="Domaine" v={x.domaine} ch={(domaine) => S({ domaine })} options={DOMAINES} vide="Choisir" />
        <Choix l="Région" v={x.region} ch={(region) => S({ region })} options={[...REGIONS]} vide="Choisir" />
        <Nombre l="Argent disponible aujourd’hui" unite="€" v={x.caisse} ch={(caisse) => S({ caisse })} />
        <Nombre l="Salaires par mois, cotisations comprises" unite="€" v={x.equipe} ch={(equipe) => S({ equipe })} aide="0 si personne n’est payé au départ." />
        <Nombre l="Autres dépenses par mois" unite="€" v={x.frais} ch={(frais) => S({ frais })} />
        <Choix l="Façon de vendre" v={x.modele} ch={(modele) => S({ modele })} options={Object.fromEntries(Object.entries(MODELES_REVENU).filter(([k]) => k !== 'redevance' && k !== 'hybride').map(([k, y]) => [k, y.nom]))} />
        <Nombre l={m.prix} unite="€" v={x.prix} ch={(prix) => S({ prix })} />
        <Nombre l={m.volume} v={x.volume} ch={(volume) => S({ volume })} />
        <Nombre l="De plus chaque mois" v={x.plus} ch={(plus) => S({ plus })} aide={`En ${m.unite}. Laissez vide si les ventes restent stables.`} />
        <Mois l="Première vente" v={x.debut} ch={(debut) => S({ debut })} />
      </Grille>
      <div className="ate-boutons"><button type="button" className="ate-btn ate-btn--fort" disabled={!pret} onClick={construire}>Construire mon tableau de bord</button>{!pret && <span className="ate-note">Il faut au moins l’argent disponible et une dépense.</span>}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Profil({ dims }: { dims: Dimension[] }) {
  const { aller } = useAtelier();
  const manquants = dims.flatMap((d) => d.points.filter((x) => !x.fait).map((x) => ({ ...x, dim: d.nom, pct: d.pct }))).sort((a, b) => a.pct - b.pct).filter((x, i, l) => l.findIndex((y) => y.dim === x.dim) === i).slice(0, 4);
  return (
    <div className="pil-profil">
      <Radar dims={dims} largeur={340} />
      <div>
        <ul className="pil-dims">{dims.map((d) => <li key={d.nom}><button type="button" onClick={() => aller(d.module)}><span>{d.nom}</span><i><i style={{ width: `${d.pct}%` }} /></i><b>{d.points.filter((x) => x.fait).length} sur {d.points.length}</b></button></li>)}</ul>
        {manquants.length > 0 && <><p className="pil-sous">Pour avancer</p><ul className="pil-liens">{manquants.map((x) => <li key={x.nom}><button type="button" className="ate-lien" onClick={() => aller(x.module)}>{x.nom}</button></li>)}</ul></>}
        <p className="ate-note">Points renseignés dans le dossier, sur cinq par sujet. Ce n’est ni une note, ni une chance de réussite.</p>
      </div>
    </div>
  );
}

function Appels() {
  const { p, donnees, erreurDonnees, aller } = useAtelier();
  const liste = useMemo(() => {
    const auj = new Date();
    return (donnees?.dispositifs ?? []).map((d) => ({ d, c: correspond(d, p), e: etatDe(d.statuable, auj), s: statutEnClair(d.statuable, auj) }))
      .filter((x) => x.c.retenu && x.e.etat !== 'clos')
      .sort((a, b) => b.c.raisons.length - a.c.raisons.length || Number(!a.e.cle) - Number(!b.e.cle) || (a.e.cle && b.e.cle ? +bornes(a.e.cle)[1] - +bornes(b.e.cle)[1] : 0) || a.d.nom.localeCompare(b.d.nom, 'fr'));
  }, [donnees, p]);
  if (!p.resultat.stade && !p.region && !p.domaine) return <Creux module="science" bouton="Décrire mon projet">Indiquez votre stade, votre domaine et votre région pour voir les aides qui correspondent.</Creux>;
  if (erreurDonnees) return <p className="ate-note">Les fiches n’ont pas pu être chargées. Rechargez la page.</p>;
  if (!donnees) return <p className="ate-note">Chargement des fiches…</p>;
  return (
    <>
      <p className="pil-gros"><b>{liste.length}</b> {liste.length > 1 ? 'aides ouvertes ou annoncées correspondent' : 'aide ouverte ou annoncée correspond'} à vos critères</p>
      <ul className="pil-lignes">{liste.slice(0, 4).map((x) => <li key={x.d.id}><Lien url={x.d.page}>{x.d.nom}</Lien><span>{x.s?.texte ?? 'Ouvert, sans date limite publiée'}</span></li>)}</ul>
      <button type="button" className="ate-lien" onClick={() => aller('aides')}>Voir toutes les aides</button>
    </>
  );
}

function Structures() {
  const { p, donnees, aller } = useAtelier();
  if (!p.region) return <Creux module="science" bouton="Choisir ma région">Indiquez votre région pour voir qui peut vous accompagner près de chez vous.</Creux>;
  const l = (donnees?.acteurs ?? []).filter((a) => a.region === p.region);
  const rang = ['SATT', 'Pôle universitaire d’innovation', 'Incubateur de la recherche publique', 'Pôle de compétitivité'];
  const tri = rang.flatMap((t) => l.filter((a) => a.type === t).slice(0, 1)).concat(l).filter((a, i, x) => x.findIndex((b) => b.id === a.id) === i).slice(0, 4);
  return (
    <>
      <p className="pil-gros"><b>{l.length}</b> {l.length > 1 ? 'structures recensées' : 'structure recensée'} dans votre région, {p.region}</p>
      <ul className="pil-lignes">{tri.map((a) => <li key={a.id}><Lien url={a.page}>{a.nom}</Lien><span>{a.type}</span></li>)}</ul>
      <button type="button" className="ate-lien" onClick={() => aller('bibliotheque')}>Ouvrir la bibliothèque</button>
    </>
  );
}

/* ------------------------------------------------------------------ */

export function Tableau() {
  const { p, aller, donnees } = useAtelier();
  const [sc, setSc] = useState('');
  const [inclure, setInclure] = useState<Inclure>('confirmes');
  const { r, ref } = useMemo(() => {
    const e = entreeDe(p);
    const s = p.scenarios.find((x) => x.id === sc);
    return { r: simuler(appliquer(e, s?.leviers ?? LEVIERS_NEUTRES), inclure), ref: simuler(e, inclure) };
  }, [p, sc, inclure]);
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  const dims = useMemo(() => profil(p), [p]);
  const idees = useMemo(() => pistes(p, donnees?.acteurs ?? []).filter((x) => !p.suggestionsIgnorees.includes(`piste:${x.id}`)), [p, donnees]);
  const chiffre = aDesChiffres(p, r);
  const k = indicateurs(r);
  const mois = (m: number) => moisLong(dateDuMois(p.finance.debut, m));
  const T = Array.from({ length: 12 }, (_, i) => r.mois.slice(i * 3, i * 3 + 3));
  const par = (f: (m: (typeof r.mois)[number]) => number) => T.map((l) => l.reduce((s, m) => s + f(m), 0));
  const scenario = p.scenarios.find((x) => x.id === sc);
  const ouverts = [...p.risques].filter((x) => x.statut === 'ouvert').sort((a, b) => b.probabilite * b.impact - a.probabilite * a.impact);
  const frise = p.taches.some((t) => t.type === 'jalon') || p.finance.financements.some((f) => f.montant) || p.equipe.some((m) => m.statut === 'prevu') || p.finance.revenus.length > 0;
  const uneRegle = [...new Map(idees.map((x) => [x.famille, x])).values()].slice(0, 4);
  return (
    <div className="pil">
      <ul className="pil-identite ate-cartes">
        {([['Stade', STADES_PROJET.find((s) => s.cle === p.resultat.stade)?.nom], ['Domaine', p.domaine], ['Région', p.region], ['Maturité', p.resultat.trl !== null ? `TRL ${p.resultat.trl} sur 9` : ''], ['Équipe', p.equipe.length ? pluriel(p.equipe.filter((m) => m.statut === 'present').length, 'personne') : ''], ['Terrain', p.entretiens.length ? pluriel(p.entretiens.length, 'entretien') : '']] as [string, string | undefined][]).map(([n, v], i) => (
          <li key={n}><button type="button" onClick={() => aller(i < 4 ? 'science' : i === 4 ? 'equipe' : 'clients')}><span>{n}</span><b className={v ? '' : 'sc-vide'}>{v || A_RENSEIGNER}</b></button></li>
        ))}
      </ul>
      {!chiffre ? <Demarrage /> : (
        <>
          <div className="pil-filtres pil-12">
            <Choix l="Scénario" v={sc} ch={setSc} vide="Vos données, sans changement" options={Object.fromEntries(p.scenarios.map((s) => [s.id, s.nom || 'Sans nom']))} />
            <div className="ate-onglets" role="group" aria-label="Financements comptés">{([['confirmes', 'Financements confirmés'], ['tous', 'Tous les financements']] as const).map(([c, n]) => <button key={c} type="button" aria-pressed={inclure === c} onClick={() => setInclure(c)}>{n}</button>)}</div>
            <button type="button" className="ate-btn" onClick={() => aller('studio')}>Présenter ce projet</button>
          </div>
          <section className="pil-pan pil-4 pil-hero" aria-live="polite">
            <p>{r.rupture === null ? 'Votre argent suffit pour' : 'Votre argent suffit jusqu’à'}</p>
            <b className="pil-heros">{r.rupture === null ? 'les 36 mois simulés' : r.rupture === 1 ? 'aujourd’hui' : mois(r.rupture - 1)}</b>
            <p>{r.rupture === null ? `Le point le plus bas est de ${euros(r.minimum)}, en ${mois(r.moisMinimum)}.` : `La trésorerie passe sous zéro en ${mois(r.rupture)}. Il manque jusqu’à ${euros(-r.minimum)}.`}</p>
            <button type="button" className="ate-btn" onClick={() => aller('analyses')}>{r.rupture === null ? 'Tester la solidité' : 'Voir comment tenir plus longtemps'}</button>
          </section>
          <Panneau titre="Trésorerie, mois par mois" module="finances" l={8}>
            <Courbes titre="Trésorerie" hauteur={250} dates={r.mois.map((m) => m.date)} series={[{ nom: scenario ? scenario.nom || 'Scénario' : inclure === 'tous' ? 'Tous les financements' : 'Financements confirmés', valeurs: r.mois.map((m) => m.tresorerie), couleur: TEINTES[0], tirets: '', epaisseur: 3 }, ...(scenario ? [{ nom: 'Vos données, sans changement', valeurs: ref.mois.map((m) => m.tresorerie), couleur: TEINTES[4], tirets: TIRETS[1], epaisseur: 2 }] : [])]} />
          </Panneau>
          <ul className="pil-tuiles pil-12">
            <Tuile nom="Besoin de financement" v={euroCourt(r.besoin)} dit={p.finance.reserve ? 'réserve comprise' : 'pour ne jamais passer sous zéro'} valeurs={r.mois.map((m) => m.tresorerie)} ouvrir={() => aller('finances')} />
            <Tuile nom="Consommation par mois" v={euroCourt(k.consommation)} dit="moyenne des six premiers mois, ventes déduites" valeurs={r.mois.map((m) => m.decaissements)} couleur={TEINTES[1]} ouvrir={() => aller('finances')} />
            <Tuile nom="Chiffre d’affaires" v={euroCourt(k.ca)} dit="facturé sur 36 mois" valeurs={par((m) => m.facture)} genre="barres" ouvrir={() => aller('modele')} />
            <Tuile nom="Équilibre mensuel" v={k.equilibre === null ? 'Pas sur 36 mois' : moisCourt(dateDuMois(p.finance.debut, k.equilibre))} dit="les ventes couvrent durablement les dépenses courantes" valeurs={r.mois.map((m) => m.fluxOperationnel)} ouvrir={() => aller('etsi')} />
            <Tuile nom="Coût de l’équipe" v={euroCourt(r.totalEquipe)} dit="sur 36 mois" valeurs={par((m) => m.salaires)} genre="barres" couleur={TEINTES[2]} ouvrir={() => aller('equipe')} />
          </ul>
          <Panneau titre="Ventes et dépenses" module="modele" lien="Modifier les ventes" l={7}>
            <Colonnes titre="Encaissé et payé" unite="en euros, par trimestre" noms={T.map((l) => moisCourt(l[0].date))} series={[{ nom: 'Ventes encaissées', valeurs: par((m) => m.encaisse), couleur: TEINTES[0] }, { nom: 'Dépenses payées', valeurs: par((m) => m.decaissements), couleur: TEINTES[1] }]} />
          </Panneau>
          <Panneau titre="Où part l’argent" module="finances" lien="Modifier les dépenses" l={5}>
            {nomsCouts(r).length ? <Barres titre="Dépenses" unite="en euros, sur 36 mois" lignes={nomsCouts(r).map((x) => ({ ...x, couleur: x.nom === 'Équipe' ? TEINTES[2] : TEINTES[1] }))} /> : <Creux module="finances" bouton="Ajouter une dépense">Aucune dépense n’est saisie.</Creux>}
          </Panneau>
          <Panneau titre="Le chemin de l’argent" module="finances" l={12}>
            <Cascade etapes={etapesCascade(r)} />
          </Panneau>
        </>
      )}
      <Panneau titre="Ce que votre dossier documente" l={chiffre ? 7 : 12}><Profil dims={dims} /></Panneau>
      <Panneau titre="Risques" module="risques" l={chiffre ? 5 : 6}>
        {p.risques.length ? <><MatriceRisques risques={p.risques} /><ol className="pil-risques">{ouverts.slice(0, 3).map((x) => <li key={x.id}><b>{p.risques.indexOf(x) + 1}</b>{x.titre || 'Sans titre'}</li>)}</ol></> : <Creux module="risques" bouton="Voir les risques repérés">L’outil lit vos réponses et vous propose de premiers risques à noter.</Creux>}
      </Panneau>
      <Panneau titre="Le calendrier du projet" module="route" l={chiffre ? 12 : 6}>
        {frise ? <Frise p={p} plan={plan} /> : <Creux module="route" bouton="Ouvrir la feuille de route">Ajoutez vos premiers jalons : ils apparaissent ici avec les arrivées, les financements et les ventes.</Creux>}
      </Panneau>
      <Panneau titre="Du laboratoire à l’entreprise"><Chemin p={p} aller={aller} /></Panneau>
      <Panneau titre="À faire ensuite" l={7} module="route" lien="Feuille de route"><Actions /></Panneau>
      <Panneau titre="Pistes à explorer" module="pistes" lien={idees.length > 1 ? `Voir les ${idees.length} pistes` : 'Ouvrir'} l={5}>
        {uneRegle.length ? <ul className="pil-pistes">{uneRegle.map((x) => <li key={x.id}><span>{FAMILLES[x.famille].nom}</span><button type="button" onClick={() => aller('pistes')}>{x.titre}</button></li>)}</ul> : <Creux module="science" bouton="Décrire mon résultat">Les pistes partent de votre résultat et de vos clients.</Creux>}
      </Panneau>
      <Panneau titre="Aides pour vous" l={6}><Appels /></Panneau>
      <Panneau titre="Structures près de vous" l={6}><Structures /></Panneau>
    </div>
  );
}
