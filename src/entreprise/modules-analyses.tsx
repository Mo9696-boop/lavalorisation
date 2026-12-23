/** Écrans « Analyses » (sensibilité, tirages, décisions, capital) et « Risques ». */
import { Profil } from './profil.tsx';
import { useDeferredValue, useMemo, useState } from 'react';
import { docVide, INCERTITUDE_DEPART, neuf, nouvelId, type CategorieTache, type Risque } from './modele.ts';
import { appliquer, simuler, verifierCapital, type Inclure } from './finance.ts';
import { acquisition, aDesChiffres, ameliorations, classes, combiner, grille, tableCapital, tirages, tornade, toursDe, unitaires, type Mesure } from './analyse.ts';
import { contexte, risques as risquesReperes } from './documents.ts';
import { CATEGORIES_TACHE } from './reference.ts';
import { Avis, Bloc, Case, Choix, Curseur, Fiches, Grille, Nombre, Texte, Vide, Zone, titreOu, useAtelier } from './champs.tsx';
import { CapitalTours, Chaleur, Eventail, Histogramme, MatriceRisques, niveauRisque, Tornade } from './graphes-pilotage.tsx';
import { ajouterTache, useSimulation } from './modules-projet.tsx';
import { euroCourt, euros, nombre, pluriel, pourcent } from './format.ts';

const MESURES: Record<Mesure, string> = { minimum: 'Trésorerie la plus basse', fin: 'Trésorerie à la fin des 36 mois' };

export function Analyses() {
  const { p, maj, dire, aller } = useAtelier();
  const { e, sans } = useSimulation(p);
  const [inclure, setInclure] = useState<Inclure>('confirmes');
  const [mesure, setMesure] = useState<Mesure>('minimum');
  const [pct, setPct] = useState(20);
  const [retard, setRetard] = useState(3);
  const [choisies, setChoisies] = useState<string[]>([]);
  const chiffre = aDesChiffres(p, sans);
  const inc = p.incertitude;
  /* 500 simulations de 36 mois : calculées après la frappe, pour garder les curseurs fluides. */
  const eT = useDeferredValue(e); const incT = useDeferredValue(inc);
  const t = useMemo(() => (chiffre ? tirages(eT, incT, 500) : null), [chiffre, eT, incT]);
  const to = useMemo(() => tornade(e, inclure, mesure, pct, retard), [e, inclure, mesure, pct, retard]);
  const ch = useMemo(() => grille(e, inclure, mesure), [e, inclure, mesure]);
  const am = useMemo(() => ameliorations(p, e, inclure), [p, e, inclure]);
  const base = useMemo(() => simuler(e, inclure), [e, inclure]);
  const prises = am.filter((x) => choisies.includes(x.id));
  const ensemble = useMemo(() => (prises.length ? simuler(appliquer(e, combiner(prises.map((x) => x.leviers))), inclure) : null), [e, inclure, prises.map((x) => x.id).join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const un = unitaires(p);
  const acq = acquisition(p, sans);
  const tours = toursDe(p);
  const etapes = tableCapital(p.equipe, tours);
  const capital = verifierCapital(p.equipe, p.capital.complet);
  if (!chiffre) return <Vide vers={['tableau', 'Répondre aux premières questions']}>Les analyses partent de votre simulation. Huit réponses suffisent pour la lancer.</Vide>;
  const I = (patch: Partial<typeof inc>) => maj((d) => { Object.assign(d.incertitude, patch); });
  const venteActive = p.finance.revenus.some((r) => r.volume);
  return (
    <>
      <div className="pil-filtres">
        <Choix l="Ce que l’on mesure" v={mesure} ch={setMesure} options={MESURES} />
        <div className="ate-onglets" role="group" aria-label="Financements comptés">{([['confirmes', 'Financements confirmés'], ['tous', 'Tous les financements']] as const).map(([c, n]) => <button key={c} type="button" aria-pressed={inclure === c} onClick={() => setInclure(c)}>{n}</button>)}</div>
      </div>

      <Bloc titre="Les décisions qui remontent votre trésorerie" intro="L’outil essaie chaque décision sur vos chiffres et garde celles qui aident. Cochez-en plusieurs pour voir leur effet ensemble.">
        {!am.length ? <Vide>Aucune de ces décisions ne change le point le plus bas de votre trésorerie. Ajoutez des dépenses, des ventes ou des recrutements prévus pour en comparer davantage.</Vide> : (
          <>
            <ul className="pil-decisions">{am.map((x) => (
              <li key={x.id} className={choisies.includes(x.id) ? 'est-prise' : ''}>
                <Case l={<><b>{x.titre}</b><small>{x.dit}</small></>} v={choisies.includes(x.id)} ch={(v) => setChoisies(v ? [...choisies, x.id] : choisies.filter((y) => y !== x.id))} />
                <i><i style={{ width: `${Math.max(2, (x.gain / am[0].gain) * 100)}%` }} /></i><b className="pil-gain">+{euroCourt(x.gain)}</b>
              </li>
            ))}</ul>
            {ensemble && (
              <div className="pil-bilan" aria-live="polite">
                <p>Ensemble, {prises.length > 1 ? `ces ${prises.length} décisions portent` : 'cette décision porte'} le point le plus bas de <b>{euros(base.minimum)}</b> à <b>{euros(ensemble.minimum)}</b>. {ensemble.rupture === null ? 'La trésorerie reste positive sur les 36 mois.' : 'La trésorerie passe encore sous zéro.'}</p>
                <button type="button" className="ate-btn ate-btn--fort" disabled={p.scenarios.length >= 5} onClick={() => { maj((d) => { d.scenarios.push({ id: nouvelId('sc'), nom: 'Mes décisions', leviers: combiner(prises.map((x) => x.leviers)) }); }); dire('Scénario « Mes décisions » créé.'); aller('etsi'); }}>En faire un scénario</button>
                {p.scenarios.length >= 5 && <span className="ate-note">Cinq scénarios au plus : supprimez-en un d’abord.</span>}
              </div>
            )}
          </>
        )}
      </Bloc>

      <Bloc titre="Les hypothèses qui pèsent le plus" intro="Chaque hypothèse bouge seule, les autres restent en place. Plus la barre est longue, plus il faut vérifier ce chiffre en premier.">
        <div className="ate-leviers"><Curseur l="Écart sur les montants" v={pct} ch={setPct} min={5} max={50} pas={5} dit={(v) => `± ${pourcent(v)}`} /><Curseur l="Écart sur les dates" v={retard} ch={setRetard} min={1} max={6} dit={(v) => `± ${pluriel(v, 'mois', 'mois')}`} /></div>
        {to.barreaux.length ? <Tornade titre={MESURES[mesure]} unite="en euros, quand une hypothèse change" base={to.base} barreaux={to.barreaux} /> : <Vide>Aucune hypothèse ne change ce résultat pour l’instant.</Vide>}
        {to.barreaux[0] && <p className="ate-intro">À vérifier d’abord : <b>{to.barreaux[0].nom.toLowerCase()}</b>. Un écart de ce type déplace le résultat de {euros(Math.abs(to.barreaux[0].haut - to.barreaux[0].bas))}.</p>}
      </Bloc>

      {t && <Bloc titre="Cinq cents simulations à la fois" intro="Personne ne connaît l’avenir. Indiquez de combien vos chiffres peuvent se tromper : l’outil tire 500 combinaisons dans ces plages et montre où tombe votre trésorerie.">
        <div className="ate-leviers">
          <Curseur l="Ventes" v={inc.ventes} ch={(ventes) => I({ ventes })} min={0} max={90} pas={5} dit={(v) => `± ${pourcent(v)}`} />
          <Curseur l="Prix" v={inc.prix} ch={(prix) => I({ prix })} min={0} max={60} pas={5} dit={(v) => `± ${pourcent(v)}`} />
          <Curseur l="Dépenses hors équipe" v={inc.depenses} ch={(depenses) => I({ depenses })} min={0} max={60} pas={5} dit={(v) => `± ${pourcent(v)}`} />
          <Curseur l="Retard possible du lancement" v={inc.retard} ch={(x) => I({ retard: x })} min={0} max={18} dit={(v) => (v ? `jusqu’à ${pluriel(v, 'mois', 'mois')}` : 'aucun')} />
          <Curseur l="Retard possible des financements" v={inc.retardFinancement} ch={(x) => I({ retardFinancement: x })} min={0} max={18} dit={(v) => (v ? `jusqu’à ${pluriel(v, 'mois', 'mois')}` : 'aucun')} />
          <Curseur l="Financements non confirmés obtenus" v={inc.obtention} ch={(obtention) => I({ obtention })} min={0} max={100} pas={10} dit={(v) => `${nombre(v / 10)} fois sur 10`} />
        </div>
        <p className="pil-gros" aria-live="polite"><b>{nombre(Math.round(t.sansRupture * t.n))} sur {t.n}</b> simulations ne passent jamais sous zéro</p>
        <div className="pil-deux">
          <Histogramme titre="Trésorerie la plus basse" unite="nombre de simulations par tranche" tranches={classes(t.minimums)} total={t.n} />
          <Eventail titre="La trésorerie dans le temps" dates={sans.mois.map((m) => m.date)} p10={t.p10} p50={t.p50} p90={t.p90} reference={sans.mois.map((m) => m.tresorerie)} />
        </div>
        <p className="ate-intro">Dans une simulation sur dix, il manque plus de {euros(Math.max(0, -t.bas.p10))} au pire moment. C’est un repère pour fixer votre réserve.</p>
        <Avis>Ce résultat dépend des plages que vous choisissez. Il ne mesure pas les chances de réussite de l’entreprise.</Avis>
        <button type="button" className="ate-lien" onClick={() => I({ ...INCERTITUDE_DEPART })}>Reprendre les plages de départ</button>
      </Bloc>}

      {venteActive && <Bloc titre="Prix et volume, croisés" intro="Chaque case donne la même mesure avec un autre prix et un autre volume de ventes. 100 % correspond à vos chiffres.">
        <Chaleur titre={MESURES[mesure]} unite="en euros" pas={ch.pas} lignes={ch.lignes} colonne="prix" ligne="ventes" />
      </Bloc>}

      {un.length > 0 && <Bloc titre="Ce que rapporte une vente" intro="La marge est ce qui reste d’une vente après son coût de production. C’est elle qui paie l’équipe et le reste.">
        <div className="ate-defile"><table className="ate-table ate-table--nb"><thead><tr><th scope="col">Offre</th><th scope="col">Prix</th><th scope="col">Coût de production</th><th scope="col">Marge</th><th scope="col">Part du prix</th></tr></thead>
          <tbody>{un.map((x) => <tr key={x.id}><th scope="row">{x.nom}<small className="pil-petit">{x.unite}</small></th><td>{euros(x.prix)}</td><td>{x.cout === null ? 'À renseigner' : euros(x.cout)}</td><td>{x.marge === null ? '–' : euros(x.marge)}</td><td>{x.taux === null ? '–' : pourcent(x.taux)}</td></tr>)}</tbody></table></div>
        {acq && <p className="ate-intro">Vos dépenses commerciales et de communication font {euros(acq.depenses)} pour {nombre(Math.round(acq.clients))} clients, soit <b>{euros(acq.cout)} par client gagné</b>{acq.retour !== null ? `. Un client met ${pluriel(Math.ceil(acq.retour), 'mois', 'mois')} à rembourser cette somme.` : '.'}</p>}
      </Bloc>}

      <Bloc titre="Le capital, tour après tour" intro="Simulez plusieurs levées de fonds et voyez ce qu’il reste à chacun. Les valeurs sont vos essais : elles se négocient avec les investisseurs.">
        {capital.etat === 'vide' ? <Vide vers={['equipe', 'Répartir le capital']}>Indiquez d’abord la part de chaque personne de l’équipe.</Vide> : (
          <>
            <Grille>
              <Nombre l="Premier tour : valeur avant l’investissement" unite="€" v={p.capital.valorisation} ch={(v) => maj((d) => { d.capital.valorisation = v; })} />
              <Nombre l="Premier tour : montant levé" unite="€" v={p.capital.investissement} ch={(v) => maj((d) => { d.capital.investissement = v; })} />
            </Grille>
            <Fiches items={p.capital.tours} cle={(d) => d.capital.tours} creer={() => ({ ...neuf.tour(), nom: `Tour ${p.capital.tours.length + 2}` })} nom="ce tour" ajout="Ajouter un tour" vide="Un seul tour pour l’instant."
              titre={(x) => titreOu(x.nom, 'Tour sans nom')} dit={(x) => `${euros(x.montant)} levés`}
              champs={(x, U) => <Grille><Texte l="Nom du tour" v={x.nom} ch={(nom) => U({ nom })} max={40} /><Nombre l="Valeur avant l’investissement" unite="€" v={x.valorisation} ch={(valorisation) => U({ valorisation })} /><Nombre l="Montant levé" unite="€" v={x.montant} ch={(montant) => U({ montant })} /><Nombre l="Part réservée aux futurs salariés" unite="%" max={50} v={x.pool} ch={(pool) => U({ pool })} aide="Prise sur les associés déjà présents." /></Grille>} />
            {etapes.length > 0 && <CapitalTours etapes={etapes} />}
            {etapes.length > 1 && <div className="ate-defile"><table className="ate-table ate-table--nb"><thead><tr><th scope="col">Associé</th>{etapes.map((x) => <th key={x.nom} scope="col">{x.nom}</th>)}</tr></thead>
              <tbody>{etapes[etapes.length - 1].parts.map((x) => <tr key={x.id}><th scope="row">{x.nom}</th>{etapes.map((y) => { const v = y.parts.find((z) => z.id === x.id); return <td key={y.nom}>{v ? pourcent(v.pct, 1) : '–'}</td>; })}</tr>)}</tbody></table></div>}
            <p className="ate-note">Part des investisseurs = montant levé ÷ (valeur avant + montant levé). Faites relire tout accord par un avocat.</p>
          </>
        )}
      </Bloc>
      <Bloc titre="Ce qui est déjà renseigné" repli="Un graphique par sujet : projet, clients, argent, équipe…"><Profil /></Bloc>
    </>
  );
}

/* ================================================================== */
/* Risques                                                              */
/* ================================================================== */

const DOMAINE_DE: Record<string, CategorieTache> = { Technologie: 'technologie', Marché: 'marche', 'Propriété intellectuelle': 'pi', Finances: 'financement', Équipe: 'equipe', Calendrier: 'autre', Réglementation: 'creation' };

export function Risques() {
  const { p, maj, dire } = useAtelier();
  const reperes = useMemo(() => risquesReperes(contexte(p, docVide())), [p]);
  const neufs = reperes.filter((r) => !p.risques.some((x) => x.titre === r[1].slice(0, 300)));
  const ajouter = (l: string[][]) => maj((d) => { for (const [sujet, titre, reponse] of l) d.risques.push({ ...neuf.risque(), titre: titre.slice(0, 300), domaine: DOMAINE_DE[sujet] ?? 'autre', reponse }); });
  const compte = (n: string) => p.risques.filter((r) => r.statut === 'ouvert' && niveauRisque(r) === n).length;
  return (
    <>
      {neufs.length > 0 && (
        <Bloc titre="Repérés dans vos réponses" intro="Ces risques viennent de ce que vous avez écrit. Ajoutez ceux qui comptent, puis notez-les." action={neufs.length > 1 ? <button type="button" className="ate-btn" onClick={() => { ajouter(neufs); dire(`${pluriel(neufs.length, 'risque ajouté', 'risques ajoutés')}.`); }}>Tout ajouter</button> : undefined}>
          <ul className="pil-reperes">{neufs.map((r) => <li key={r[1]}><div><span className="ate-sur">{r[0]}</span><b>{r[1]}</b><p>{r[2]}</p></div><button type="button" className="ate-btn" onClick={() => ajouter([r])}>Ajouter</button></li>)}</ul>
        </Bloc>
      )}
      <Bloc titre="La matrice" intro="Plus un risque est en haut à droite, plus il faut une réponse vite. Un rond vide est un risque déjà traité.">
        {!p.risques.length ? <Vide>Ajoutez un risque : il se place ici selon sa probabilité et son impact.</Vide> : (
          <div className="pil-matrice-zone">
            <MatriceRisques risques={p.risques} largeur={420} />
            <div>
              <ul className="ate-chiffres"><li><b>{compte('Fort')}</b><span>{compte('Fort') > 1 ? 'forts' : 'fort'}</span></li><li><b>{compte('Moyen')}</b><span>{compte('Moyen') > 1 ? 'moyens' : 'moyen'}</span></li><li><b>{compte('Faible')}</b><span>{compte('Faible') > 1 ? 'faibles' : 'faible'}</span></li></ul>
              <ol className="pil-risques">{p.risques.map((r, i) => <li key={r.id} className={r.statut === 'traite' ? 'est-traite' : ''}><b>{i + 1}</b><span>{r.titre || 'Sans titre'}<small>{r.statut === 'traite' ? 'Traité' : niveauRisque(r)}{r.responsable ? `, suivi par ${r.responsable}` : ''}</small></span></li>)}</ol>
              <p className="ate-note">Niveau = probabilité × impact. Fort à partir de 15, moyen à partir de 8.</p>
            </div>
          </div>
        )}
      </Bloc>
      <Bloc titre="Le registre">
        <Fiches<Risque> items={p.risques} cle={(d) => d.risques} creer={neuf.risque} nom="ce risque" ajout="Ajouter un risque" vide="Aucun risque noté."
          titre={(r) => titreOu(r.titre, 'Risque sans titre')} dit={(r) => `${CATEGORIES_TACHE[r.domaine]}, ${r.statut === 'traite' ? 'traité' : niveauRisque(r).toLowerCase()}`}
          champs={(r, U) => (
            <>
              <Texte l="Ce qui peut arriver" v={r.titre} ch={(titre) => U({ titre })} />
              <div className="ate-leviers">
                <Curseur l="Probabilité" v={r.probabilite} ch={(probabilite) => U({ probabilite })} min={1} max={5} dit={(v) => `${v} sur 5, ${['très peu probable', 'peu probable', 'possible', 'probable', 'presque certain'][v - 1]}`} />
                <Curseur l="Impact" v={r.impact} ch={(impact) => U({ impact })} min={1} max={5} dit={(v) => `${v} sur 5, ${['négligeable', 'limité', 'sérieux', 'grave', 'arrête le projet'][v - 1]}`} />
              </div>
              <Zone l="Votre réponse" lignes={2} v={r.reponse} ch={(reponse) => U({ reponse })} aide="Ce que vous faites pour l’éviter, ou pour en limiter l’effet." />
              <Grille><Choix l="Sujet" v={r.domaine} ch={(domaine) => U({ domaine })} options={CATEGORIES_TACHE} /><Texte l="Qui le suit" v={r.responsable} ch={(responsable) => U({ responsable })} /><Choix l="État" v={r.statut} ch={(statut) => U({ statut })} options={{ ouvert: 'Ouvert', traite: 'Traité' }} /></Grille>
              {r.reponse && <button type="button" className="ate-btn" onClick={() => { maj((d) => ajouterTache(d, { titre: r.reponse.slice(0, 120), description: `Réponse au risque : ${r.titre}`, categorie: r.domaine, duree: 14 })); dire('Réponse ajoutée au planning.'); }}>Ajouter la réponse à mon planning</button>}
            </>
          )} />
      </Bloc>
    </>
  );
}
