/** Un projet complet et inventé, réservé aux tests : il n’est jamais publié sur le site. */
import { docVide, GUIDE_DEPART, LEVIERS_NEUTRES, moisSuivant, neuf, projetVide, scenariosDepart, type Projet, type Tache } from '../../src/entreprise/modele.ts';
import { dateDuMois } from '../../src/entreprise/finance.ts';

export function projetComplet(): Projet {
  const p = projetVide('resultat');
  const debut = moisSuivant();
  /** Le jour j du mois n de la simulation. */
  const le = (n: number, j = 1) => `${dateDuMois(debut, n)}-${String(j).padStart(2, '0')}`;
  const avant = (jours: number) => new Date(Date.now() - jours * 86_400_000).toISOString().slice(0, 10);

  Object.assign(p, {
    nom: 'Projet d’exemple', nomEntreprise: 'Société d’exemple', domaine: 'Numérique et logiciel', region: 'Occitanie', porteur: 'chercheur',
    etablissement: 'Laboratoire fictif', entrepriseCreee: 'non', montantRecherche: 100_000, voie: 'startup', secteurReglemente: 'non',
  });
  p.resultat = {
    description: 'Une méthode qui repère les fissures du béton sur des photos et mesure leur évolution d’une visite à l’autre.',
    probleme: 'Lors de la visite d’un pont, les fissures sont relevées à l’œil et notées sur papier. Comparer deux visites prend du temps.',
    solution: 'Un logiciel qui compare les photos de deux visites et signale les fissures à contrôler.',
    type: 'Logiciel', stade: 'incubation', trl: 6, trlInconnu: false, preuveConcept: 'oui', prototype: 'oui',
    demontre: 'Le prototype a traité les photos de douze ponts.',
    incertitudes: 'La qualité des photos prises sous la pluie. La comparaison entre des appareils différents.',
  };
  const [s1, s2] = [neuf.segment(), neuf.segment()];
  Object.assign(s1, {
    nom: 'Bureaux d’inspection de ponts', utilisateur: 'Inspecteur de terrain', acheteur: 'Responsable du bureau', decideur: 'Direction technique',
    situation: 'À chaque visite, puis avant chaque rapport', besoin: 'Voir vite quelles fissures ont évolué', solutionActuelle: 'Croquis papier et dossiers de photos',
    limites: 'Double saisie, photos mal classées, comparaison à la main', consequence: 'Des heures de comparaison avant un rapport', valeur: 'L’historique de chaque fissure, visite après visite',
    frequence: 'Chaque semaine', source: 'Trois entretiens (fictifs)', statut: 'en-cours', preuve: 'Trois responsables décrivent la même difficulté',
  });
  Object.assign(s2, {
    nom: 'Services techniques de communes', utilisateur: 'Technicien de voirie', acheteur: 'Direction des services techniques', decideur: 'Conseil municipal', situation: 'Après chaque visite de ses ponts',
    besoin: 'Savoir quel pont réparer en premier', solutionActuelle: 'Rapports reçus en PDF', limites: 'Rapports difficiles à comparer', consequence: 'Travaux décidés tard',
    valeur: 'Une liste de ponts triée par urgence', frequence: 'Chaque mois', source: 'Deux entretiens (fictifs)', statut: 'hypothese', preuve: '',
  });
  p.segments = [s1, s2];
  p.segmentPrincipal = s1.id;
  p.proposition = { segment: 'les bureaux d’inspection de ponts', benefice: 'de voir quelles fissures ont évolué entre deux visites', approche: 'une méthode de détection issue de la recherche', preuve: 'un prototype essayé sur les photos de douze ponts' };

  p.concurrents = [
    Object.assign(neuf.concurrent(), { nom: 'Croquis et photos', type: 'alternative', prix: 'Déjà payés', performance: 'Comparaison à la main', forces: 'Connus de tous', limites: 'Aucun suivi d’une visite à l’autre', adoption: 'Aucune formation nécessaire', source: 'Entretiens (fictifs)' }),
    Object.assign(neuf.concurrent(), { nom: 'Logiciel de rapport généraliste', type: 'concurrent', prix: '', performance: 'Rapport mis en forme', forces: 'Couvre toute la rédaction du rapport', limites: 'Aucune mesure des fissures, selon deux entretiens', adoption: 'Projet de plusieurs mois', source: 'Entretiens (fictifs)' }),
  ];
  p.marche = { clientsTotal: 2000, clientsAccessibles: 400, partVisee: 10, revenuAnnuel: 5880, hypotheses: 'Nombre de clients choisi pour la démonstration. Revenu : abonnement de 490 € par mois sur douze mois.', source: 'Données fictives', consulte: '' };

  const [h1, h2, h3] = [neuf.hypothese(), neuf.hypothese(), neuf.hypothese()];
  Object.assign(h1, { enonce: 'Les bureaux d’inspection perdent plusieurs heures avant chaque rapport.', segment: s1.id, statut: 'soutenue' });
  Object.assign(h2, { enonce: 'Un responsable de bureau peut décider seul d’un abonnement de 490 € par mois.', segment: s1.id, statut: 'en-cours' });
  Object.assign(h3, { enonce: 'Les communes ont un budget annuel pour ce type de logiciel.', segment: s2.id, statut: 'contredite' });
  p.hypotheses = [h1, h2, h3];
  const e = (j: number, organisation: string, fonction: string, segment: string, observations: string, liens: Projet['entretiens'][number]['liens'], suite: string) =>
    Object.assign(neuf.entretien(), { date: avant(j), organisation, fonction, segment, observations, liens, suite, questions: 'Racontez-moi votre dernier rapport.' });
  p.entretiens = [
    e(62, 'Bureau A (fictif)', 'Responsable des visites', s1.id, 'Une journée de préparation avant chaque rapport, passée à classer des photos.', [{ hypothese: h1.id, effet: 'soutient' }], 'Montrer le prototype'),
    e(55, 'Bureau B (fictif)', 'Inspectrice', s1.id, 'Note deux fois chaque fissure. A abandonné un logiciel jugé trop long à installer.', [{ hypothese: h1.id, effet: 'soutient' }], 'Demander les photos de deux visites'),
    e(41, 'Bureau C (fictif)', 'Directeur', s1.id, 'Achète seul jusqu’à 5 000 € par an ; au-delà, passe par le siège.', [{ hypothese: h2.id, effet: 'contredit' }, { hypothese: h1.id, effet: 'soutient' }], 'Étudier une formule sous 5 000 € par an'),
    e(30, 'Commune D (fictive)', 'Technicien de voirie', s2.id, 'Pas de ligne de budget : le logiciel devrait être payé avec les travaux.', [{ hypothese: h3.id, effet: 'contredit' }], 'Mettre ce segment en attente'),
    e(18, 'Commune E (fictive)', 'Responsable des ouvrages', s2.id, 'Intéressé par un essai gratuit, sans budget cette année.', [{ hypothese: h3.id, effet: 'contredit' }], 'Reprendre contact dans six mois'),
  ];
  p.guide = [...GUIDE_DEPART];
  p.pi = { origine: 'oui', plusieurs: 'non', declaration: 'oui', publication: 'non', datePublication: '', brevet: 'non', titulaire: 'oui', licence: 'oui', tiers: 'inconnu', notes: 'Logiciel déclaré à l’établissement. Licence à négocier.' };

  const [f1, f2, ing] = [neuf.membre(), neuf.membre(), neuf.membre()];
  Object.assign(f1, { nom: 'Fondatrice A (fictive)', role: 'Fondateur scientifique', competences: 'Recherche, analyse d’images', statut: 'present', debut: 1, temps: 50, cout: 0, part: 50 });
  Object.assign(f2, { nom: 'Fondateur B (fictif)', role: 'Direction générale', competences: 'Gestion, vente', statut: 'present', debut: 1, temps: 100, cout: 2400, part: 50 });
  Object.assign(ing, { nom: '', role: 'Ingénieur', competences: 'Développement logiciel', statut: 'prevu', debut: 4, temps: 100, cout: 4300, part: null, responsable: f1.id });
  p.equipe = [f1, f2, ing];
  p.capital = { complet: true, valorisation: 1_000_000, investissement: 250_000, tours: [Object.assign(neuf.tour(), { nom: 'Deuxième tour', valorisation: 4_000_000, montant: 1_000_000, pool: 10 })] };
  Object.assign(p.concurrents[0], { cx: 1, cy: 2 });
  Object.assign(p.concurrents[1], { cx: 7, cy: 4 });
  p.carte = { axeX: 'Prix', axeY: 'Suivi dans le temps', x: 5, y: 9 };
  p.risques = [
    Object.assign(neuf.risque(), { titre: 'La subvention arrive trop tard', domaine: 'financement', probabilite: 4, impact: 4, reponse: 'Demander un acompte au premier client', responsable: 'Fondateur B' }),
    Object.assign(neuf.risque(), { titre: 'Photos inutilisables sous la pluie', domaine: 'technologie', probabilite: 3, impact: 3, reponse: 'Essai sur deux ponts en hiver', responsable: 'Fondatrice A' }),
    Object.assign(neuf.risque(), { titre: 'Licence signée après la création', domaine: 'pi', probabilite: 2, impact: 4, statut: 'traite' }),
  ];
  p.idees = [
    Object.assign(neuf.idee(), { titre: 'Suivre aussi les tunnels', famille: 'usage', pourquoi: 'Même problème, autres gestionnaires.', test: 'Appeler un exploitant de tunnels', attrait: 4, faisabilite: 4 }),
    Object.assign(neuf.idee(), { titre: 'Vendre une première analyse à la main', famille: 'revenu', pourquoi: 'Un client paie avant le produit fini.', test: 'Écrire une offre d’une page', attrait: 3, faisabilite: 5, statut: 'en-test' }),
  ];

  p.canevas = {
    partenaires: ['Laboratoire d’origine', 'Bureau d’inspection pilote'], activites: ['Développer le logiciel', 'Accompagner la mise en route'], ressources: ['Méthode de détection', 'Savoir-faire en analyse d’images'],
    valeur: ['L’évolution de chaque fissure entre deux visites'], relations: ['Mise en route accompagnée', 'Support par courriel'], canaux: ['Vente directe', 'Salons du bâtiment'],
    segments: ['Bureaux d’inspection de ponts'], couts: ['Salaires', 'Hébergement des photos'], revenus: ['Abonnement mensuel', 'Mise en service'],
  };

  const dep = (libelle: string, categorie: 'laboratoire' | 'materiel' | 'locaux' | 'prestations' | 'pi' | 'marketing' | 'commercial' | 'autre', montant: number, d = 1, ponctuelle = false, inv = false) =>
    Object.assign(neuf.depense(), { libelle, categorie, montant, debut: d, nature: ponctuelle ? 'ponctuelle' : 'recurrente', flux: inv ? 'investissement' : 'operationnel' });
  p.finance = {
    debut, tresorerieInitiale: 40_000, reserve: 10_000, delaiFournisseurs: 1,
    depenses: [
      dep('Hébergement et outils logiciels', 'prestations', 350), dep('Bureau en incubateur', 'locaux', 300), dep('Comptabilité et assurances', 'autre', 250),
      dep('Ordinateurs', 'materiel', 4_500, 3, true, true), dep('Rédaction du contrat de licence', 'pi', 3_000, 2, true), dep('Salons et déplacements', 'commercial', 400, 7),
    ],
    revenus: [
      Object.assign(neuf.revenu(), { libelle: 'Abonnement bureau', modele: 'hybride', debut: 9, prix: 490, prixEntree: 900, volume: 1, evolution: 'unites', croissance: 1.2, coutUnitaire: 40, delai: 1 }),
    ],
    financements: [Object.assign(neuf.financement(), { libelle: 'Subvention d’amorçage (exemple fictif)', type: 'subvention', montant: 100_000, mois: 7, statut: 'envisage' })],
  };
  p.scenarios = [
    ...scenariosDepart(),
    { id: 'financement-tard', nom: 'Financement trois mois plus tard', leviers: { ...LEVIERS_NEUTRES, recrutements: {}, decalageFinancements: 3 } },
  ];

  const t = (id: string, titre: string, categorie: Tache['categorie'], d: string, duree: number, dependances: string[], reste: Partial<Tache> = {}): Tache =>
    ({ ...neuf.tache(), id, titre, categorie, debut: d, duree, dependances, ...reste });
  p.taches = [
    t('t-entretiens', 'Mener dix entretiens clients', 'marche', avant(65), 120, [], { statut: 'en-cours', responsable: 'Fondateur B', preuve: 'Dix comptes rendus' }),
    t('t-licence', 'Négocier la licence avec l’établissement', 'pi', le(1), 75, [], { responsable: 'Fondatrice A', preuve: 'Contrat signé' }),
    t('t-version', 'Terminer la version installable', 'technologie', le(1, 15), 150, [], { responsable: 'Fondatrice A', preuve: 'Installation dans un bureau d’inspection' }),
    t('t-dossier', 'Déposer la demande de subvention', 'financement', le(2), 30, [], { responsable: 'Fondateur B', preuve: 'Accusé de réception' }),
    t('t-societe', 'Créer la société', 'creation', le(2, 15), 45, ['t-licence'], { responsable: 'Fondateur B', preuve: 'Numéro SIREN' }),
    t('t-ingenieur', 'Recruter l’ingénieur', 'equipe', le(3), 40, ['t-societe'], { responsable: 'Fondateur B', preuve: 'Contrat signé' }),
    t('t-pilote', 'Mener le premier pilote', 'commercial', le(6), 60, ['t-version'], { responsable: 'Fondateur B', preuve: 'Compte rendu du pilote' }),
    t('j-poc', 'Preuve de concept documentée', 'technologie', avant(90), 0, [], { type: 'jalon', statut: 'fait', preuve: 'Rapport d’essai' }),
    t('j-pi', 'Propriété intellectuelle clarifiée', 'pi', le(3), 0, ['t-licence'], { type: 'jalon', preuve: 'Contrat de licence' }),
    t('j-pilote', 'Premier pilote terminé', 'commercial', le(8), 0, ['t-pilote'], { type: 'jalon', preuve: 'Compte rendu signé' }),
    t('j-vente', 'Premier abonnement vendu', 'commercial', le(9), 0, ['j-pilote'], { type: 'jalon', preuve: 'Première facture' }),
  ];
  p.documents = { fiche: docVide(), dossier: docVide(), presentation: docVide(), feuille: docVide() };
  return p;
}
