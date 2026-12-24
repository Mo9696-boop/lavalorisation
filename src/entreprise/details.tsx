/**
 * Les questions « pour aller plus loin » d'une étape : facultatives, une par écran,
 * et le plus souvent une réponse à cliquer. Chacune remplit une partie des documents.
 */
import type { ReactNode } from 'react';
import { neuf, type Projet, type Segment, type Voie } from './modele.ts';
import { entreeDe, simuler, tailleMarche } from './finance.ts';
import { aidesPour } from './donnees.ts';
import { propositionACompleter } from './documents.ts';
import { horsRecherche } from './nature.ts';
import { PORTEURS, QUESTIONS_PI, QUESTIONS_PI_SIMPLES, ROLES, STATUTS_FINANCEMENT, STATUTS_MEMBRE, TYPES_FINANCEMENT, VOIES } from './reference.ts';
import { assurerSegment, dePuces, enPuces, etapes, poserLimites, richesse, titreQuestion, type ClePlus } from './parcours.ts';
import { Choix, Curseur, Fiches, Grille, Mois, Nombre, ON, Plus, Reponses, Texte, titreOu, useAtelier, Zone } from './champs.tsx';
import { Aussitot, Cartes, DejaDetaille, Resultat } from './guide-outils.tsx';
import { Picto } from './dessins.tsx';
import { Amorces, Entonnoir, Insee, Puces, Questions, Rythme } from './riche.tsx';
import { ACHATS, ACTIVITES, BENEFICES, CANAUX, CONSEQUENCES, DOUTES, FONDS, FORMES, LIMITES, METIERS, MOYENS, PARTENAIRES, PREUVES, RECUS, RISQUES, RYTHMES } from './conseils.ts';
import { DatesCles, Montants, Voie as DitVoie, VraiFaux } from './activites.tsx';
import { dateCourte, euros, pluriel } from './format.ts';

const PICTOS_PORTEURS = { doctorant: 'chapeau', postdoc: 'loupe', chercheur: 'recherche', equipe: 'groupe', entrepreneur: 'entreprise', autre: 'personne' };
const PICTOS_VOIES = { startup: 'fusee', licence: 'licence', codeveloppement: 'groupe', maturation: 'feuille', combinaison: 'noeud' };

export function CorpsPlus({ q }: { q: ClePlus }): ReactNode {
  const { p, maj, donnees, aller, garder, retirer } = useAtelier();
  const s: Partial<Segment> = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0] ?? {};
  const S = (patch: Partial<Segment>) => maj((d) => { Object.assign(assurerSegment(d), patch); });
  const R = (patch: Partial<Projet['resultat']>) => maj((d) => { Object.assign(d.resultat, patch); });
  const M = (patch: Partial<Projet['marche']>) => maj((d) => { Object.assign(d.marche, patch); });
  const hors = horsRecherche(p);
  const pi = (cles: string[]) => cles.map((c) => (hors ? QUESTIONS_PI_SIMPLES : QUESTIONS_PI).find((x) => x.cle === c)!).map((x) => <Reponses key={x.cle} l={x.q} aide={x.aide} v={p.pi[x.cle]} ch={(v) => maj((d) => { d.pi[x.cle] = v; })} options={ON} />);
  switch (q) {
    case 'vendre':
      return <Amorces l="Plutôt…" v={p.resultat.solution} poser={(d, x) => { d.resultat.solution = x; }} options={RECUS}><Zone large lignes={2} l="Ce que le client reçoit, avec vos mots" v={p.resultat.solution} ch={(solution) => R({ solution })} ph={p.nature === 'recherche' ? 'Un capteur posé dans le sol, et un tableau de suivi.' : 'Une application sur téléphone, et un tableau de suivi pour le responsable.'} /></Amorces>;
    case 'forme': {
      const av: ['oui' | 'en-cours' | 'non', string][] = [['oui', 'Oui'], ['en-cours', 'En cours'], ['non', 'Pas encore']];
      return <>
        <Puces seule l="C’est un ou une…" v={p.resultat.type ? [p.resultat.type] : []} ch={(v) => R({ type: v[0] ?? '' })} options={hors ? FORMES.slice(0, 4) : FORMES} />
        {!hors && <Reponses l="Avez-vous une preuve de concept ?" aide="Un premier essai qui montre que le principe marche." v={p.resultat.preuveConcept} ch={(preuveConcept) => R({ preuveConcept })} options={av} />}
        <Reponses l={hors ? 'Avez-vous une première version ?' : 'Avez-vous un prototype ?'} v={p.resultat.prototype} ch={(prototype) => R({ prototype })} options={av} />
      </>;
    }
    case 'prouve':
      return <Amorces l="Par exemple…" v={p.resultat.demontre} poser={(d, x) => { d.resultat.demontre = x; }} options={PREUVES}><Zone large lignes={2} l="Ce qui est déjà vérifié, avec vos mots" v={p.resultat.demontre} ch={(demontre) => R({ demontre })} ph={hors ? 'Deux hôtels ont essayé la première version pendant un mois.' : 'La mesure a été comparée à une méthode de référence sur vingt échantillons.'} /></Amorces>;
    case 'incertain':
      return <Amorces l="Vous vous demandez…" v={p.resultat.incertitudes} poser={(d, x) => { d.resultat.incertitudes = x; }} options={DOUTES}><Zone large lignes={2} l="Vos doutes, avec vos mots" v={p.resultat.incertitudes} ch={(incertitudes) => R({ incertitudes })} ph={hors ? 'Les équipes s’en serviront-elles tous les jours ?' : 'La mesure reste-t-elle fiable après six mois ?'} /></Amorces>;
    case 'entreprise':
      return <><Texte l="Nom de l’entreprise" v={p.nomEntreprise} ch={(v) => maj((d) => { d.nomEntreprise = v; })} aide="Laissez vide si vous n’en avez pas encore." max={120} />
        <Reponses l="Est-elle déjà créée ?" v={p.entrepriseCreee} ch={(v) => maj((d) => { d.entrepriseCreee = v; })} options={ON.slice(0, 2)} /></>;

    case 'moment':
      return <><Puces seule l="À quelle fréquence ?" v={s.frequence ? [s.frequence] : []} ch={(v) => S({ frequence: v[0] ?? '' })} options={RYTHMES} />
        <Rythme f={s.frequence ?? ''} /><Texte l="Dans quelle situation ? (facultatif)" v={s.situation ?? ''} ch={(situation) => S({ situation })} ph="Au changement d’équipe, le matin" /></>;
    case 'limites':
      return <Puces l={p.concurrents.length === 1 && p.concurrents[0].nom ? `Avec « ${p.concurrents[0].nom} », c’est…` : 'Leur façon de faire est…'} v={enPuces(s.limites ?? '')} ch={(v) => maj((d) => poserLimites(d, dePuces(v)))} options={LIMITES} />;
    case 'consequence':
      return <Puces l="Sans solution, il y a…" v={enPuces(s.consequence ?? '')} ch={(v) => S({ consequence: dePuces(v) })} options={CONSEQUENCES} />;
    case 'promesse': {
      const V = (k: 'benefice' | 'approche' | 'preuve') => (v: string) => maj((d) => { d.proposition[k] = v; });
      return <>{(p.proposition.benefice || p.proposition.approche) && <blockquote className="ri-phrase" role="status">{propositionACompleter(p).replace(/, avec comme preuve actuelle \[[^\]]*\]/, '').replace(/\[[^\]]*\]/g, '…').replace('….', '…')}</blockquote>}
        <Amorces l="Notre solution permet…" v={p.proposition.benefice} poser={(d, x) => { d.proposition.benefice = x; }} options={BENEFICES}><Texte l="Notre solution permet, avec vos mots" v={p.proposition.benefice} ch={V('benefice')} ph="de retrouver une mesure en une recherche" /></Amorces>
        <Texte l="grâce à…" v={p.proposition.approche} ch={V('approche')} ph="un suivi partagé par toute l’équipe" />
        <Plus titre="Ajouter une preuve"><Texte l="Notre preuve" v={p.proposition.preuve} ch={V('preuve')} ph="un essai dans deux établissements" /></Plus></>;
    }
    case 'decide': {
      const roles: ['utilisateur' | 'acheteur' | 'decideur', string, string, string][] = [['utilisateur', 'La personne qui s’en sert', 'Le technicien', 'main'], ['acheteur', 'Celle qui paie', 'Le service achats', 'argent'], ['decideur', 'Celle qui décide', 'La direction', 'personne']];
      const u = s.utilisateur?.trim();
      return <><div className="ri-roles">{roles.map(([k, l, ph, n]) => <div key={k} className={s[k]?.trim() ? 'est-plein' : ''}><Picto n={n} /><Texte l={l} v={s[k] ?? ''} ch={(v) => S({ [k]: v })} ph={ph} /></div>)}</div>
        {u && !s.acheteur && !s.decideur && <button type="button" className="ate-btn" onClick={() => S({ acheteur: s.utilisateur, decideur: s.utilisateur })}>La même personne fait les trois</button>}</>;
    }
    case 'autres':
      return <Fiches items={p.concurrents} cle={(d) => d.concurrents} creer={neuf.concurrent} nom="cette solution" ajout="Ajouter une solution" vide="Ajoutez un produit, un prestataire ou une habitude."
        titre={(c) => titreOu(c.nom, 'Solution sans nom')} dit={(c) => c.prix} champs={(c, U) => <Grille><Texte l="Nom" v={c.nom} ch={(nom) => U({ nom })} /><Texte l="Prix" v={c.prix} ch={(prix) => U({ prix })} ph="Gratuit, ou 40 € par mois" /><Texte l="Ce qu’elle fait bien" v={c.forces} ch={(forces) => U({ forces })} /><Texte l="Ce qu’elle fait mal" v={c.limites} ch={(limites) => U({ limites })} /></Grille>} />;
    case 'taille': {
      const t = tailleMarche(p); const m = p.marche; const n = (x: number) => x.toLocaleString('fr-FR', { maximumFractionDigits: 0 });
      const l: [string, string][] = [];
      if (m.clientsTotal !== null) l.push(['ont ce problème', n(m.clientsTotal)]);
      if (m.clientsAccessibles !== null) l.push(['peuvent être atteints', n(m.clientsAccessibles) + (t.accessible === null ? '' : `, soit ${euros(t.accessible)} par an`)]);
      if (m.clientsAccessibles !== null && m.partVisee !== null) l.push(['deviennent vos clients', n((m.clientsAccessibles * m.partVisee) / 100) + (t.vise === null ? '' : `, soit ${euros(t.vise)} par an`)]);
      return <><Grille>
        <Nombre l="Clients qui ont ce problème" v={m.clientsTotal} ch={(clientsTotal) => M({ clientsTotal })} /><Nombre l="Ceux que vous pouvez atteindre" v={m.clientsAccessibles} ch={(clientsAccessibles) => M({ clientsAccessibles })} />
        <Nombre l="Ce que chacun paierait par an" unite="€" v={m.revenuAnnuel} ch={(revenuAnnuel) => M({ revenuAnnuel })} />
      </Grille>
        <Curseur l="Part que vous visez" min={0} max={100} v={m.partVisee ?? 0} ch={(partVisee) => M({ partVisee })} dit={(v) => (m.partVisee === null ? 'Faites glisser' : `${v} %`)} />
        {l.length > 0 && <Entonnoir lignes={l} />}
        <Plus titre="Dire d’où viennent ces nombres"><Texte l="Source" v={m.source} ch={(source) => M({ source })} ph="Un annuaire professionnel, une fédération, mon estimation" /></Plus>
        <Insee /></>;
    }
    case 'terrain':
      return <><Questions /><Fiches items={p.entretiens} cle={(d) => d.entretiens} creer={() => ({ ...neuf.entretien(), segment: s.id ?? '', date: new Date().toISOString().slice(0, 10) })} nom="cet échange" ajout="Ajouter un échange" vide="Un seul échange suffit pour commencer."
        titre={(e) => [e.fonction, e.organisation].filter(Boolean).join(', ') || 'Échange sans titre'} dit={(e) => dateCourte(e.date)}
        champs={(e, U) => <><Grille><Texte l="Fonction de la personne" v={e.fonction} ch={(fonction) => U({ fonction })} aide="Son nom n’est pas utile." /><Texte type="date" l="Date" v={e.date} ch={(date) => U({ date })} /></Grille><Zone large lignes={3} l="Ce qu’elle vous a dit" v={e.observations} ch={(observations) => U({ observations })} /></>} /></>;

    case 'titres': return <>{pi(hors ? ['brevet', 'publication'] : ['brevet', 'declaration', 'plusieurs'])}<VraiFaux cles={hors ? ['presenter', 'brevet'] : ['logiciel']} /></>;
    case 'accords': return <>{pi(['titulaire', 'licence', 'tiers'])}<VraiFaux cles={['prestataire']} /></>;
    case 'voie': return <><Cartes images={PICTOS_VOIES} legende="Votre voie" v={p.voie} ch={(v) => maj((d) => { d.voie = v as Voie; })} options={VOIES.map((v) => [v.cle, v.nom, v.resume])} /><DitVoie cle={p.voie} /></>;
    case 'regles':
      return <><Reponses l="Votre activité est-elle réglementée ?" v={p.secteurReglemente} ch={(v) => maj((d) => { d.secteurReglemente = v; })} options={ON} />
        {p.secteurReglemente === 'oui' && <Aussitot><p>Vos documents le signaleront parmi les risques, avec la liste des autorisations à établir.</p></Aussitot>}</>;

    case 'canaux': return <Puces l="Je les trouverai par…" v={p.canevas.canaux} ch={(v) => maj((d) => { d.canevas.canaux = v; })} options={CANAUX} />;
    case 'cout': {
      const r = p.finance.revenus[0];
      if (p.finance.revenus.length !== 1) return <DejaDetaille module="modele" bouton="Modifier les ventes">Vous avez décrit plusieurs offres : leurs coûts se règlent une par une.</DejaDetaille>;
      return <><Grille>
        <Nombre l={r.modele === 'abonnement' || r.modele === 'hybride' ? 'Coût d’un client, par mois' : 'Coût d’une vente'} unite="€" v={r.coutUnitaire} ch={(v) => maj((d) => { d.finance.revenus[0].coutUnitaire = v; })} aide="Matières, hébergement, livraison. Sans les salaires. 0 s’il n’y en a pas." />
        <Nombre l="Mois avant d’être payé" max={12} v={r.delai} ch={(v) => maj((d) => { d.finance.revenus[0].delai = Math.round(v ?? 0); })} aide="Entre la facture et l’argent reçu." />
      </Grille>{p.finance.tresorerieInitiale !== null && <Resultat />}</>;
    }
    case 'partenaires': return <Puces l="J’ai besoin de…" v={p.canevas.partenaires} ch={(v) => maj((d) => { d.canevas.partenaires = v; })} options={PARTENAIRES} />;
    case 'moyens': return <>
      <Puces l="Ce que vous ferez vous-même" v={p.canevas.activites} ch={(v) => maj((d) => { d.canevas.activites = v; })} options={ACTIVITES} />
      <Puces l="Ce qu’il vous faut pour le faire" v={p.canevas.ressources} ch={(v) => maj((d) => { d.canevas.ressources = v; })} options={MOYENS} /></>;

    case 'equipe': return <>
      <Puces libre={false} l="Il y a déjà…" v={p.equipe.map((m) => m.role)} options={hors ? METIERS.slice(0, 5) : METIERS} ch={(v) => {
        const plus = METIERS.find(([t]) => v.includes(t) && !p.equipe.some((m) => m.role === t)); const moins = p.equipe.find((m) => METIERS.some(([t]) => t === m.role) && !v.includes(m.role));
        if (plus) maj((d) => { d.equipe.push({ ...neuf.membre(), role: plus[0], statut: 'present' }); }); else if (moins) retirer(`« ${moins.role} » supprimé.`, (d) => { d.equipe = d.equipe.filter((m) => m.id !== moins.id); });
      }} />
      {p.equipe[0]?.role === 'Équipe de départ' && <Aussitot><p>« Équipe de départ » porte le total des salaires que vous avez donné. Ouvrez cette fiche pour en faire la première personne, puis corrigez son montant avant d’en ajouter d’autres.</p></Aussitot>}
      <Fiches items={p.equipe} cle={(d) => d.equipe} creer={() => ({ ...neuf.membre(), statut: 'present' as const })} nom="cette personne" ajout="Ajouter une personne ou un poste" vide="Commencez par vous."
        titre={(m) => titreOu(m.role, 'Poste sans nom')} dit={(m) => STATUTS_MEMBRE[m.statut]}
        champs={(m, U) => <Grille><Texte l="Rôle" v={m.role} ch={(role) => U({ role })} options={ROLES} /><Choix l="Situation" v={m.statut} ch={(statut) => U({ statut })} options={STATUTS_MEMBRE} /><Texte l="Ce qu’elle sait faire" v={m.competences} ch={(competences) => U({ competences })} />
          {m.statut !== 'a-pourvoir' && <><Nombre l="Coût par mois, cotisations comprises" unite="€" v={m.cout} ch={(cout) => U({ cout })} aide="0 si elle n’est pas payée." /><Mois l="À partir de" v={m.debut} ch={(debut) => U({ debut })} /></>}</Grille>} /></>;
    case 'achats': {
      const l = p.finance.depenses.filter((x) => x.nature === 'ponctuelle');
      return <><Puces libre={false} l="Il me faudra…" v={l.map((x) => x.libelle)} options={ACHATS} ch={(v) => {
        const plus = ACHATS.find(([t]) => v.includes(t) && !l.some((x) => x.libelle === t)); const moins = l.find((x) => ACHATS.some(([t]) => t === x.libelle) && !v.includes(x.libelle));
        if (plus) maj((d) => { d.finance.depenses.push({ ...neuf.depense(), nature: 'ponctuelle', libelle: plus[0] }); }); else if (moins) retirer(`« ${moins.libelle} » supprimé.`, (d) => { d.finance.depenses = d.finance.depenses.filter((x) => x.id !== moins.id); });
      }} />
        {l.length > 0 && <Grille>{l.map((x) => <Nombre key={x.id} l={titreOu(x.libelle, 'Achat sans nom')} unite="€" v={x.montant} ch={(montant) => maj((d) => { d.finance.depenses.find((y) => y.id === x.id)!.montant = montant; })} />)}</Grille>}
        <Plus titre="Ajouter autre chose, ou changer une date"><Fiches items={l} cle={(d) => d.finance.depenses} creer={() => ({ ...neuf.depense(), nature: 'ponctuelle' as const })} nom="cet achat" ajout="Ajouter un achat" vide="Une machine, un dépôt de marque, un site internet."
        titre={(x) => titreOu(x.libelle, 'Achat sans nom')} dit={(x) => (x.montant === null ? '' : euros(x.montant))} champs={(x, U) => <Grille><Texte l="Quoi ?" v={x.libelle} ch={(libelle) => U({ libelle })} /><Nombre l="Montant" unite="€" v={x.montant} ch={(montant) => U({ montant })} /><Mois l="Quand ?" v={x.debut} ch={(debut) => U({ debut })} /></Grille>} /></Plus></>;
    }
    case 'fonds': return <>
      <Puces libre={false} l="J’ai, ou j’ai demandé…" v={FONDS.filter(([, , t]) => p.finance.financements.some((x) => x.type === t)).map(([n]) => n)} options={FONDS.map(([n, i]) => [n, i])} ch={(v) => {
        const plus = FONDS.find(([n, , t]) => v.includes(n) && !p.finance.financements.some((x) => x.type === t)); const moins = FONDS.find(([n, , t]) => !v.includes(n) && p.finance.financements.some((x) => x.type === t));
        if (plus) maj((d) => { d.finance.financements.push({ ...neuf.financement(), libelle: plus[0], type: plus[2] }); });
        else if (moins) retirer(`${pluriel(p.finance.financements.filter((x) => x.type === moins[2]).length, 'financement supprimé', 'financements supprimés')}.`, (d) => { d.finance.financements = d.finance.financements.filter((x) => x.type !== moins[2]); });
      }} />
      {p.finance.financements.map((x) => { const U = (patch: Partial<typeof x>) => maj((d) => { Object.assign(d.finance.financements.find((y) => y.id === x.id)!, patch); }); return (
        <Grille key={x.id}><Nombre l={titreOu(x.libelle, TYPES_FINANCEMENT[x.type])} unite="€" v={x.montant} ch={(montant) => U({ montant })} /><Choix l="Où en est-il ?" v={x.statut} ch={(statut) => U({ statut })} options={STATUTS_FINANCEMENT} /></Grille>); })}
      <Plus titre="Ajouter un autre financement, ou changer une date"><Fiches items={p.finance.financements} cle={(d) => d.finance.financements} creer={neuf.financement} nom="ce financement" ajout="Ajouter un financement" vide="Un apport, un prêt, une subvention, même seulement demandés."
        titre={(x) => titreOu(x.libelle, TYPES_FINANCEMENT[x.type])} dit={(x) => [x.montant === null ? '' : euros(x.montant), STATUTS_FINANCEMENT[x.statut]].filter(Boolean).join(' · ')}
        champs={(x, U) => <Grille><Texte l="Nom" v={x.libelle} ch={(libelle) => U({ libelle })} /><Choix l="Nature" v={x.type} ch={(type) => U({ type })} options={TYPES_FINANCEMENT} /><Nombre l="Montant" unite="€" v={x.montant} ch={(montant) => U({ montant })} /><Choix l="Où en est-il ?" v={x.statut} ch={(statut) => U({ statut })} options={STATUTS_FINANCEMENT} /><Mois l="Argent reçu en" v={x.mois} ch={(mois) => U({ mois })} /></Grille>} /></Plus>
      {p.finance.financements.some((x) => x.montant) && <Resultat />}</>;
    case 'cherche': {
      const besoin = simuler(entreeDe(p), 'confirmes').besoin;
      return <>{besoin > 0 && <Aussitot><p>D’après vos chiffres, il vous manque <b>{euros(besoin)}</b> sur trois ans.</p></Aussitot>}
        <Montants l="Environ…" v={p.montantRecherche} ch={(v) => maj((d) => { d.montantRecherche = v; })} options={[10000, 30000, 50000, 100000, 300000]} />
        <Grille><Nombre l="Montant que vous cherchez" unite="€" v={p.montantRecherche} ch={(v) => maj((d) => { d.montantRecherche = v; })} /><Nombre l="Somme à garder de côté" unite="€" v={p.finance.reserve} ch={(v) => maj((d) => { d.finance.reserve = v; })} aide="Pour les imprévus. Elle s’ajoute au montant calculé." /></Grille></>;
    }

    case 'situation':
      return <><Cartes images={PICTOS_PORTEURS} legende="Votre situation" v={p.porteur} ch={(v) => maj((d) => { d.porteur = v; })} options={PORTEURS.map((x) => [x.cle, x.nom])} /><Texte l="Établissement ou laboratoire" v={p.etablissement} ch={(v) => maj((d) => { d.etablissement = v; })} /></>;
    case 'nouveaute':
      return <Cartes images={{ oui: 'recherche', non: 'noeud' }} legende="Développez-vous une technologie nouvelle ?" v={p.rd} ch={(v) => maj((d) => { d.rd = v as Projet['rd']; })} options={[['oui', 'Oui, je mets au point quelque chose de nouveau', 'Un procédé ou un calcul que personne ne propose encore.'], ['non', 'Non, j’assemble ce qui existe', 'Des outils connus, réunis d’une façon utile.']]} />;
    case 'retenir': {
      const l = donnees ? aidesPour(donnees, p).slice(0, 6) : [];
      return <>{l.length > 0 ? <ul className="gui-garder">{l.map(({ d: x }) => { const g = p.ressources.some((y) => y.url === x.page); return (
        <li key={x.id}><div><b>{x.nom}</b><span>{x.operateur}</span></div><button type="button" className="ate-btn" aria-pressed={g} aria-label={`${g ? 'Gardée' : 'Garder'} : ${x.nom}`} onClick={() => (g ? maj((d) => { d.ressources = d.ressources.filter((y) => y.url !== x.page); }) : garder({ titre: x.nom, url: x.page, type: 'financement' }))}>{g ? 'Gardée' : 'Garder'}</button></li>); })}</ul> : <Aussitot><p>Donnez d’abord votre domaine et votre région : les aides s’afficheront ici.</p></Aussitot>}
        <button type="button" className="ate-lien" onClick={() => aller('aides')}>Voir toutes les aides et leurs conditions</button></>;
    }

    case 'jalons':
      return <><DatesCles labo={!hors} /><Plus titre="Écrire une autre date, ou sa preuve"><Fiches items={p.taches.filter((t) => t.type === 'jalon')} cle={(d) => d.taches} creer={() => ({ ...neuf.tache(), type: 'jalon' as const, duree: 0, debut: new Date().toISOString().slice(0, 10) })} nom="cette date" ajout="Ajouter une date clé" vide="Un premier client, une démonstration, le dépôt d’un dossier."
        titre={(t) => titreOu(t.titre, 'Date sans titre')} dit={(t) => dateCourte(t.debut)} champs={(t, U) => <Grille><Texte l="Quoi ?" v={t.titre} ch={(titre) => U({ titre })} /><Texte type="date" l="Quand ?" v={t.debut} ch={(debut) => U({ debut })} /><Texte l="Comment saurez-vous que c’est réussi ?" v={t.preuve} ch={(preuve) => U({ preuve })} ph="Un contrat signé" /></Grille>} /></Plus></>;
    case 'risques': return <>
      <Puces l="Ce qui pourrait arriver" v={p.risques.map((r) => r.titre)} options={RISQUES.map(([t, i]) => [t, i])} ch={(v) => maj((d) => {
        d.risques = d.risques.filter((r) => !r.titre.trim() || v.includes(r.titre));
        for (const titre of v) if (!d.risques.some((r) => r.titre === titre)) d.risques.push({ ...neuf.risque(), titre, domaine: RISQUES.find(([t]) => t === titre)?.[2] ?? 'autre' });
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
