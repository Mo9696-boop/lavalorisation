/** Vue « Mon projet » : tableau de bord et les huit modules de description. */
import { useMemo, useState } from 'react';
import { BLOCS_CANEVAS, lienSur, neuf, type Projet, type Voie } from './modele.ts';
import { avancement, planifier, versIso } from './calendrier.ts';
import { diluer, entreeDe, simuler, tailleMarche, ventes, verifierCapital, dateDuMois } from './finance.ts';
import { prochainJalon, propositionACompleter } from './documents.ts';
import { alertesPI, besoinsEquipe, suggestions, type Suggestion } from './regles.ts';
import { BLOCS, DOMAINES, MODELES_REVENU, NOTIONS_PI, PORTEURS, QUESTIONS_PI, ROLES, STADES_PROJET, STATUTS_HYPOTHESE, STATUTS_MEMBRE, STATUTS_SEGMENT, TRL, TYPES_RESULTAT, VOIES, SOURCES, type CleModule } from './reference.ts';
import { REGIONS } from '../lib/trouver.ts';
import { Avis, Bloc, Case, Choix, Fiches, Grille, Lien, Mois, Nombre, ON, Reponses, Texte, Vide, Zone, titreOu, useAtelier } from './champs.tsx';
import { Canevas, Chemin, ComparaisonSegments, Organigramme, Trl } from './schemas.tsx';
import { A_RENSEIGNER, dateCourte, dateLongue, euros, moisLong, nombre, pluriel, pourcent } from './format.ts';

/* ================================================================== */
/* Tableau de bord                                                      */
/* ================================================================== */

export function useSimulation(p: Projet) {
  return useMemo(() => { const e = entreeDe(p); return { e, sans: simuler(e, 'confirmes'), avec: simuler(e, 'tous') }; }, [p]);
}

export function ajouterTache(d: Projet, t: Suggestion['tache']) {
  d.taches.push({ ...neuf.tache(), titre: t.titre, description: t.description, categorie: t.categorie, duree: t.duree, debut: new Date().toISOString().slice(0, 10) });
}

function Actions() {
  const { p, maj, aller, dire } = useAtelier();
  const liste = useMemo(() => suggestions(p), [p]);
  const [tout, setTout] = useState(false);
  const [modif, setModif] = useState<{ id: string; titre: string } | null>(null);
  const vues = tout ? liste : liste.slice(0, 3);
  const planifiee = (s: Suggestion) => p.taches.some((t) => t.titre === s.tache.titre && t.statut !== 'fait');
  if (!liste.length) return <Vide>Rien à signaler pour l’instant. Continuez votre feuille de route.</Vide>;
  return (
    <>
      <ol className="ate-actions">
        {vues.map((s) => (
          <li key={s.id} className={s.urgent ? 'est-urgent' : ''}>
            {s.urgent && <span className="ate-marque">À traiter en premier</span>}
            {modif?.id === s.id
              ? <Texte l="Titre de la tâche" v={modif.titre} ch={(titre) => setModif({ id: s.id, titre })} />
              : <b>{s.titre}</b>}
            <p><span>Pourquoi :</span> {s.pourquoi}</p>
            <div className="ate-boutons">
              {modif?.id === s.id ? (
                <>
                  <button type="button" className="ate-btn ate-btn--fort" disabled={!modif.titre.trim()} onClick={() => { maj((d) => ajouterTache(d, { ...s.tache, titre: modif.titre.trim() })); setModif(null); dire('Tâche ajoutée à la feuille de route.'); }}>Ajouter à la feuille de route</button>
                  <button type="button" className="ate-btn" onClick={() => setModif(null)}>Annuler</button>
                </>
              ) : (
                <>
                  <button type="button" className="ate-btn ate-btn--fort" onClick={() => aller(s.module)}>Le faire maintenant</button>
                  {planifiee(s) ? <span className="ate-fait">Dans votre feuille de route</span> : <>
                    <button type="button" className="ate-btn" onClick={() => { maj((d) => ajouterTache(d, s.tache)); dire('Tâche ajoutée à la feuille de route.'); }}>En faire une tâche</button>
                    <button type="button" className="ate-btn" onClick={() => setModif({ id: s.id, titre: s.tache.titre })}>Modifier</button>
                  </>}
                  <button type="button" className="ate-btn" onClick={() => maj((d) => { d.suggestionsIgnorees.push(s.id); })}>Ignorer</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="ate-boutons">
        {liste.length > 3 && <button type="button" className="ate-lien" onClick={() => setTout(!tout)}>{tout ? 'Montrer les trois premières' : `Voir les ${liste.length} actions`}</button>}
        {p.suggestionsIgnorees.length > 0 && <button type="button" className="ate-lien" onClick={() => maj((d) => { d.suggestionsIgnorees = []; })}>Revoir les actions ignorées ({p.suggestionsIgnorees.length})</button>}
      </div>
    </>
  );
}

export function Tableau() {
  const { p, aller } = useAtelier();
  const { sans } = useSimulation(p);
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  const jalon = prochainJalon(plan);
  const av = avancement(p.taches);
  const pilote = plan.prevues.find((x) => /pilote/i.test(x.tache.titre) && x.tache.statut !== 'fait' && x.tache.type === 'jalon') ?? plan.prevues.find((x) => /pilote/i.test(x.tache.titre) && x.tache.statut !== 'fait');
  const soutenues = p.hypotheses.filter((h) => h.statut === 'soutenue').length;
  const chiffre = p.finance.tresorerieInitiale !== null || sans.mois.some((m) => m.decaissements || m.encaissements);
  const cartes: { nom: string; v: string; dit: string; module: CleModule }[] = [
    { nom: 'Stade', v: STADES_PROJET.find((s) => s.cle === p.resultat.stade)?.nom ?? '', dit: 'Vous le choisissez dans la fiche scientifique.', module: 'science' },
    { nom: 'Domaine et région', v: [p.domaine, p.region].filter(Boolean).join(' · '), dit: 'Ils servent à trier les financements et les structures.', module: 'science' },
    { nom: 'Maturité technologique', v: p.resultat.trl !== null ? `TRL ${p.resultat.trl} sur 9` : p.resultat.trlInconnu ? 'TRL inconnu' : '', dit: 'Le niveau que vous déclarez. Il ne dit rien du marché.', module: 'science' },
    { nom: 'Preuves commerciales', v: p.entretiens.length || p.hypotheses.length ? `${pluriel(p.entretiens.length, 'entretien')}, ${pluriel(soutenues, 'hypothèse soutenue', 'hypothèses soutenues')}` : '', dit: 'Le compte de vos entretiens et de vos hypothèses. Il ne valide pas un marché.', module: 'clients' },
    { nom: 'Équipe', v: p.equipe.length ? pluriel(p.equipe.filter((m) => m.statut === 'present').length, 'personne') : '', dit: `Les personnes « dans l’équipe »${p.equipe.some((m) => m.statut === 'prevu') ? `, plus ${pluriel(p.equipe.filter((m) => m.statut === 'prevu').length, 'recrutement prévu', 'recrutements prévus')}` : ''}.`, module: 'equipe' },
    { nom: 'Premier pilote', v: pilote ? dateLongue(versIso(pilote.tache.type === 'jalon' ? pilote.debut : pilote.fin)) : '', dit: 'La première tâche ou le premier jalon qui contient « pilote ».', module: 'route' },
    { nom: 'Besoin de financement', v: chiffre ? euros(sans.besoin) : p.montantRecherche !== null ? euros(p.montantRecherche) : '', dit: chiffre ? 'Point le plus bas de la trésorerie, financements confirmés seulement, plus votre réserve.' : 'Le montant que vous dites rechercher.', module: 'finances' },
    { nom: 'Trésorerie', v: chiffre ? (sans.rupture === null ? 'Positive sur 36 mois' : `Négative en ${moisLong(dateDuMois(p.finance.debut, sans.rupture))}`) : '', dit: 'Calculée avec les seuls financements confirmés.', module: 'finances' },
    { nom: 'Prochain jalon', v: jalon ? `${jalon.tache.titre || 'Sans titre'}, ${dateCourte(versIso(jalon.debut))}` : '', dit: 'Le premier jalon non atteint de la feuille de route.', module: 'route' },
  ];
  return (
    <>
      <Bloc titre="Du laboratoire à l’entreprise"><Chemin p={p} aller={aller} /></Bloc>
      <Bloc titre="Prochaines actions" intro="Des règles simples lisent vos données et proposent la suite. Vous décidez."><Actions /></Bloc>
      <Bloc titre="Où en est le projet">
        <ul className="ate-cartes">
          {cartes.map((c) => (
            <li key={c.nom}><button type="button" onClick={() => aller(c.module)}>
              <span>{c.nom}</span><b className={c.v ? '' : 'sc-vide'}>{c.v || A_RENSEIGNER}</b><small>{c.dit}</small>
            </button></li>
          ))}
          <li><button type="button" onClick={() => aller('route')}>
            <span>Tâches terminées</span><b className={av.total ? '' : 'sc-vide'}>{av.total ? `${av.faites} sur ${av.total}` : A_RENSEIGNER}</b>
            {av.pct !== null && <i className="ate-jauge"><i style={{ width: `${av.pct}%` }} /></i>}
            <small>Tâches marquées « Fait », divisées par toutes les tâches. Ce n’est pas une chance de réussite.</small>
          </button></li>
        </ul>
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 1. Projet scientifique                                               */
/* ================================================================== */

export function Science() {
  const { p, maj } = useAtelier();
  const r = p.resultat;
  const R = (patch: Partial<Projet['resultat']>) => maj((d) => { Object.assign(d.resultat, patch); });
  const P = (patch: Partial<Projet>) => maj((d) => { Object.assign(d, patch); });
  const av: ['oui' | 'en-cours' | 'non', string][] = [['oui', 'Oui'], ['en-cours', 'En cours'], ['non', 'Non']];
  return (
    <>
      <Bloc titre="L’identité du projet">
        <Grille>
          <Texte l="Nom du projet" v={p.nom} ch={(nom) => P({ nom })} aide="Un nom de code suffit." max={120} />
          <Texte l="Nom de l’entreprise envisagée" v={p.nomEntreprise} ch={(nomEntreprise) => P({ nomEntreprise })} max={120} />
          <Choix l="Domaine" v={p.domaine} ch={(domaine) => P({ domaine })} options={DOMAINES} vide="Choisir" />
          <Choix l="Région" v={p.region} ch={(region) => P({ region })} options={REGIONS.map((x) => (typeof x === 'string' ? x : (x as { nom: string }).nom))} vide="Choisir" />
          <Choix l="Vous êtes" v={p.porteur} ch={(porteur) => P({ porteur })} options={Object.fromEntries(PORTEURS.map((x) => [x.cle, x.nom]))} vide="Choisir" />
          <Texte l="Établissement ou laboratoire" v={p.etablissement} ch={(etablissement) => P({ etablissement })} />
          <Reponses l="L’entreprise est-elle déjà créée ?" v={p.entrepriseCreee} ch={(entrepriseCreee) => P({ entrepriseCreee })} options={ON.slice(0, 2)} />
          <Nombre l="Montant recherché" unite="€" v={p.montantRecherche} ch={(montantRecherche) => P({ montantRecherche })} aide="Si vous le connaissez. Le simulateur calcule un besoin à part." />
        </Grille>
      </Bloc>
      <Bloc titre="Le résultat de recherche">
        <Zone large l="Décrivez votre résultat en deux ou trois phrases" v={r.description} ch={(description) => R({ description })} aide="Restez général : ce texte peut apparaître dans vos documents." />
        <Zone large l="Quel problème permet-il de résoudre ?" v={r.probleme} ch={(probleme) => R({ probleme })} />
        <Zone large l="Quelle solution en tirez-vous ?" v={r.solution} ch={(solution) => R({ solution })} aide="Par exemple : « Un capteur qui mesure la salinité d’un sol en continu. »" />
        <Grille>
          <Choix l="C’est un ou une…" v={r.type} ch={(type) => R({ type })} options={TYPES_RESULTAT} vide="Choisir" />
          <Choix l="Votre stade" v={r.stade} ch={(stade) => R({ stade })} options={Object.fromEntries(STADES_PROJET.map((s) => [s.cle, `${s.n}. ${s.phrase}`]))} vide="Choisir" />
          <Reponses l="Avez-vous une preuve de concept ?" v={r.preuveConcept} ch={(preuveConcept) => R({ preuveConcept })} options={av} />
          <Reponses l="Avez-vous un prototype ?" v={r.prototype} ch={(prototype) => R({ prototype })} options={av} />
        </Grille>
        <Zone large l="Qu’est-ce qui est déjà démontré ?" v={r.demontre} ch={(demontre) => R({ demontre })} />
        <Zone large l="Qu’est-ce qui reste incertain ?" v={r.incertitudes} ch={(incertitudes) => R({ incertitudes })} />
      </Bloc>
      <Bloc titre="La maturité de la technologie (TRL)" intro="Le TRL va de 1, une idée observée, à 9, un système en service. Cliquez sur votre niveau.">
        <Trl p={p} choisir={(n) => R({ trl: r.trl === n ? null : n, trlInconnu: false })} />
        <Case l="Je ne connais pas mon niveau TRL" v={r.trlInconnu} ch={(trlInconnu) => R({ trlInconnu, trl: trlInconnu ? null : r.trl })} />
        <details className="ate-plus"><summary>Lire les neuf niveaux</summary>
          <ol className="ate-trl-liste">{TRL.map((t) => <li key={t.n}><b>TRL {t.n}. {t.titre}.</b> {t.clair}</li>)}</ol>
        </details>
        <p className="ate-note">Le TRL mesure la technologie seule. Un TRL élevé ne prouve pas que des clients existent.</p>
      </Bloc>
      <Bloc titre="Votre fiche de synthèse">
        <div className="ate-synthese">
          <p className="ate-sur">{[p.domaine, r.type].filter(Boolean).join(' · ') || 'Domaine à renseigner'}</p>
          <h4>{p.nom || 'Projet sans nom'}</h4>
          <dl>
            {[['Problème', r.probleme], ['Solution', r.solution], ['Démontré', r.demontre], ['Incertain', r.incertitudes], ['Maturité', r.trl !== null ? `TRL ${r.trl} : ${TRL[r.trl - 1].titre.toLowerCase()}` : r.trlInconnu ? 'TRL inconnu' : '']].map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd className={v ? '' : 'sc-vide'}>{v || A_RENSEIGNER}</dd></div>
            ))}
          </dl>
        </div>
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 2. Du laboratoire au besoin                                          */
/* ================================================================== */

export function Besoin() {
  const { p, maj } = useAtelier();
  const V = (k: keyof Projet['proposition']) => (v: string) => maj((d) => { d.proposition[k] = v; });
  return (
    <>
      <Bloc titre="Vos groupes de clients" intro="Un segment, c’est un groupe de personnes ou d’organisations qui ont le même problème. Celui qui utilise n’est pas toujours celui qui paie.">
        <Fiches items={p.segments} cle={(d) => d.segments} creer={neuf.segment} nom="ce segment" ajout="Ajouter un segment" vide="Aucun segment. Commencez par le groupe que vous connaissez le mieux."
          titre={(s) => titreOu(s.nom, 'Segment sans nom')} dit={(s) => `${s.id === p.segmentPrincipal ? 'Principal · ' : ''}${STATUTS_SEGMENT[s.statut]}`}
          apresAjout={(d, s) => { if (!d.segmentPrincipal || !d.segments.some((x) => x.id === d.segmentPrincipal)) d.segmentPrincipal = s.id; }}
          champs={(s, M) => (
            <>
              <Grille>
                <Texte l="Nom du segment" v={s.nom} ch={(nom) => M({ nom })} ph="Laboratoires de contrôle qualité" />
                <Choix l="État" v={s.statut} ch={(statut) => M({ statut })} options={STATUTS_SEGMENT} />
                <Texte l="Utilisateur final" v={s.utilisateur} ch={(utilisateur) => M({ utilisateur })} />
                <Texte l="Acheteur" v={s.acheteur} ch={(acheteur) => M({ acheteur })} />
                <Texte l="Décideur, si différent" v={s.decideur} ch={(decideur) => M({ decideur })} />
                <Texte l="À quelle fréquence le problème arrive-t-il ?" v={s.frequence} ch={(frequence) => M({ frequence })} />
              </Grille>
              <Zone large lignes={2} l="Dans quelle situation le problème apparaît-il ?" v={s.situation} ch={(situation) => M({ situation })} />
              <Zone large lignes={2} l="De quoi ont-ils besoin ?" v={s.besoin} ch={(besoin) => M({ besoin })} />
              <Grille>
                <Zone lignes={2} l="Que font-ils aujourd’hui ?" v={s.solutionActuelle} ch={(solutionActuelle) => M({ solutionActuelle })} />
                <Zone lignes={2} l="Qu’est-ce qui ne va pas avec cette solution ?" v={s.limites} ch={(limites) => M({ limites })} />
                <Zone lignes={2} l="Que se passe-t-il si rien ne change ?" v={s.consequence} ch={(consequence) => M({ consequence })} />
                <Zone lignes={2} l="Que gagnent-ils avec vous ?" v={s.valeur} ch={(valeur) => M({ valeur })} />
                <Texte l="D’où tenez-vous ces informations ?" v={s.source} ch={(source) => M({ source })} />
                <Texte l="Preuve obtenue sur le terrain" v={s.preuve} ch={(preuve) => M({ preuve })} />
              </Grille>
              {s.statut === 'confirme' && !s.preuve && <Avis ton="attention">Vous indiquez ce segment comme confirmé, sans preuve notée. Écrivez ce qui l’a confirmé.</Avis>}
              {s.id !== p.segmentPrincipal && <button type="button" className="ate-btn" onClick={() => maj((d) => { d.segmentPrincipal = s.id; })}>En faire le segment principal</button>}
            </>
          )} />
      </Bloc>
      {p.segments.length > 1 && <Bloc titre="Comparer les segments"><ComparaisonSegments p={p} /></Bloc>}
      <Bloc titre="Votre proposition de valeur" intro="Quatre morceaux de phrase, que l’outil assemble.">
        <Grille>
          <Texte l="Pour…" v={p.proposition.segment} ch={V('segment')} ph="les laboratoires de contrôle" />
          <Texte l="notre solution permet…" v={p.proposition.benefice} ch={V('benefice')} ph="de retrouver une mesure en une recherche" />
          <Texte l="grâce à…" v={p.proposition.approche} ch={V('approche')} ph="une méthode de détection" />
          <Texte l="avec comme preuve actuelle…" v={p.proposition.preuve} ch={V('preuve')} ph="un essai sur douze jeux de données" />
        </Grille>
        <blockquote className="ate-phrase">{propositionACompleter(p)}</blockquote>
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 3. Marché et concurrence                                             */
/* ================================================================== */

export function Marche() {
  const { p, maj } = useAtelier();
  const t = tailleMarche(p);
  const M = (patch: Partial<Projet['marche']>) => maj((d) => { Object.assign(d.marche, patch); });
  const max = t.total ?? t.accessible ?? 0;
  return (
    <>
      <Bloc titre="Les solutions qui existent déjà" intro="Notez les produits concurrents, et aussi ce que vos clients font sans vous : un tableur, un prestataire, ou rien.">
        <Fiches items={p.concurrents} cle={(d) => d.concurrents} creer={neuf.concurrent} nom="cette solution" ajout="Ajouter une solution" vide="Aucune solution notée. Demandez à vos clients ce qu’ils utilisent."
          titre={(c) => titreOu(c.nom, 'Solution sans nom')} dit={(c) => (c.type === 'concurrent' ? 'Concurrent' : 'Alternative')}
          champs={(c, U) => (
            <Grille>
              <Texte l="Nom" v={c.nom} ch={(nom) => U({ nom })} />
              <Choix l="Nature" v={c.type} ch={(type) => U({ type })} options={{ concurrent: 'Produit ou entreprise concurrente', alternative: 'Autre façon de faire' }} />
              <Texte l="Prix" v={c.prix} ch={(prix) => U({ prix })} /><Texte l="Performance" v={c.performance} ch={(performance) => U({ performance })} />
              <Texte l="Forces" v={c.forces} ch={(forces) => U({ forces })} /><Texte l="Limites" v={c.limites} ch={(limites) => U({ limites })} />
              <Texte l="Conditions d’adoption" v={c.adoption} ch={(adoption) => U({ adoption })} /><Texte l="Source" v={c.source} ch={(source) => U({ source })} />
              <Texte type="date" l="Source consultée le" v={c.consulte} ch={(consulte) => U({ consulte })} />
            </Grille>
          )} />
      </Bloc>
      {p.concurrents.length > 1 && (
        <Bloc titre="Tableau de comparaison">
          <div className="ate-defile"><table className="ate-table">
            <thead><tr><th scope="col">Critère</th>{p.concurrents.map((c) => <th key={c.id} scope="col">{c.nom || 'Sans nom'}</th>)}</tr></thead>
            <tbody>{([['Prix', 'prix'], ['Performance', 'performance'], ['Forces', 'forces'], ['Limites', 'limites'], ['Adoption', 'adoption'], ['Source', 'source']] as const).map(([n, k]) => (
              <tr key={k}><th scope="row">{n}</th>{p.concurrents.map((c) => <td key={c.id} className={c[k] ? '' : 'sc-vide'}>{c[k] || A_RENSEIGNER}</td>)}</tr>
            ))}</tbody>
          </table></div>
        </Bloc>
      )}
      <Bloc titre="La taille du marché" intro="On part du bas : combien de clients, et combien chacun paierait par an. C’est votre estimation, pas une statistique officielle.">
        <Grille>
          <Nombre l="Clients qui ont ce problème" v={p.marche.clientsTotal} ch={(clientsTotal) => M({ clientsTotal })} />
          <Nombre l="Clients que vous pouvez atteindre" v={p.marche.clientsAccessibles} ch={(clientsAccessibles) => M({ clientsAccessibles })} aide="Par la langue, le pays, le réseau commercial." />
          <Nombre l="Part visée parmi ceux-ci" unite="%" max={100} v={p.marche.partVisee} ch={(partVisee) => M({ partVisee })} />
          <Nombre l="Revenu par client et par an" unite="€" v={p.marche.revenuAnnuel} ch={(revenuAnnuel) => M({ revenuAnnuel })} />
          <Texte l="Source" v={p.marche.source} ch={(source) => M({ source })} /><Texte type="date" l="Source consultée le" v={p.marche.consulte} ch={(consulte) => M({ consulte })} />
        </Grille>
        <Zone large lignes={2} l="Vos hypothèses de calcul" v={p.marche.hypotheses} ch={(hypotheses) => M({ hypotheses })} />
        {p.marche.clientsTotal !== null && p.marche.clientsAccessibles !== null && p.marche.clientsAccessibles > p.marche.clientsTotal && <Avis ton="attention">Vous comptez plus de clients accessibles que de clients au total.</Avis>}
        <ul className="ate-marche">
          {([['Marché total', t.total, 'tous les clients × revenu annuel'], ['Marché accessible', t.accessible, 'clients atteignables × revenu annuel'], ['Marché visé', t.vise, `part visée du marché accessible${t.clientsVises !== null ? `, soit ${nombre(t.clientsVises)} clients` : ''}`]] as const).map(([n, v, f]) => (
            <li key={n}><span>{n}</span><i style={{ width: v !== null && max ? `${Math.max(1, Math.min(100, (v / max) * 100))}%` : 0 }} /><b className={v === null ? 'sc-vide' : ''}>{v === null ? A_RENSEIGNER : `${euros(v)} par an`}</b><small>{f}</small></li>
          ))}
        </ul>
      </Bloc>
      <Bloc titre="Organisations à suivre" intro={<>Clients possibles, partenaires, fournisseurs. Pour vérifier une entreprise française, cherchez-la dans <Lien url={SOURCES.annuaire.url}>l’Annuaire des Entreprises</Lien>, puis notez-la ici.</>}>
        <Fiches items={p.organisations} cle={(d) => d.organisations} creer={neuf.organisation} nom="cette organisation" ajout="Ajouter une organisation" vide="Aucune organisation notée."
          titre={(o) => titreOu(o.nom, 'Organisation sans nom')} dit={(o) => o.role}
          champs={(o, U) => (
            <>
              <Grille><Texte l="Nom" v={o.nom} ch={(nom) => U({ nom })} /><Texte l="Rôle possible" v={o.role} ch={(role) => U({ role })} options={['Client possible', 'Partenaire industriel', 'Fournisseur', 'Concurrent', 'Structure d’accompagnement']} />
                <Texte type="url" l="Adresse du site" v={o.lien} ch={(lien) => U({ lien })} ph="https://" /></Grille>
              {lienSur(o.lien) && <p><Lien url={lienSur(o.lien)}>Ouvrir le site</Lien></p>}
              <Zone large lignes={2} l="Notes" v={o.note} ch={(note) => U({ note })} />
            </>
          )} />
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 4. Entretiens                                                        */
/* ================================================================== */

export function Clients() {
  const { p, maj } = useAtelier();
  const seg = Object.fromEntries(p.segments.map((s) => [s.id, s.nom || 'Segment sans nom']));
  const compte = (id: string, effet: string) => p.entretiens.filter((e) => e.liens.some((l) => l.hypothese === id && l.effet === effet)).length;
  return (
    <>
      <Bloc titre="Vos hypothèses" intro="Ce que vous croyez vrai, et qu’un client peut confirmer ou contredire. Une idée par hypothèse.">
        <Fiches items={p.hypotheses} cle={(d) => d.hypotheses} creer={neuf.hypothese} nom="cette hypothèse" ajout="Ajouter une hypothèse" vide="Aucune hypothèse. Exemple : « Un laboratoire perd plus d’une journée avant chaque audit. »"
          titre={(h) => titreOu(h.enonce, 'Hypothèse sans énoncé')} dit={(h) => STATUTS_HYPOTHESE[h.statut]}
          champs={(h, U) => (
            <>
              <Zone large lignes={2} l="Hypothèse" v={h.enonce} ch={(enonce) => U({ enonce })} />
              <Grille><Choix l="Segment concerné" v={h.segment} ch={(segment) => U({ segment })} options={seg} vide="Aucun en particulier" /><Choix l="État" v={h.statut} ch={(statut) => U({ statut })} options={STATUTS_HYPOTHESE} aide="C’est vous qui le changez : l’outil ne conclut pas à votre place." /></Grille>
              <p className="ate-note">Entretiens qui la soutiennent : {compte(h.id, 'soutient')}. Qui la contredisent : {compte(h.id, 'contredit')}.</p>
            </>
          )} />
      </Bloc>
      <Bloc titre="Vos entretiens" intro={`${pluriel(p.entretiens.length, 'entretien enregistré', 'entretiens enregistrés')}. Leur nombre ne suffit pas à valider un marché : regardez ce qui revient, et ce qui contredit.`}>
        <Avis>N’écrivez que ce qui vous sera utile. Le nom de la personne n’est pas demandé. Une fonction, « responsable qualité », suffit.</Avis>
        <Fiches items={p.entretiens} cle={(d) => d.entretiens} creer={() => ({ ...neuf.entretien(), date: new Date().toISOString().slice(0, 10) })} nom="cet entretien" ajout="Ajouter un entretien" vide="Aucun entretien enregistré."
          titre={(e) => [e.fonction, e.organisation].filter(Boolean).join(', ') || 'Entretien sans titre'} dit={(e) => dateCourte(e.date)}
          champs={(e, U) => (
            <>
              <Grille>
                <Texte l="Fonction de la personne" v={e.fonction} ch={(fonction) => U({ fonction })} /><Texte l="Organisation (facultatif)" v={e.organisation} ch={(organisation) => U({ organisation })} />
                <Texte type="date" l="Date" v={e.date} ch={(date) => U({ date })} /><Choix l="Segment" v={e.segment} ch={(segment) => U({ segment })} options={seg} vide="Choisir" />
              </Grille>
              <Zone large lignes={2} l="Questions posées" v={e.questions} ch={(questions) => U({ questions })} /><Zone large l="Ce que la personne a dit ou montré" v={e.observations} ch={(observations) => U({ observations })} />
              <Grille><Zone lignes={2} l="Ce qui confirme vos idées" v={e.confirme} ch={(confirme) => U({ confirme })} /><Zone lignes={2} l="Ce qui les contredit" v={e.infirme} ch={(infirme) => U({ infirme })} /></Grille>
              {p.hypotheses.length > 0 && <fieldset className="ate-liens"><legend>Effet sur vos hypothèses</legend>
                {p.hypotheses.map((h) => { const l = e.liens.find((x) => x.hypothese === h.id); return (
                  <Choix key={h.id} large l={h.enonce || 'Hypothèse sans énoncé'} v={l?.effet ?? ''} vide="Pas abordée" options={{ soutient: 'Soutient', contredit: 'Contredit', neutre: 'Ne tranche pas' }}
                    ch={(effet) => U({ liens: [...e.liens.filter((x) => x.hypothese !== h.id), ...((effet as string) ? [{ hypothese: h.id, effet }] : [])] })} />); })}
              </fieldset>}
              <Texte large l="Suite à donner" v={e.suite} ch={(suite) => U({ suite })} />
            </>
          )} />
      </Bloc>
      <Bloc titre="Votre guide d’entretien" intro="Faites raconter le passé plutôt qu’imaginer l’avenir : « la dernière fois » apprend plus que « achèteriez-vous ? ».">
        <ol className="ate-guide">
          {p.guide.map((q, i) => <li key={i}><Texte large l={`Question ${i + 1}`} v={q} ch={(v) => maj((d) => { d.guide[i] = v; })} /><button type="button" className="ate-suppr" aria-label={`Supprimer la question ${i + 1}`} onClick={() => maj((d) => { d.guide.splice(i, 1); })}>Supprimer</button></li>)}
        </ol>
        <button type="button" className="ate-ajout" onClick={() => maj((d) => { d.guide.push(''); })}>+ Ajouter une question</button>
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 5. Propriété intellectuelle · 6. Voies                               */
/* ================================================================== */

export function Pi() {
  const { p, maj } = useAtelier();
  const alertes = alertesPI(p);
  return (
    <>
      {alertes.length > 0 && <Bloc titre="Points d’attention">{alertes.map((a) => <Avis key={a.texte} ton={a.ton}>{a.texte}</Avis>)}<p className="ate-note">Ces points viennent de vos réponses. Ils ne remplacent pas l’avis de votre établissement ou d’un conseil en propriété industrielle.</p></Bloc>}
      <Bloc titre="Huit questions pour faire le point">
        <Grille>{QUESTIONS_PI.map((x) => <Reponses key={x.cle} l={x.q} aide={x.aide} v={p.pi[x.cle]} ch={(v) => maj((d) => { d.pi[x.cle] = v; })} options={ON} />)}</Grille>
        {p.pi.publication === 'oui' && <Texte type="date" l="Date prévue de la publication" v={p.pi.datePublication} ch={(v) => maj((d) => { d.pi.datePublication = v; })} />}
        <Zone large lignes={2} l="Notes" v={p.pi.notes} ch={(v) => maj((d) => { d.pi.notes = v; })} aide="N’écrivez pas le contenu de l’invention." />
      </Bloc>
      <Bloc titre="Six mots à connaître"><dl className="ate-notions">{NOTIONS_PI.map((n) => <div key={n.nom}><dt>{n.nom}</dt><dd>{n.texte}</dd></div>)}</dl></Bloc>
    </>
  );
}

export function Voies() {
  const { p, maj } = useAtelier();
  const [vues, setVues] = useState<Voie[]>(['startup', 'licence']);
  const bascule = (v: Voie) => setVues((x) => (x.includes(v) ? x.filter((y) => y !== v) : VOIES.map((f) => f.cle).filter((k) => k === v || x.includes(k)).slice(0, 5)));
  const L: [string, 'conditions' | 'avantages' | 'contraintes' | 'questions' | 'interlocuteurs' | 'actions'][] = [['Il faut', 'conditions'], ['Avantages', 'avantages'], ['Contraintes', 'contraintes'], ['Questions à régler', 'questions'], ['À qui parler', 'interlocuteurs'], ['Pour commencer', 'actions']];
  const choisies = VOIES.filter((v) => vues.includes(v.cle));
  return (
    <>
      <Bloc titre="Cinq voies possibles" intro="Aucune n’est meilleure en soi. Cochez celles que vous voulez comparer.">
        <ul className="ate-voies">{VOIES.map((v) => (
          <li key={v.cle} className={p.voie === v.cle ? 'est-choisie' : ''}>
            <Case l={<b>{v.nom}</b>} v={vues.includes(v.cle)} ch={() => bascule(v.cle)} /><p>{v.resume}</p>
            <button type="button" className={`ate-btn${p.voie === v.cle ? ' ate-btn--fort' : ''}`} aria-pressed={p.voie === v.cle} onClick={() => maj((d) => { d.voie = d.voie === v.cle ? '' : v.cle; })}>{p.voie === v.cle ? 'Voie retenue pour l’instant' : 'Retenir cette voie'}</button>
          </li>
        ))}</ul>
      </Bloc>
      {choisies.length > 0 && <Bloc titre="Comparaison" intro="La dernière ligne garde vos notes, même si vous changez de voie.">
        <div className="ate-defile"><table className="ate-table ate-table--voies">
          <thead><tr><th scope="col">Critère</th>{choisies.map((v) => <th key={v.cle} scope="col">{v.nom}</th>)}</tr></thead>
          <tbody>
            {L.map(([n, k]) => <tr key={k}><th scope="row">{n}</th>{choisies.map((v) => <td key={v.cle}><ul>{v[k].map((x) => <li key={x}>{x}</li>)}</ul></td>)}</tr>)}
            <tr><th scope="row">Vos notes</th>{choisies.map((v) => <td key={v.cle}><textarea rows={4} aria-label={`Vos notes sur : ${v.nom}`} value={p.notesVoies[v.cle] ?? ''} maxLength={2000} onChange={(e) => maj((d) => { d.notesVoies[v.cle] = e.target.value; })} /></td>)}</tr>
          </tbody>
        </table></div>
        <p className="ate-note">Repères généraux rédigés par LaValorisation.com. Votre établissement peut avoir ses propres règles : demandez-lui, surtout si vous êtes agent public.</p>
      </Bloc>}
    </>
  );
}

/* ================================================================== */
/* 7. Équipe et capital                                                 */
/* ================================================================== */

export function Equipe() {
  const { p, maj } = useAtelier();
  const { sans } = useSimulation(p);
  const cap = verifierCapital(p.equipe, p.capital.complet);
  const dil = diluer(p.equipe, p.capital.valorisation, p.capital.investissement);
  const prevus = p.equipe.filter((m) => m.statut === 'prevu');
  const besoins = besoinsEquipe(p);
  return (
    <>
      <Bloc titre="Les personnes et les postes" intro="Un nom de code suffit. Ajoutez aussi les rôles que personne ne tient encore.">
        <Fiches items={p.equipe} cle={(d) => d.equipe} creer={neuf.membre} nom="cette personne ou ce poste" ajout="Ajouter une personne ou un poste" vide="Aucune personne. Commencez par vous."
          titre={(m) => [m.role, m.nom].filter(Boolean).join(' · ') || 'Poste sans nom'} dit={(m) => `${STATUTS_MEMBRE[m.statut]}${m.statut === 'prevu' ? ` en ${moisLong(dateDuMois(p.finance.debut, m.debut))}` : ''}`}
          champs={(m, U) => (
            <Grille>
              <Texte l="Rôle" v={m.role} ch={(role) => U({ role })} options={ROLES} /><Texte l="Nom ou pseudonyme" v={m.nom} ch={(nom) => U({ nom })} />
              <Choix l="Situation" v={m.statut} ch={(statut) => U({ statut })} options={STATUTS_MEMBRE} /><Texte l="Compétences" v={m.competences} ch={(competences) => U({ competences })} />
              {m.statut !== 'a-pourvoir' && <>
                <Mois l={m.statut === 'present' ? 'Payé par l’entreprise à partir du' : 'Arrivée'} v={m.debut} ch={(debut) => U({ debut })} />
                <Nombre l="Temps de travail" unite="%" max={100} v={m.temps} ch={(t) => U({ temps: t ?? 100 })} />
                <Nombre l="Coût mensuel pour l’entreprise" unite="€" v={m.cout} ch={(cout) => U({ cout })} aide="Salaire et cotisations, pour le temps indiqué. 0 si la personne n’est pas payée." />
              </>}
              <Nombre l="Part du capital" unite="%" max={100} v={m.part} ch={(part) => U({ part })} />
              <Choix l="Responsable" v={m.responsable} ch={(responsable) => U({ responsable })} vide="Aucun" options={Object.fromEntries(p.equipe.filter((x) => x.id !== m.id).map((x) => [x.id, [x.role, x.nom].filter(Boolean).join(' · ') || 'Sans nom']))} />
            </Grille>
          )} />
      </Bloc>
      {p.equipe.length > 0 && <Bloc titre="Organigramme"><Organigramme p={p} /></Bloc>}
      {prevus.length > 0 && <Bloc titre="Déplacer les recrutements" intro="Faites glisser une arrivée : la trésorerie est recalculée aussitôt.">
        {prevus.map((m) => <label key={m.id} className="ch ch--curseur"><span>{m.role || m.nom || 'Poste'}</span><output>{moisLong(dateDuMois(p.finance.debut, m.debut))}</output>
          <input type="range" aria-label={`Mois d’arrivée : ${m.role || m.nom || 'poste'}`} min={1} max={36} value={m.debut} aria-valuetext={moisLong(dateDuMois(p.finance.debut, m.debut))} onChange={(e) => maj((d) => { d.equipe.find((x) => x.id === m.id)!.debut = Number(e.target.value); })} /></label>)}
        <ul className="ate-chiffres" aria-live="polite">
          <li><b>{euros(sans.totalEquipe)}</b><span>coût de l’équipe sur 36 mois</span></li>
          <li><b>{sans.rupture === null ? 'Aucun' : moisLong(dateDuMois(p.finance.debut, sans.rupture))}</b><span>premier mois à trésorerie négative</span></li>
          <li><b>{euros(sans.minimum)}</b><span>trésorerie la plus basse</span></li>
        </ul>
      </Bloc>}
      <Bloc titre="Les rôles à couvrir" intro="Déduits de votre projet.">
        <ul className="ate-roles">{besoins.map((b) => <li key={b.role} className={b.couverte ? 'est-couvert' : ''}><b>{b.role}</b><span>{b.couverte ? 'Couvert' : 'Personne pour l’instant'}</span><small>{b.pourquoi}</small></li>)}</ul>
      </Bloc>
      <Bloc titre="Répartition du capital" intro="Une hypothèse de travail. Faites relire tout accord entre associés par un avocat.">
        <Case l="La répartition est complète (elle doit faire 100 %)" v={p.capital.complet} ch={(v) => maj((d) => { d.capital.complet = v; })} />
        <Avis ton={cap.etat === 'depasse' || cap.etat === 'incomplet' ? 'attention' : 'info'}>{cap.message}</Avis>
        <Grille>
          <Nombre l="Valeur de l’entreprise avant l’investissement" unite="€" v={p.capital.valorisation} ch={(v) => maj((d) => { d.capital.valorisation = v; })} aide="Elle se négocie. Mettez un chiffre d’essai." />
          <Nombre l="Montant apporté par l’investisseur" unite="€" v={p.capital.investissement} ch={(v) => maj((d) => { d.capital.investissement = v; })} />
        </Grille>
        {cap.etat !== 'vide' && <div className="ate-defile"><table className="ate-table ate-table--nb">
          <thead><tr><th scope="col">Personne</th><th scope="col">Aujourd’hui</th>{dil && <th scope="col">Après l’investissement</th>}</tr></thead>
          <tbody>{p.equipe.filter((m) => m.part !== null).map((m) => <tr key={m.id}><th scope="row">{m.nom || m.role || 'Sans nom'}</th><td>{pourcent(m.part!, 2)}</td>{dil && <td>{pourcent(dil.parts.find((x) => x.id === m.id)!.apres, 2)}</td>}</tr>)}
            {dil && <tr><th scope="row">Investisseur</th><td>{pourcent(0)}</td><td>{pourcent(dil.partInvestisseur, 2)}</td></tr>}</tbody>
        </table></div>}
        {dil && <p className="ate-note">Part de l’investisseur = apport ÷ (valeur avant + apport). Le calcul suppose des actions nouvelles, toutes du même type.</p>}
      </Bloc>
    </>
  );
}

/* ================================================================== */
/* 8. Modèle économique                                                 */
/* ================================================================== */

export function FichesRevenus() {
  const { p } = useAtelier();
  return (
    <Fiches items={p.finance.revenus} cle={(d) => d.finance.revenus} creer={neuf.revenu} nom="ce revenu" ajout="Ajouter une source de revenus" vide="Aucune source de revenus."
      titre={(r) => titreOu(r.libelle, 'Revenu sans nom')} dit={(r) => `${MODELES_REVENU[r.modele].nom}, dès ${moisLong(dateDuMois(p.finance.debut, r.debut))}`}
      champs={(r, U) => {
        const m = MODELES_REVENU[r.modele];
        const v12 = Array.from({ length: 12 }, (_, i) => ventes(r, r.debut + i).montant).reduce((a, b) => a + b, 0);
        return (
          <>
            <Grille>
              <Texte l="Nom" v={r.libelle} ch={(libelle) => U({ libelle })} />
              <Choix l="Façon de gagner de l’argent" v={r.modele} ch={(modele) => U({ modele, evolution: modele === 'usage' || modele === 'redevance' ? 'pct' : 'unites' })} options={Object.fromEntries(Object.entries(MODELES_REVENU).map(([k, x]) => [k, x.nom]))} />
              <Mois l="Première facture" v={r.debut} ch={(debut) => U({ debut })} />
              {r.modele !== 'redevance' ? <Nombre l={m.prix} unite="€" v={r.prix} ch={(prix) => U({ prix })} /> : <Nombre l="Taux de redevance" unite="%" max={100} v={r.taux} ch={(taux) => U({ taux })} />}
              {r.modele === 'hybride' && <Nombre l="Mise en service, par nouveau client" unite="€" v={r.prixEntree} ch={(prixEntree) => U({ prixEntree })} />}
              <Nombre l={m.volume} v={r.volume} ch={(volume) => U({ volume })} />
              <Choix l="Évolution" v={r.evolution} ch={(evolution) => U({ evolution })} options={{ unites: `Un nombre fixe en plus chaque mois (${m.unite})`, pct: 'Un pourcentage en plus chaque mois' }} />
              <Nombre l="En plus chaque mois" unite={r.evolution === 'pct' ? '%' : ''} min={-100} v={r.croissance} ch={(croissance) => U({ croissance })} />
              {r.modele !== 'redevance' && <Nombre l={r.modele === 'abonnement' || r.modele === 'hybride' ? 'Coût mensuel pour servir un client' : 'Coût pour produire une unité'} unite="€" v={r.coutUnitaire} ch={(coutUnitaire) => U({ coutUnitaire })} aide="Sans lui, le seuil de rentabilité ne peut pas être calculé." />}
              <Nombre l="Délai de paiement du client" unite="mois" max={12} v={r.delai} ch={(x) => U({ delai: Math.round(x ?? 0) })} />
            </Grille>
            <p className="ate-calcul"><b>{m.formule}</b><br />Sur les douze premiers mois de vente : {euros(v12)} facturés.</p>
          </>
        );
      }} />
  );
}

export function Modele() {
  const { p, maj } = useAtelier();
  return (
    <>
      <Bloc titre="Comment l’entreprise gagne de l’argent" intro="Vos prix et vos volumes alimentent directement la simulation financière."><FichesRevenus /></Bloc>
      <Bloc titre="Votre canevas" intro="Une idée par ligne. Un bloc laissé vide reprend vos segments et vos revenus quand ils existent.">
        <Grille>
          {BLOCS_CANEVAS.map((b) => <Zone key={b} l={BLOCS[b].nom} aide={BLOCS[b].aide} lignes={3} v={p.canevas[b].join('\n')} ch={(v) => maj((d) => { d.canevas[b] = v ? v.split('\n').slice(0, 12) : []; })} />)}
        </Grille>
      </Bloc>
      <Bloc titre="Vue d’ensemble"><Canevas p={p} /></Bloc>
    </>
  );
}

