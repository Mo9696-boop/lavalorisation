/**
 * Les schémas du projet, dessinés depuis ses données : du laboratoire au
 * marché, maturité, organigramme, canevas, Gantt. Les mêmes composants servent
 * à l'écran et dans les documents. Ce qui manque est écrit « À renseigner ».
 */
import { BLOCS, STADES_PROJET, STATUTS_MEMBRE, STATUTS_SEGMENT, TRL, type CleModule } from './reference.ts';
import { BLOCS_CANEVAS, type Membre, type Projet } from './modele.ts';
import { jourDuMois, planifier, versIso, versJour, type Plan } from './calendrier.ts';
import { dateDuMois } from './finance.ts';
import { etapesPour } from './chemin.ts';
import { A_RENSEIGNER, dateCourte, euros, moisCourt, moisLong, pluriel } from './format.ts';

export type Aller = (m: CleModule) => void;
const court = (t: string, n = 150) => (t.length > n ? `${t.slice(0, n).replace(/\s+\S*$/, '')}…` : t);

/** `doc` : dans un document, ce qui n'a pas de réponse n'est pas montré. */
export function Chemin({ p, aller, doc = false }: { p: Projet; aller?: Aller; doc?: boolean }) {
  const l = etapesPour(p).filter((e) => !doc || e.texte);
  return (
    <ol className="sc-chemin" style={doc ? { gridTemplateColumns: `repeat(${l.length}, minmax(0, 1fr))` } : undefined}>
      {l.map((e, i) => {
        const corps = (<><span className="sc-n">{i + 1}</span><b>{e.titre}</b><span className={e.texte ? '' : 'sc-vide'}>{e.texte ? court(e.texte) : A_RENSEIGNER}</span></>);
        return <li key={e.titre} className={e.texte ? 'est-plein' : ''}>{aller ? <button type="button" onClick={() => aller(e.module)}>{corps}</button> : <div>{corps}</div>}</li>;
      })}
    </ol>
  );
}

/** Cinq dimensions, jamais additionnées. `niveau` : 0 rien, 1 commencé, 2 documenté. */
export function dimensions(p: Projet): { nom: string; niveau: 0 | 1 | 2; dit: string; reste: string; module: CleModule }[] {
  const r = p.resultat;
  const trl = r.trl !== null ? TRL[r.trl - 1] : null;
  const soutenues = p.hypotheses.filter((h) => h.statut === 'soutenue').length;
  const contredites = p.hypotheses.filter((h) => h.statut === 'contredite').length;
  const presents = p.equipe.filter((m) => m.statut === 'present').length;
  const prevus = p.equipe.filter((m) => m.statut === 'prevu').length;
  const conf = p.finance.financements.filter((f) => f.statut === 'confirme').length;
  const autres = p.finance.financements.length - conf;
  const piVu = [p.pi.origine, p.pi.titulaire, p.pi.declaration, p.pi.publication].filter((x) => x === 'oui' || x === 'non').length;
  return [
    {
      nom: 'Technologie', module: 'science', niveau: trl || r.trlInconnu || r.stade ? (r.preuveConcept === 'oui' ? 2 : 1) : 0,
      dit: trl ? `TRL ${trl.n} déclaré : ${trl.titre.toLowerCase()}.` : r.stade ? `Stade déclaré : ${STADES_PROJET.find((s) => s.cle === r.stade)?.nom.toLowerCase()}.` : '',
      reste: r.incertitudes ? `Incertitudes : ${court(r.incertitudes, 120)}` : r.preuveConcept !== 'oui' ? 'Une preuve de concept documentée.' : '',
    },
    {
      nom: 'Preuves commerciales', module: 'clients', niveau: soutenues > 0 ? 2 : p.entretiens.length > 0 ? 1 : 0,
      dit: p.entretiens.length || p.hypotheses.length ? `${pluriel(p.entretiens.length, 'entretien')}, ${pluriel(soutenues, 'hypothèse soutenue', 'hypothèses soutenues')}${contredites ? `, ${pluriel(contredites, 'contredite', 'contredites')}` : ''}.` : '',
      reste: p.hypotheses.filter((h) => h.statut === 'a-tester' || h.statut === 'en-cours').length ? `${pluriel(p.hypotheses.filter((h) => h.statut === 'a-tester' || h.statut === 'en-cours').length, 'hypothèse ouverte', 'hypothèses ouvertes')}.` : p.entretiens.length ? '' : 'Des entretiens avec des clients possibles.',
    },
    {
      nom: 'Propriété intellectuelle', module: 'pi', niveau: p.pi.titulaire === 'oui' ? 2 : piVu > 0 ? 1 : 0,
      dit: p.pi.titulaire === 'oui' ? `Titulaire des droits identifié${p.pi.brevet === 'oui' ? ', brevet ou demande déclaré' : ''}.` : piVu ? 'Point commencé, titulaire non identifié.' : '',
      reste: p.pi.titulaire !== 'oui' ? 'L’identité du titulaire des droits.' : p.pi.licence === 'oui' ? 'L’accord entre le titulaire et l’entreprise.' : '',
    },
    {
      nom: 'Équipe', module: 'equipe', niveau: presents >= 2 ? 2 : p.equipe.length ? 1 : 0,
      dit: p.equipe.length ? `${pluriel(presents, 'personne présente', 'personnes présentes')}, ${pluriel(prevus, 'recrutement prévu', 'recrutements prévus')}.` : '',
      reste: p.equipe.some((m) => m.statut === 'a-pourvoir') ? `Rôles sans personne : ${p.equipe.filter((m) => m.statut === 'a-pourvoir').map((m) => m.role).filter(Boolean).join(', ')}.` : '',
    },
    {
      nom: 'Finances', module: 'finances', niveau: conf > 0 && p.finance.tresorerieInitiale !== null ? 2 : p.finance.financements.length || p.finance.depenses.length ? 1 : 0,
      dit: !p.finance.financements.length && p.finance.depenses.length ? 'Dépenses chiffrées, aucun financement noté.' : p.finance.financements.length ? `${pluriel(conf, 'financement confirmé', 'financements confirmés')}, ${pluriel(autres, 'non confirmé', 'non confirmés')}.` : '',
      reste: p.finance.tresorerieInitiale === null ? 'La trésorerie de départ.' : conf === 0 ? 'Une première réponse de financeur.' : '',
    },
  ];
}
const NIVEAUX = ['Non renseigné', 'Commencé', 'Documenté'];
export function Maturite({ p, aller, doc = false }: { p: Projet; aller?: Aller; doc?: boolean }) {
  return (
    <ul className="sc-maturite">
      {dimensions(p).filter((d) => !doc || d.niveau > 0).map((d) => (
        <li key={d.nom}>
          <div className="sc-mat-tete">
            {aller ? <button type="button" className="ate-lien" onClick={() => aller(d.module)}>{d.nom}</button> : <b>{d.nom}</b>}
            <span className={`sc-crans sc-crans--${d.niveau}`} aria-hidden="true"><i /><i /></span>
            <span className="sc-etat">{NIVEAUX[d.niveau]}</span>
          </div>
          <p>{d.dit || A_RENSEIGNER}</p>
          {d.reste && <p className="sc-reste">Reste : {d.reste}</p>}
        </li>
      ))}
    </ul>
  );
}

export function Trl({ p, choisir }: { p: Projet; choisir?: (n: number) => void }) {
  const n = p.resultat.trl;
  return (
    <div className="sc-trl">
      <ol>
        {TRL.map((t) => (
          <li key={t.n} className={n !== null && t.n <= n ? 'est-atteint' : ''}>
            {choisir
              ? <button type="button" aria-pressed={n === t.n} onClick={() => choisir(t.n)} title={t.titre}><b>{t.n}</b><span className="ate-cache">{t.titre}</span></button>
              : <span><b>{t.n}</b></span>}
          </li>
        ))}
      </ol>
      <p className="sc-trl-dit">{n !== null ? <><b>TRL {n}. {TRL[n - 1].titre}.</b> {TRL[n - 1].clair}</> : p.resultat.trlInconnu ? 'Niveau TRL inconnu du porteur.' : A_RENSEIGNER}</p>
      <div className="sc-trl-zones" aria-hidden="true"><span>Recherche</span><span>Développement</span><span>Déploiement</span></div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Carte({ m, debut }: { m: Membre; debut: string }) {
  return (
    <div className={`sc-membre sc-membre--${m.statut}`}>
      <b>{m.role || 'Rôle à préciser'}</b>
      <span>{m.statut === 'a-pourvoir' ? 'Non attribué' : m.nom || (m.statut === 'prevu' ? 'Recrutement prévu' : 'Personne en place')}</span>
      <small>{m.statut === 'prevu' ? `À partir de ${moisLong(dateDuMois(debut, m.debut))}` : STATUTS_MEMBRE[m.statut]}{m.temps < 100 && m.statut !== 'a-pourvoir' ? ` · ${m.temps} %` : ''}</small>
    </div>
  );
}
export function Organigramme({ p }: { p: Projet }) {
  if (!p.equipe.length) return <p className="ate-vide">Aucune personne ni aucun poste dans l’équipe.</p>;
  const ids = new Set(p.equipe.map((m) => m.id));
  /* Remonter les responsables : un membre pris dans une boucle est montré à la racine. */
  const racine = (m: Membre): boolean => {
    const vus = new Set([m.id]);
    let c = m;
    while (c.responsable && ids.has(c.responsable)) {
      if (vus.has(c.responsable)) return true;
      vus.add(c.responsable);
      c = p.equipe.find((x) => x.id === c.responsable)!;
    }
    return !m.responsable || !ids.has(m.responsable);
  };
  const racines = p.equipe.filter(racine);
  const dansRacine = new Set(racines.map((m) => m.id));
  const branche = (m: Membre, n: number): React.ReactNode => {
    const enfants = n > 6 ? [] : p.equipe.filter((x) => x.responsable === m.id && !dansRacine.has(x.id));
    return <li key={m.id}><Carte m={m} debut={p.finance.debut} />{enfants.length > 0 && <ul>{enfants.map((x) => branche(x, n + 1))}</ul>}</li>;
  };
  return <ul className="sc-orga">{racines.map((m) => branche(m, 0))}</ul>;
}

/** Les contenus dérivés (segments, revenus) complètent un bloc laissé vide, sans l'écraser. */
export function blocsCanevas(p: Projet): Record<(typeof BLOCS_CANEVAS)[number], string[]> {
  const c = Object.fromEntries(BLOCS_CANEVAS.map((b) => [b, p.canevas[b].filter((x) => x.trim())])) as Projet['canevas'];
  if (!c.segments.length) c.segments = p.segments.map((s) => s.nom).filter(Boolean);
  if (!c.revenus.length) c.revenus = p.finance.revenus.map((r) => r.libelle).filter(Boolean);
  if (!c.valeur.length && p.proposition.benefice) c.valeur = [p.proposition.benefice];
  return c;
}
export function Canevas({ p, doc = false }: { p: Projet; doc?: boolean }) {
  const c = blocsCanevas(p);
  const libre = doc && BLOCS_CANEVAS.some((b) => !c[b].length);
  return (
    <div className={`sc-canevas${libre ? ' sc-canevas--libre' : ''}`}>
      {BLOCS_CANEVAS.filter((b) => !libre || c[b].length).map((b) => (
        <div key={b} style={libre ? undefined : { gridArea: b }}>
          <b>{BLOCS[b].nom}</b>
          {c[b].length ? <ul>{c[b].map((t, i) => <li key={i}>{t}</li>)}</ul> : <p className="sc-vide">{A_RENSEIGNER}</p>}
        </div>
      ))}
    </div>
  );
}

export function ComparaisonSegments({ p }: { p: Projet }) {
  const L: [string, (s: Projet['segments'][number]) => string][] = [
    ['Utilisateur final', (s) => s.utilisateur], ['Acheteur', (s) => s.acheteur], ['Décideur', (s) => s.decideur], ['Besoin', (s) => s.besoin], ['Solution actuelle', (s) => s.solutionActuelle],
    ['Fréquence', (s) => s.frequence], ['Source', (s) => s.source], ['État', (s) => STATUTS_SEGMENT[s.statut]],
  ];
  return (
    <div className="ate-defile"><table className="ate-table">
      <thead><tr><th scope="col">Critère</th>{p.segments.map((s) => <th key={s.id} scope="col">{s.nom || 'Groupe sans nom'}{s.id === p.segmentPrincipal && ' (principal)'}</th>)}</tr></thead>
      <tbody>{L.map(([n, f]) => <tr key={n}><th scope="row">{n}</th>{p.segments.map((s) => <td key={s.id} className={f(s) ? '' : 'sc-vide'}>{f(s) || A_RENSEIGNER}</td>)}</tr>)}</tbody>
    </table></div>
  );
}

/* ------------------------------------------------------------------ */

export interface Repere { jour: number; titre: string }
/** Les repères tirés de la simulation : recrutements, financements, premières ventes. */
export function reperesSimulation(p: Projet): (Repere & { genre: string })[] {
  const j = (m: number) => jourDuMois(m, p.finance.debut);
  return [
    ...p.equipe.filter((m) => m.statut === 'prevu').map((m) => ({ genre: 'Recrutement', jour: j(m.debut), titre: `Arrivée : ${m.role || m.nom || 'poste prévu'}` })),
    ...p.finance.financements.map((f) => ({ genre: f.statut === 'confirme' ? 'Financement confirmé' : 'Financement non confirmé', jour: j(f.mois), titre: `${f.libelle || 'Financement'}${f.montant ? ` (${euros(f.montant)})` : ''}` })),
    ...p.finance.revenus.map((r) => ({ genre: 'Première facture', jour: j(r.debut), titre: r.libelle || 'Revenu' })),
  ].sort((a, b) => a.jour - b.jour);
}

export function Gantt({ p, plan: donne, largeur, lignes, ouvrir }: { p: Projet; plan?: Plan; largeur: number; lignes?: [number, number]; ouvrir?: (id: string) => void }) {
  const plan = donne ?? planifier(p.taches, p.finance.debut);
  const tri = [...plan.prevues].sort((a, b) => a.debut - b.debut || a.fin - b.fin);
  const vues = lignes ? tri.slice(lignes[0], lignes[1]) : tri;
  if (!vues.length) return <p className="ate-vide">Aucune tâche planifiée.</p>;
  const g = Math.min(230, Math.max(110, largeur * 0.32));
  const premier = versJour(`${versIso(plan.debut).slice(0, 7)}-01`);
  const dernier = plan.fin + 20;
  const X = (j: number) => g + ((j - premier) / Math.max(1, dernier - premier)) * (largeur - g - 8);
  const mois: number[] = [];
  for (let d = new Date(premier * 86_400_000); d.getTime() / 86_400_000 <= dernier; d.setUTCMonth(d.getUTCMonth() + 1)) mois.push(d.getTime() / 86_400_000);
  const pas = Math.max(1, Math.ceil(54 / ((largeur - g) / mois.length)));
  const H = 30; const h0 = 26;
  const Yl = (i: number) => h0 + i * H + H / 2;
  const rang = new Map(vues.map((x, i) => [x.tache.id, i]));
  const auj = versJour(new Date().toISOString());
  const maxCar = Math.floor(g / 6.6);
  const coul = { fait: '#a69d8e', 'en-cours': '#2256bb', 'a-faire': '#9db4e3', bloque: '#a35200' } as const;
  return (
    <svg className="sc-gantt" viewBox={`0 0 ${largeur} ${h0 + vues.length * H + 6}`} width={largeur} height={h0 + vues.length * H + 6} role="img" aria-label={`Calendrier de ${vues.length} tâches et jalons. Le détail est dans la liste.`}>
      {mois.map((m, i) => (
        <g key={m}>
          <line x1={X(m)} x2={X(m)} y1={h0 - 4} y2={h0 + vues.length * H} stroke="#e4ddd0" />
          {i % pas === 0 && X(m) + 46 < largeur && <text x={X(m) + 2} y={14} className="gr-txt">{moisCourt(versIso(m))}</text>}
        </g>
      ))}
      {auj >= premier && auj <= dernier && <g><line x1={X(auj)} x2={X(auj)} y1={h0 - 6} y2={h0 + vues.length * H} stroke="#17130c" strokeDasharray="3 3" /></g>}
      {vues.map((x, i) => x.tache.dependances.map((d) => {
        const k = rang.get(d); const am = plan.parId.get(d);
        if (k === undefined || !am) return null;
        const [x1, x2] = [X(am.fin + 1), X(x.debut)];
        const mx = Math.max(x1 + 5, Math.min(x2 - 5, x1 + 8));
        return <path key={d + x.tache.id} d={`M${x1} ${Yl(k)}H${mx}V${Yl(i)}H${Math.max(x2, mx)}`} fill="none" stroke="#665f52" strokeWidth="1.2" />;
      }))}
      {vues.map((x, i) => {
        const t = x.tache;
        const nom = t.titre || 'Tâche sans titre';
        const jalon = t.type === 'jalon';
        return (
          <g key={t.id} onClick={ouvrir ? () => ouvrir(t.id) : undefined} style={ouvrir ? { cursor: 'pointer' } : undefined}>
            <title>{`${nom} : ${dateCourte(versIso(x.debut))}${jalon ? '' : ` au ${dateCourte(versIso(x.fin))}`}${x.retard > 0 ? `, décalée de ${x.retard} jours par une dépendance` : ''}`}</title>
            <text x="0" y={Yl(i) + 4} className={`sc-gantt-nom${jalon ? ' est-jalon' : ''}`}>{nom.length > maxCar ? `${nom.slice(0, maxCar - 1)}…` : nom}</text>
            {jalon
              ? <path d={`M${X(x.debut)} ${Yl(i) - 8}l8 8l-8 8l-8-8z`} fill={t.statut === 'fait' ? '#17130c' : '#fcf9f2'} stroke="#17130c" strokeWidth="2" />
              : <rect x={X(x.debut)} y={Yl(i) - 8} width={Math.max(4, X(x.fin + 1) - X(x.debut))} height="16" rx="2" fill={coul[t.statut]} stroke={x.enCycle ? '#a35200' : 'none'} strokeWidth="2" strokeDasharray="3 2" />}
          </g>
        );
      })}
    </svg>
  );
}
