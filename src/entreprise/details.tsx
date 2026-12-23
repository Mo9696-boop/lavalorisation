/**
 * Les questions « pour aller plus loin » d'une étape : facultatives, une par écran,
 * et le plus souvent une réponse à cliquer. Chacune remplit une partie des documents.
 */
import { useState, type ReactNode } from 'react';
import { neuf, type Projet, type Segment, type Voie } from './modele.ts';
import { entreeDe, simuler, tailleMarche } from './finance.ts';
import { aidesPour } from './donnees.ts';
import { propositionACompleter } from './documents.ts';
import { horsRecherche } from './nature.ts';
import { PORTEURS, QUESTIONS_PI, QUESTIONS_PI_SIMPLES, ROLES, STATUTS_FINANCEMENT, STATUTS_MEMBRE, TYPES_FINANCEMENT, TYPES_RESULTAT, VOIES } from './reference.ts';
import { assurerSegment, dePuces, enPuces, etapes, poserLimites, richesse, titreQuestion, type ClePlus } from './parcours.ts';
import { Choix, Fiches, Grille, Mois, Nombre, ON, Reponses, Texte, titreOu, useAtelier, Zone } from './champs.tsx';
import { Aussitot, Cartes, DejaDetaille, Resultat } from './guide-outils.tsx';
import { dateCourte, euros, pluriel } from './format.ts';

/** Des réponses à cliquer, plusieurs à la fois, et une case pour écrire la sienne. */
function Puces({ l, v, ch, options, seule = false }: { l: string; v: string[]; ch: (v: string[]) => void; options: string[]; seule?: boolean }) {
  const [autre, setAutre] = useState('');
  /* La réponse écrite est gardée à chaque lettre ; `base` : les réponses d'avant, tant qu'on écrit. */
  const [base, setBase] = useState<string[] | null>(null);
  const pareil = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
  const mises = v.filter((x) => x.trim());
  const liste = [...options, ...mises.filter((x) => !options.some((o) => pareil(o, x)) && !(base && pareil(x, autre.trim())))];
  const finir = () => { setAutre(''); setBase(null); };
  const basculer = (x: string) => { finir(); ch(mises.some((y) => pareil(x, y)) ? mises.filter((y) => !pareil(x, y)) : seule ? [x] : [...mises, x]); };
  const ecrire = (texte: string) => { const b = base ?? mises; const t = texte.trim(); setBase(b); setAutre(texte); ch(!t || b.some((y) => pareil(t, y)) ? b : seule ? [t] : [...b, t]); };
  return (
    <fieldset className="puces">
      <legend>{l}</legend>
      <div>{liste.map((x) => { const oui = mises.some((y) => pareil(x, y)); return <button key={x} type="button" aria-pressed={oui} onClick={() => basculer(x)}>{x}</button>; })}</div>
      <label><span>Autre réponse</span>
        <input type="text" value={autre} maxLength={120} onChange={(e) => ecrire(e.target.value)} onBlur={finir} onKeyDown={(e) => { if (e.key === 'Enter' && autre.trim()) { e.preventDefault(); finir(); } }} />
      </label>
    </fieldset>
  );
}

const RISQUES: [string, Projet['risques'][number]['domaine']][] = [
  ['Un retard technique', 'technologie'], ['Un financement refusé', 'financement'], ['Un client important qui se retire', 'marche'],
  ['Un recrutement difficile', 'equipe'], ['Un concurrent plus rapide', 'marche'], ['Une autorisation qui tarde', 'creation'],
];

export function CorpsPlus({ q }: { q: ClePlus }): ReactNode {
  const { p, maj, donnees, aller, garder } = useAtelier();
  const s: Partial<Segment> = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0] ?? {};
  const S = (patch: Partial<Segment>) => maj((d) => { Object.assign(assurerSegment(d), patch); });
  const R = (patch: Partial<Projet['resultat']>) => maj((d) => { Object.assign(d.resultat, patch); });
  const M = (patch: Partial<Projet['marche']>) => maj((d) => { Object.assign(d.marche, patch); });
  const hors = horsRecherche(p);
  const pi = (cles: string[]) => cles.map((c) => (hors ? QUESTIONS_PI_SIMPLES : QUESTIONS_PI).find((x) => x.cle === c)!).map((x) => <Reponses key={x.cle} l={x.q} aide={x.aide} v={p.pi[x.cle]} ch={(v) => maj((d) => { d.pi[x.cle] = v; })} options={ON} />);
  switch (q) {
    case 'vendre':
      return <Zone large lignes={3} l="Ce que le client reçoit" v={p.resultat.solution} ch={(solution) => R({ solution })} ph={p.nature === 'recherche' ? 'Un capteur posé dans le sol, et un tableau de suivi.' : 'Une application sur téléphone, et un tableau de suivi pour le responsable.'} />;
    case 'forme': {
      const av: ['oui' | 'en-cours' | 'non', string][] = [['oui', 'Oui'], ['en-cours', 'En cours'], ['non', 'Pas encore']];
      return <>
        <Puces seule l="C’est un ou une…" v={p.resultat.type ? [p.resultat.type] : []} ch={(v) => R({ type: v[0] ?? '' })} options={TYPES_RESULTAT.filter((x) => x !== 'Autre')} />
        {!hors && <Reponses l="Avez-vous une preuve de concept ?" aide="Un premier essai qui montre que le principe marche." v={p.resultat.preuveConcept} ch={(preuveConcept) => R({ preuveConcept })} options={av} />}
        <Reponses l={hors ? 'Avez-vous une première version ?' : 'Avez-vous un prototype ?'} v={p.resultat.prototype} ch={(prototype) => R({ prototype })} options={av} />
      </>;
    }
    case 'prouve':
      return <Zone large lignes={3} l="Ce qui est déjà vérifié" v={p.resultat.demontre} ch={(demontre) => R({ demontre })} ph={hors ? 'Deux hôtels ont essayé la première version pendant un mois.' : 'La mesure a été comparée à une méthode de référence sur vingt échantillons.'} />;
    case 'incertain':
      return <Zone large lignes={3} l="Ce qui reste à vérifier" v={p.resultat.incertitudes} ch={(incertitudes) => R({ incertitudes })} ph={hors ? 'Les équipes s’en serviront-elles tous les jours ?' : 'La mesure reste-t-elle fiable après six mois ?'} />;
    case 'entreprise':
      return <><Texte l="Nom de l’entreprise" v={p.nomEntreprise} ch={(v) => maj((d) => { d.nomEntreprise = v; })} aide="Laissez vide si vous n’en avez pas encore." max={120} />
        <Reponses l="Est-elle déjà créée ?" v={p.entrepriseCreee} ch={(v) => maj((d) => { d.entrepriseCreee = v; })} options={ON.slice(0, 2)} /></>;

    case 'moment':
      return <><Puces seule l="À quelle fréquence ?" v={s.frequence ? [s.frequence] : []} ch={(v) => S({ frequence: v[0] ?? '' })} options={['Plusieurs fois par jour', 'Tous les jours', 'Chaque semaine', 'Chaque mois', 'Quelques fois par an']} />
        <Texte l="Dans quelle situation ?" v={s.situation ?? ''} ch={(situation) => S({ situation })} ph="Au changement d’équipe, le matin" /></>;
    case 'limites':
      return <Puces l={p.concurrents.length === 1 && p.concurrents[0].nom ? `Avec « ${p.concurrents[0].nom} », c’est…` : 'Leur façon de faire est…'} v={enPuces(s.limites ?? '')} ch={(v) => maj((d) => poserLimites(d, dePuces(v)))} options={['Trop lent', 'Trop cher', 'Trop compliqué', 'Source d’erreurs', 'Pas assez précis', 'Difficile à partager']} />;
    case 'consequence':
      return <Puces l="Sans solution, il y a…" v={enPuces(s.consequence ?? '')} ch={(v) => S({ consequence: dePuces(v) })} options={['Du temps perdu', 'De l’argent perdu', 'Des erreurs', 'Des clients mécontents', 'Des décisions tardives', 'Un risque pour la sécurité']} />;
    case 'promesse': {
      const V = (k: 'benefice' | 'approche' | 'preuve') => (v: string) => maj((d) => { d.proposition[k] = v; });
      return <><Texte l="Notre solution permet…" v={p.proposition.benefice} ch={V('benefice')} ph="de retrouver une mesure en une recherche" /><Texte l="grâce à…" v={p.proposition.approche} ch={V('approche')} ph="un suivi partagé par toute l’équipe" />
        <Texte l="Notre preuve (facultatif)" v={p.proposition.preuve} ch={V('preuve')} ph="un essai dans deux établissements" />
        {(p.proposition.benefice || p.proposition.approche) && <Aussitot><p>{propositionACompleter(p)}</p></Aussitot>}</>;
    }
    case 'decide':
      return <Grille><Texte l="La personne qui s’en sert" v={s.utilisateur ?? ''} ch={(utilisateur) => S({ utilisateur })} ph="Le technicien" /><Texte l="Celle qui paie" v={s.acheteur ?? ''} ch={(acheteur) => S({ acheteur })} ph="Le service achats" /><Texte l="Celle qui décide" v={s.decideur ?? ''} ch={(decideur) => S({ decideur })} ph="La direction" /></Grille>;
    case 'autres':
      return <Fiches items={p.concurrents} cle={(d) => d.concurrents} creer={neuf.concurrent} nom="cette solution" ajout="Ajouter une solution" vide="Ajoutez un produit, un prestataire ou une habitude."
        titre={(c) => titreOu(c.nom, 'Solution sans nom')} dit={(c) => c.prix} champs={(c, U) => <Grille><Texte l="Nom" v={c.nom} ch={(nom) => U({ nom })} /><Texte l="Prix" v={c.prix} ch={(prix) => U({ prix })} ph="Gratuit, ou 40 € par mois" /><Texte l="Ce qu’elle fait bien" v={c.forces} ch={(forces) => U({ forces })} /><Texte l="Ce qu’elle fait mal" v={c.limites} ch={(limites) => U({ limites })} /></Grille>} />;
    case 'taille': {
      const t = tailleMarche(p);
      return <><Grille>
        <Nombre l="Clients qui ont ce problème" v={p.marche.clientsTotal} ch={(clientsTotal) => M({ clientsTotal })} /><Nombre l="Ceux que vous pouvez atteindre" v={p.marche.clientsAccessibles} ch={(clientsAccessibles) => M({ clientsAccessibles })} />
        <Nombre l="Ce que chacun paierait par an" unite="€" v={p.marche.revenuAnnuel} ch={(revenuAnnuel) => M({ revenuAnnuel })} /><Nombre l="Part que vous visez" unite="%" max={100} v={p.marche.partVisee} ch={(partVisee) => M({ partVisee })} />
      </Grille><Texte l="D’où viennent ces nombres ?" v={p.marche.source} ch={(source) => M({ source })} ph="Un annuaire professionnel, une fédération, mon estimation" />
        {t.accessible !== null && <Aussitot><p>Les clients que vous pouvez atteindre représentent <b>{euros(t.accessible)}</b> par an.{t.vise !== null && <> Vous en visez <b>{euros(t.vise)}</b>.</>} C’est votre estimation.</p></Aussitot>}</>;
    }
    case 'terrain':
      return <Fiches items={p.entretiens} cle={(d) => d.entretiens} creer={() => ({ ...neuf.entretien(), segment: s.id ?? '', date: new Date().toISOString().slice(0, 10) })} nom="cet échange" ajout="Ajouter un échange" vide="Un seul échange suffit pour commencer."
        titre={(e) => [e.fonction, e.organisation].filter(Boolean).join(', ') || 'Échange sans titre'} dit={(e) => dateCourte(e.date)}
        champs={(e, U) => <><Grille><Texte l="Fonction de la personne" v={e.fonction} ch={(fonction) => U({ fonction })} aide="Son nom n’est pas utile." /><Texte type="date" l="Date" v={e.date} ch={(date) => U({ date })} /></Grille><Zone large lignes={3} l="Ce qu’elle vous a dit" v={e.observations} ch={(observations) => U({ observations })} /></>} />;

    case 'titres': return <>{pi(hors ? ['brevet', 'publication'] : ['brevet', 'declaration', 'plusieurs'])}</>;
    case 'accords': return <>{pi(['titulaire', 'licence', 'tiers'])}</>;
    case 'voie': return <Cartes legende="Votre voie" v={p.voie} ch={(v) => maj((d) => { d.voie = v as Voie; })} options={VOIES.map((v) => [v.cle, v.nom, v.resume])} />;
    case 'regles':
      return <><Reponses l="Votre activité est-elle réglementée ?" v={p.secteurReglemente} ch={(v) => maj((d) => { d.secteurReglemente = v; })} options={ON} />
        {p.secteurReglemente === 'oui' && <Aussitot><p>Vos documents le signaleront parmi les risques, avec la liste des autorisations à établir.</p></Aussitot>}</>;

    case 'canaux': return <Puces l="Je les trouverai par…" v={p.canevas.canaux} ch={(v) => maj((d) => { d.canevas.canaux = v; })} options={['Mon réseau', 'Le démarchage direct', 'Les salons et congrès', 'Un site internet', 'Les réseaux sociaux', 'Des revendeurs', 'Les appels d’offres', 'Le bouche-à-oreille']} />;
    case 'cout': {
      const r = p.finance.revenus[0];
      if (p.finance.revenus.length !== 1) return <DejaDetaille module="modele" bouton="Modifier les ventes">Vous avez décrit plusieurs offres : leurs coûts se règlent une par une.</DejaDetaille>;
      return <><Grille>
        <Nombre l={r.modele === 'abonnement' || r.modele === 'hybride' ? 'Coût d’un client, par mois' : 'Coût d’une vente'} unite="€" v={r.coutUnitaire} ch={(v) => maj((d) => { d.finance.revenus[0].coutUnitaire = v; })} aide="Matières, hébergement, livraison. Sans les salaires. 0 s’il n’y en a pas." />
        <Nombre l="Mois avant d’être payé" max={12} v={r.delai} ch={(v) => maj((d) => { d.finance.revenus[0].delai = Math.round(v ?? 0); })} aide="Entre la facture et l’argent reçu." />
      </Grille>{p.finance.tresorerieInitiale !== null && <Resultat />}</>;
    }
    case 'partenaires': return <Puces l="J’ai besoin de…" v={p.canevas.partenaires} ch={(v) => maj((d) => { d.canevas.partenaires = v; })} options={['Un fournisseur', 'Un sous-traitant', 'Un distributeur', 'Un client pilote', 'Un laboratoire', 'Un incubateur', 'Une fédération professionnelle']} />;
    case 'moyens': return <>
      <Puces l="Ce que vous ferez vous-même" v={p.canevas.activites} ch={(v) => maj((d) => { d.canevas.activites = v; })} options={['Développer le produit', 'Fabriquer', 'Vendre', 'Installer chez le client', 'Former les clients', 'Assurer le suivi']} />
      <Puces l="Ce qu’il vous faut pour le faire" v={p.canevas.ressources} ch={(v) => maj((d) => { d.canevas.ressources = v; })} options={['Une équipe', 'Un local', 'Des machines', 'Un logiciel', 'Des données', 'Un droit d’exploitation']} /></>;

    case 'equipe': return <>
      {p.equipe[0]?.role === 'Équipe de départ' && <Aussitot><p>« Équipe de départ » porte le total des salaires que vous avez donné. Ouvrez cette fiche pour en faire la première personne, puis corrigez son montant avant d’en ajouter d’autres.</p></Aussitot>}
      <Fiches items={p.equipe} cle={(d) => d.equipe} creer={() => ({ ...neuf.membre(), statut: 'present' as const })} nom="cette personne" ajout="Ajouter une personne ou un poste" vide="Commencez par vous."
        titre={(m) => titreOu(m.role, 'Poste sans nom')} dit={(m) => STATUTS_MEMBRE[m.statut]}
        champs={(m, U) => <Grille><Texte l="Rôle" v={m.role} ch={(role) => U({ role })} options={ROLES} /><Choix l="Situation" v={m.statut} ch={(statut) => U({ statut })} options={STATUTS_MEMBRE} /><Texte l="Ce qu’elle sait faire" v={m.competences} ch={(competences) => U({ competences })} />
          {m.statut !== 'a-pourvoir' && <><Nombre l="Coût par mois, cotisations comprises" unite="€" v={m.cout} ch={(cout) => U({ cout })} aide="0 si elle n’est pas payée." /><Mois l="À partir de" v={m.debut} ch={(debut) => U({ debut })} /></>}</Grille>} /></>;
    case 'achats':
      return <Fiches items={p.finance.depenses.filter((x) => x.nature === 'ponctuelle')} cle={(d) => d.finance.depenses} creer={() => ({ ...neuf.depense(), nature: 'ponctuelle' as const })} nom="cet achat" ajout="Ajouter un achat" vide="Une machine, un dépôt de marque, un site internet."
        titre={(x) => titreOu(x.libelle, 'Achat sans nom')} dit={(x) => (x.montant === null ? '' : euros(x.montant))} champs={(x, U) => <Grille><Texte l="Quoi ?" v={x.libelle} ch={(libelle) => U({ libelle })} /><Nombre l="Montant" unite="€" v={x.montant} ch={(montant) => U({ montant })} /><Mois l="Quand ?" v={x.debut} ch={(debut) => U({ debut })} /></Grille>} />;
    case 'fonds': return <>
      <Fiches items={p.finance.financements} cle={(d) => d.finance.financements} creer={neuf.financement} nom="ce financement" ajout="Ajouter un financement" vide="Un apport, un prêt, une subvention, même seulement demandés."
        titre={(x) => titreOu(x.libelle, TYPES_FINANCEMENT[x.type])} dit={(x) => [x.montant === null ? '' : euros(x.montant), STATUTS_FINANCEMENT[x.statut]].filter(Boolean).join(' · ')}
        champs={(x, U) => <Grille><Texte l="Nom" v={x.libelle} ch={(libelle) => U({ libelle })} /><Choix l="Nature" v={x.type} ch={(type) => U({ type })} options={TYPES_FINANCEMENT} /><Nombre l="Montant" unite="€" v={x.montant} ch={(montant) => U({ montant })} /><Choix l="Où en est-il ?" v={x.statut} ch={(statut) => U({ statut })} options={STATUTS_FINANCEMENT} /><Mois l="Argent reçu en" v={x.mois} ch={(mois) => U({ mois })} /></Grille>} />
      {p.finance.financements.some((x) => x.montant) && <Resultat />}</>;
    case 'cherche': {
      const besoin = simuler(entreeDe(p), 'confirmes').besoin;
      return <>{besoin > 0 && <Aussitot><p>D’après vos chiffres, il vous manque <b>{euros(besoin)}</b> sur trois ans.</p></Aussitot>}
        <Grille><Nombre l="Montant que vous cherchez" unite="€" v={p.montantRecherche} ch={(v) => maj((d) => { d.montantRecherche = v; })} /><Nombre l="Somme à garder de côté" unite="€" v={p.finance.reserve} ch={(v) => maj((d) => { d.finance.reserve = v; })} aide="Pour les imprévus. Elle s’ajoute au montant calculé." /></Grille></>;
    }

    case 'situation':
      return <><Cartes legende="Votre situation" v={p.porteur} ch={(v) => maj((d) => { d.porteur = v; })} options={PORTEURS.map((x) => [x.cle, x.nom])} /><Texte l="Établissement ou laboratoire" v={p.etablissement} ch={(v) => maj((d) => { d.etablissement = v; })} /></>;
    case 'nouveaute':
      return <Reponses l="Développez-vous une technologie nouvelle ?" aide="Un procédé ou un calcul que personne ne propose encore. Assembler des outils existants n’en est pas une." v={p.rd} ch={(rd) => maj((d) => { d.rd = rd; })} options={ON.slice(0, 2)} />;
    case 'retenir': {
      const l = donnees ? aidesPour(donnees, p).slice(0, 6) : [];
      return <>{l.length > 0 ? <ul className="gui-garder">{l.map(({ d: x }) => { const g = p.ressources.some((y) => y.url === x.page); return (
        <li key={x.id}><div><b>{x.nom}</b><span>{x.operateur}</span></div><button type="button" className="ate-btn" aria-pressed={g} aria-label={`${g ? 'Gardée' : 'Garder'} : ${x.nom}`} onClick={() => (g ? maj((d) => { d.ressources = d.ressources.filter((y) => y.url !== x.page); }) : garder({ titre: x.nom, url: x.page, type: 'financement' }))}>{g ? 'Gardée' : 'Garder'}</button></li>); })}</ul> : <Aussitot><p>Donnez d’abord votre domaine et votre région : les aides s’afficheront ici.</p></Aussitot>}
        <button type="button" className="ate-lien" onClick={() => aller('aides')}>Voir toutes les aides et leurs conditions</button></>;
    }

    case 'jalons':
      return <Fiches items={p.taches.filter((t) => t.type === 'jalon')} cle={(d) => d.taches} creer={() => ({ ...neuf.tache(), type: 'jalon' as const, duree: 0, debut: new Date().toISOString().slice(0, 10) })} nom="cette date" ajout="Ajouter une date clé" vide="Un premier client, une démonstration, le dépôt d’un dossier."
        titre={(t) => titreOu(t.titre, 'Date sans titre')} dit={(t) => dateCourte(t.debut)} champs={(t, U) => <Grille><Texte l="Quoi ?" v={t.titre} ch={(titre) => U({ titre })} /><Texte type="date" l="Quand ?" v={t.debut} ch={(debut) => U({ debut })} /><Texte l="Comment saurez-vous que c’est réussi ?" v={t.preuve} ch={(preuve) => U({ preuve })} ph="Un contrat signé" /></Grille>} />;
    case 'risques': return <>
      <Puces l="Ce qui pourrait arriver" v={p.risques.map((r) => r.titre)} options={RISQUES.map(([t]) => t)} ch={(v) => maj((d) => {
        d.risques = d.risques.filter((r) => !r.titre.trim() || v.includes(r.titre));
        for (const titre of v) if (!d.risques.some((r) => r.titre === titre)) d.risques.push({ ...neuf.risque(), titre, domaine: RISQUES.find(([t]) => t === titre)?.[1] ?? 'autre' });
      })} />
      {p.risques.filter((r) => r.titre.trim()).map((r) => <Texte key={r.id} large l={`${r.titre} : que ferez-vous ?`} v={r.reponse} ch={(reponse) => maj((d) => { d.risques.find((x) => x.id === r.id)!.reponse = reponse; })} />)}</>;
  }
}

/** Ce que vos documents contiennent déjà, étape par étape, et ce qu'on peut encore y mettre. */
export function Richesse() {
  const { p, aller } = useAtelier();
  const t = richesse(p);
  return (
    <section className="gui-plus" aria-labelledby="richesse">
      <h3 id="richesse">Ce que contiennent vos documents</h3>
      <p>{pluriel(t.faits, 'réponse donnée', 'réponses données')} sur {t.total}. Chaque réponse ajoute une phrase, un chiffre ou une ligne de tableau.</p>
      <ul className="riche">{etapes(p).filter((e) => e.cle !== 'dossier').map((e) => {
        const l = [...e.questions, ...e.plus]; const n = e.faites + e.plusFaits; const k = l.findIndex((q) => !q.repondu(p));
        return <li key={e.cle}><b>{e.nom}</b><i className="ate-jauge"><i style={{ width: `${(n / l.length) * 100}%` }} /></i><span>{n} sur {l.length}</span>
          {k >= 0 ? <button type="button" className="ate-lien" onClick={() => aller('guide', `${e.cle}/${k + 1}`)}>{titreQuestion(l[k], p)}</button> : <span>Complet</span>}</li>;
      })}</ul>
    </section>
  );
}
