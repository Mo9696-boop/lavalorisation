/**
 * « Mes chiffres », vue d'ensemble : les quelques chiffres qui comptent se
 * règlent ici, et tout se redessine à côté. Le détail (plusieurs dépenses,
 * plusieurs offres, financements) reste dans les écrans suivants.
 */
import { useMemo, useState, type ReactNode } from 'react';
import { LEVIERS_NEUTRES, type ModeleRevenu, type Projet } from './modele.ts';
import { appliquer, dateDuMois, entreeDe, simuler, type Inclure } from './finance.ts';
import { aDesChiffres, etapesCascade, indicateurs, unitaires } from './analyse.ts';
import { argentEnClair, poserDepense, poserSalaire, poserVente } from './parcours.ts';
import { MODELES_REVENU, type CleModule } from './reference.ts';
import { Choix, Mois, Nombre, useAtelier } from './champs.tsx';
import { Barres, Colonnes, Courbes, TEINTES, TIRETS } from './graphes.tsx';
import { Cascade, Tuile } from './graphes-pilotage.tsx';
import { GrapheFinancements } from './modules-simulation.tsx';
import { nomsCouts } from './documents.ts';
import { euroCourt, euros, moisCourt, pluriel } from './format.ts';

export function Panneau({ titre, module, lien, children, l = 12, classe = '' }: { titre: string; module?: CleModule; lien?: string; children: ReactNode; l?: 4 | 5 | 6 | 7 | 8 | 12; classe?: string }) {
  const { aller } = useAtelier();
  return (
    <section className={`pil-pan pil-${l} ${classe}`}>
      <header><h3>{titre}</h3>{module && <button type="button" className="ate-lien" onClick={() => aller(module)}>{lien ?? 'Ouvrir'}</button>}</header>
      {children}
    </section>
  );
}
export function Creux({ children, module, bouton }: { children: ReactNode; module: CleModule; bouton: string }) {
  const { aller } = useAtelier();
  return <div className="pil-creux"><p>{children}</p><button type="button" className="ate-btn" onClick={() => aller(module)}>{bouton}</button></div>;
}

/** Plusieurs lignes déjà saisies : on montre le total et on renvoie au détail. */
function Detail({ l, v, module }: { l: string; v: string; module: CleModule }) {
  const { aller } = useAtelier();
  return <div className="chi-detail"><span>{l}</span><b>{v}</b><button type="button" className="ate-lien" onClick={() => aller(module)}>Modifier le détail</button></div>;
}

function Reglages() {
  const { p, maj } = useAtelier();
  const f = p.finance; const r = f.revenus[0];
  const simple = r && f.revenus.length === 1 && r.modele !== 'redevance' && r.modele !== 'hybride';
  const m = r && MODELES_REVENU[r.modele];
  const U = (patch: Partial<Projet['finance']['revenus'][number]>) => maj((d) => { Object.assign(d.finance.revenus[0], patch); });
  const parMois = f.depenses.filter((d) => d.nature === 'recurrente').reduce((s, d) => s + (d.montant ?? 0), 0);
  return (
    <section className="pil-pan chi-reglages">
      <header><h3>Vos chiffres</h3></header>
      <div><h4>Ce que vous avez</h4>
        <Nombre l="Argent disponible aujourd’hui" unite="€" min={-1e9} v={f.tresorerieInitiale} ch={(v) => maj((d) => { d.finance.tresorerieInitiale = v; })} /></div>
      <div><h4>Ce que vous dépensez</h4>
        {p.equipe.length > 1 ? <Detail l="Équipe" v={pluriel(p.equipe.length, 'personne ou poste', 'personnes ou postes')} module="equipe" />
          : <Nombre l="Salaires par mois, cotisations comprises" unite="€" v={p.equipe[0]?.cout ?? null} ch={(v) => maj((d) => poserSalaire(d, v))} />}
        {f.depenses.length > 1 || f.depenses[0]?.nature === 'ponctuelle' ? <Detail l="Autres dépenses" v={parMois ? `${euros(parMois)} par mois` : pluriel(f.depenses.length, 'dépense')} module="finances" />
          : <Nombre l="Autres dépenses par mois" unite="€" v={f.depenses[0]?.montant ?? null} ch={(v) => maj((d) => poserDepense(d, v))} />}</div>
      <div><h4>Ce que vous vendez</h4>
        {r && !simple ? <Detail l="Ventes" v={pluriel(f.revenus.length, 'offre')} module="modele" /> : <>
          <Choix<ModeleRevenu> l="Façon de vendre" v={r?.modele ?? ''} vide={r ? undefined : 'Pas de vente pour l’instant'} ch={(x) => { if (x) maj((d) => poserVente(d, x)); }} options={Object.fromEntries(Object.entries(MODELES_REVENU).filter(([k]) => k !== 'redevance' && k !== 'hybride').map(([k, x]) => [k, x.nom]))} />
          {r && m && <><Nombre l={m.prix} unite="€" v={r.prix} ch={(prix) => U({ prix })} /><Nombre l={m.volume} v={r.volume} ch={(volume) => U({ volume })} />
            <Nombre l="De plus chaque mois" unite={r.evolution === 'pct' ? '%' : undefined} v={r.croissance} ch={(croissance) => U({ croissance })} /><Mois l="Première vente" v={r.debut} ch={(debut) => U({ debut })} /></>}
        </>}</div>
    </section>
  );
}

export function Tableau() {
  const { p, aller } = useAtelier();
  const [sc, setSc] = useState('');
  const [inclure, setInclure] = useState<Inclure>('confirmes');
  const { r, ref } = useMemo(() => {
    const e = entreeDe(p);
    const s = p.scenarios.find((x) => x.id === sc);
    return { r: simuler(appliquer(e, s?.leviers ?? LEVIERS_NEUTRES), inclure), ref: simuler(e, inclure) };
  }, [p, sc, inclure]);
  const a = argentEnClair(p, r);
  const k = indicateurs(r);
  const T = Array.from({ length: 12 }, (_, i) => r.mois.slice(i * 3, i * 3 + 3));
  const par = (f: (m: (typeof r.mois)[number]) => number) => T.map((l) => l.reduce((s, m) => s + f(m), 0));
  const scenario = p.scenarios.find((x) => x.id === sc);
  const nonConfirmes = p.finance.financements.some((f) => f.statut !== 'confirme' && f.montant);
  const vente = unitaires(p);
  const ventes = r.mois.some((m) => m.encaisse);
  return (
    <div className="pil chi">
      <Reglages />
      <div className="chi-vif">
        {!aDesChiffres(p, r) ? <section className="pil-pan pil-hero"><p>Commencez par trois chiffres</p><b className="pil-heros">Votre argent, vos salaires, vos dépenses</b><p>La courbe et les graphiques apparaissent ici dès le premier chiffre.</p></section> : <>
          <section className={`pil-pan pil-hero${a.ton === 'bien' ? ' est-bien' : ''}`} aria-live="polite">
            <p>{a.avant}</p><b className="pil-heros">{a.gros}</b><p>{a.apres}</p>
            <button type="button" className="ate-btn" onClick={() => aller(a.ton === 'bien' ? 'etsi' : 'aides')}>{a.ton === 'bien' ? 'Tester un changement' : 'Chercher un financement'}</button>
          </section>
          <Panneau titre="L’argent sur votre compte, mois par mois">
            {(p.scenarios.length > 0 || nonConfirmes) && <div className="pil-filtres">
              {p.scenarios.length > 0 && <Choix l="Scénario" v={sc} ch={setSc} vide="Vos données, sans changement" options={Object.fromEntries(p.scenarios.map((s) => [s.id, s.nom || 'Sans nom']))} />}
              {nonConfirmes && <div className="ate-onglets" role="group" aria-label="Financements comptés">{([['confirmes', 'Financements confirmés'], ['tous', 'Tous les financements']] as const).map(([c, n]) => <button key={c} type="button" aria-pressed={inclure === c} onClick={() => setInclure(c)}>{n}</button>)}</div>}
            </div>}
            <Courbes titre="Trésorerie" hauteur={270} dates={r.mois.map((m) => m.date)} series={[{ nom: scenario ? scenario.nom || 'Scénario' : inclure === 'tous' ? 'Tous les financements' : 'Vos chiffres', valeurs: r.mois.map((m) => m.tresorerie), couleur: TEINTES[0], tirets: '', epaisseur: 3 }, ...(scenario ? [{ nom: 'Vos données, sans changement', valeurs: ref.mois.map((m) => m.tresorerie), couleur: TEINTES[4], tirets: TIRETS[1], epaisseur: 2 }] : [])]} />
          </Panneau>
        </>}
      </div>
      {aDesChiffres(p, r) && <>
        <ul className="pil-tuiles pil-12">
          <Tuile nom="Argent à trouver" v={r.besoin ? euroCourt(r.besoin) : 'Rien'} dit={r.besoin ? (p.finance.reserve ? 'réserve comprise' : 'pour ne jamais passer sous zéro') : 'votre compte reste au-dessus de zéro'} valeurs={r.mois.map((m) => m.tresorerie)} ouvrir={() => aller('finances')} />
          <Tuile nom="Dépenses par mois" v={euroCourt(r.mois.slice(0, 6).reduce((s, m) => s + m.decaissements, 0) / 6)} dit="en moyenne, les six premiers mois" valeurs={r.mois.map((m) => m.decaissements)} couleur={TEINTES[1]} ouvrir={() => aller('finances')} />
          <Tuile nom="Ventes" v={euroCourt(k.ca)} dit="facturées en trois ans" valeurs={par((m) => m.facture)} genre="barres" ouvrir={() => aller('modele')} />
          <Tuile nom="Équilibre" v={k.equilibre === null ? 'Pas en trois ans' : moisCourt(dateDuMois(p.finance.debut, k.equilibre))} dit={k.equilibre === null ? 'les ventes ne couvrent pas encore les dépenses' : 'les ventes couvrent les dépenses à partir de là'} valeurs={r.mois.map((m) => m.fluxOperationnel)} ouvrir={() => aller('etsi')} />
          <Tuile nom="Coût de l’équipe" v={euroCourt(r.totalEquipe)} dit="en trois ans" valeurs={par((m) => m.salaires)} genre="barres" couleur={TEINTES[2]} ouvrir={() => aller('equipe')} />
        </ul>
        <Panneau titre="Ce qui entre et ce qui sort" module="modele" lien="Modifier les ventes" l={7}>
          <Colonnes titre="Encaissé et payé" unite="en euros, par trimestre" noms={T.map((l) => moisCourt(l[0].date))} series={[{ nom: 'Ventes encaissées', valeurs: par((m) => m.encaisse), couleur: TEINTES[0] }, { nom: 'Dépenses payées', valeurs: par((m) => m.decaissements), couleur: TEINTES[1] }]} />
        </Panneau>
        <Panneau titre="Où part l’argent" module="finances" lien="Modifier les dépenses" l={5}>
          {nomsCouts(r).length ? <Barres titre="Dépenses" unite="en euros, en trois ans" lignes={nomsCouts(r).map((x) => ({ ...x, couleur: x.nom === 'Équipe' ? TEINTES[2] : TEINTES[1] }))} /> : <Creux module="finances" bouton="Ajouter une dépense">Aucune dépense n’est saisie.</Creux>}
        </Panneau>
        <Panneau titre="Du départ à l’arrivée"><Cascade etapes={etapesCascade(r)} /></Panneau>
        <Panneau titre="Année par année" l={7} module="finances" lien="Voir tous les tableaux">
          <div className="ate-defile" tabIndex={0} role="region" aria-label="Résumé par année"><table className="ate-table ate-table--nb"><thead><tr><th scope="col">En euros</th>{r.annees.map((x) => <th key={x.n} scope="col">Année {x.n}</th>)}</tr></thead>
            <tbody>
              <tr><th scope="row">Ventes encaissées</th>{r.annees.map((x) => <td key={x.n}>{euros(x.encaisse)}</td>)}</tr>
              <tr><th scope="row">Dépenses payées</th>{T_ANS.map((n) => <td key={n}>{euros(r.mois.slice(n * 12, n * 12 + 12).reduce((s, m) => s + m.decaissements, 0))}</td>)}</tr>
              <tr className="est-total"><th scope="row">En plus ou en moins</th>{T_ANS.map((n) => { const v = r.mois.slice(n * 12, n * 12 + 12).reduce((s, m) => s + m.encaisse - m.decaissements, 0); return <td key={n}>{v > 0 ? '+' : ''}{euros(v)}</td>; })}</tr>
              <tr><th scope="row">Sur le compte en fin d’année</th>{r.annees.map((x) => <td key={x.n}>{euros(x.tresorerie)}</td>)}</tr>
            </tbody></table></div>
        </Panneau>
        <Panneau titre="Ce que rapporte une vente" l={5} module="modele" lien="Modifier">
          {vente.length ? <ul className="pil-lignes">{vente.map((x) => <li key={x.id}><b>{x.nom} : {euros(x.prix)}</b><span>{x.marge === null ? 'Ajoutez son coût de production pour voir ce qu’il vous reste.' : `Coût ${euros(x.cout)}. Il vous reste ${euros(x.marge)} par vente.`}</span></li>)}</ul> : <Creux module="modele" bouton="Décrire une vente">{ventes ? 'Donnez un prix à chaque offre.' : 'Aucune vente n’est saisie.'}</Creux>}
        </Panneau>
        <Panneau titre="Ce qu’il faut payer, et avec quel argent" module="aides" lien="Chercher un financement"><GrapheFinancements p={p} r={r} /></Panneau>
      </>}
    </div>
  );
}
const T_ANS = [0, 1, 2];
