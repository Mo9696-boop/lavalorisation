/**
 * Libellés, repères et démarches de l'outil. Module PUR.
 *
 * Les faits administratifs viennent de pages officielles lues le 23 décembre
 * 2026 (SOURCES). Les durées proposées sont des hypothèses de départ, dites
 * comme telles dans l'interface : aucune n'est un délai officiel.
 * Le lien INPI « liberté d'exploitation » fourni au départ renvoyait une
 * erreur 404 : l'adresse ci-dessous est celle de la page actuelle.
 */
import type { BlocCanevas, CategorieDepense, CategorieTache, ModeleRevenu, StatutFinancement, StatutHypothese, StatutMembre, StatutSegment, StatutTache, Tache, TypeFinancement, Voie } from './modele.ts';

export const LU_LE = '2026-12-23';

export const SOURCES = {
  inpiEtapes: { titre: 'Les étapes clés pour créer son entreprise', editeur: 'INPI', url: 'https://www.inpi.fr/realiser-demarches/formalites-dentreprises/etapes-cles-pour-creer-son-entreprise' },
  guichet: { titre: 'Guichet unique des formalités d’entreprises', editeur: 'INPI', url: 'https://procedures.inpi.fr/' },
  servicePublic: { titre: 'Formalités d’immatriculation d’une société', editeur: 'Service Public Entreprendre', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F35934' },
  inpiBrevets: { titre: 'Rechercher un brevet', editeur: 'INPI', url: 'https://www.inpi.fr/ressources/propriete-intellectuelle/rechercher-un-brevet-base-brevets' },
  inpiLiberte: { titre: 'La liberté d’exploitation d’un brevet', editeur: 'INPI', url: 'https://www.inpi.fr/actualites/dossiers-thematiques/liberte-dexploitation-dun-brevet-un-enjeu-cle-pour-innover-et-commercialiser-en-toute-securite' },
  satt: { titre: 'Les SATT', editeur: 'Ministère de l’Enseignement supérieur et de la Recherche', url: 'https://www.enseignementsup-recherche.gouv.fr/fr/les-societes-d-acceleration-du-transfert-de-technologies-satt-47688' },
  incubateurs: { titre: 'Les incubateurs liés à la recherche publique', editeur: 'Ministère de l’Enseignement supérieur et de la Recherche', url: 'https://www.enseignementsup-recherche.gouv.fr/fr/les-incubateurs-d-entreprises-innovantes-lies-la-recherche-publique-46262' },
  businessPlan: { titre: 'Business plan', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/business-plan' },
  tresorerie: { titre: 'Le plan de trésorerie dans un projet de création', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/etapes-creation-dune-entreprise/previsions-financieres/plan-tresorerie-projet-creation' },
  annuaire: { titre: 'L’Annuaire des Entreprises', editeur: 'Direction interministérielle du numérique', url: 'https://annuaire-entreprises.data.gouv.fr/' },
  icorps: { titre: 'NSF I-Corps, équipes nationales', editeur: 'National Science Foundation (États-Unis)', url: 'https://www.nsf.gov/funding/initiatives/i-corps/national-teams-applicants' },
  cambridge: { titre: 'The journey of a University idea', editeur: 'Cambridge Enterprise (Royaume-Uni)', url: 'https://www.enterprise.cam.ac.uk/pioneering-research-innovations/develop-a-commercial-opportunity/the-journey-of-an-university-idea/' },
  cnil: { titre: 'Minimiser les données collectées', editeur: 'CNIL', url: 'https://www.cnil.fr/fr/minimiser-les-donnees-collectees' },
  etudeMarche: { titre: '4 étapes pour bien réaliser votre étude de marché', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/letude-marche/comment-faire-son-etude-marche/4-etapes-bien-realiser-votre-etude-marche' },
  entretiens: { titre: 'Mener des entretiens dans le cadre de son étude de marché', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/letude-marche/etapes/mener-entretiens-cadre-son-etude-marche' },
  questionnaire: { titre: 'Réaliser un questionnaire dans le cadre de votre étude de marché', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/letude-marche/comment-faire-son-etude-marche/realiser-questionnaire-cadre-votre-etude' },
  prix: { titre: 'Comment fixer ses prix dans un projet de création d’entreprise ?', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/letude-marche/determiner-sa-strategie/comment-fixer-ses-prix-projet-creation' },
  inseeSecteurs: { titre: 'Caractéristiques des secteurs marchands selon le secteur d’activité', editeur: 'Insee', url: 'https://www.insee.fr/fr/statistiques/2498421' },
  /* Les pages « Pour aller voir », lues le 24 décembre 2026. */
  inpiCriteres: { titre: 'Les critères de brevetabilité', editeur: 'INPI', url: 'https://www.inpi.fr/realiser-demarches/propriete-intellectuelle/criteres-de-brevetabilite' },
  inpiMarque: { titre: 'Les conditions de validité d’une marque', editeur: 'INPI', url: 'https://www.inpi.fr/realiser-demarches/propriete-intellectuelle/conditions-de-validite-dune-marque' },
  inpiSecret: { titre: '12 conseils aux PME pour protéger leur innovation technique', editeur: 'INPI', url: 'https://www.inpi.fr/actualites/dossiers-thematiques/12-conseils-aux-pme-pour-proteger-leur-innovation-technique' },
  logicielDroit: { titre: 'La protection juridique d’un logiciel', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/trouver-proteger-tester-son-idee/proteger-son-idee/protection-juridique-dun-logiciel' },
  premiersClients: { titre: 'Comment trouver les clients de mon entreprise ?', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/moments-de-vie/comment-trouver-clients-mon-entreprise' },
  evoluer: { titre: 'Comment faire évoluer mon business model ?', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/moment-de-vie/comment-faire-evoluer-mon-business-model' },
  delaiPaiement: { titre: 'Délais de paiement entre professionnels', editeur: 'Service Public Entreprendre', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23211' },
  reglementee: { titre: 'Vérifier si l’activité envisagée est réglementée', editeur: 'Service Public Entreprendre', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F35897' },
  cir: { titre: 'Crédit d’impôt recherche', editeur: 'Service Public Entreprendre', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23533' },
  urssaf: { titre: 'Salaire brut / net : le convertisseur', editeur: 'Urssaf', url: 'https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net' },
  associes: { titre: 'Bien choisir ses associés', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/moments-de-vie/bien-choisir-ses-associes-lorsquon-cree-entreprise' },
  planFinancement: { titre: 'Le plan de financement initial', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/previsions-financieres-business-plan/previsions-financieres/plan-financement-initial' },
  financer: { titre: '5 conseils pour bien financer votre projet', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/moment-de-vie/5-conseils-bien-financer-votre-projet-creation-dentreprise' },
  resume: { titre: 'Rédiger un executive summary de business plan', editeur: 'Bpifrance Création', url: 'https://bpifrance-creation.fr/encyclopedie/previsions-financieres-business-plan/business-plan/rediger-executive-summary-business' },
} as const;
/** Nombre d'entreprises en 2024, Insee, Ésane (page `inseeSecteurs`, parue le 02/12/2026). */
export const INSEE_SECTEURS: [string, number][] = [['Commerce', 749018], ['Construction', 600157], ['Industrie', 340656], ['Hébergement et restauration', 303462], ['Information et communication', 238216]];
export type CleSource = keyof typeof SOURCES;

export const DOMAINES = [
  'Santé et biotechnologies', 'Numérique et logiciel', 'Intelligence artificielle et données', 'Matériaux et chimie', 'Énergie', 'Environnement et eau',
  'Agriculture et alimentation', 'Physique, optique et instrumentation', 'Électronique et quantique', 'Mécanique et procédés', 'Aéronautique et spatial', 'Défense et sécurité',
  'Tourisme, hôtellerie et restauration', 'Commerce et services', 'Bâtiment et immobilier', 'Transport et mobilité', 'Culture, éducation et loisirs', 'Sciences humaines et sociales', 'Autre domaine',
];
/** `ben` : les bénéficiaires des fiches de financement que ce profil recouvre. */
export const PORTEURS: { cle: string; nom: string; ben: string[] }[] = [
  { cle: 'doctorant', nom: 'Doctorant ou doctorante', ben: ['doctorant'] },
  { cle: 'postdoc', nom: 'Post-doc', ben: ['postdoc', 'chercheur'] },
  { cle: 'chercheur', nom: 'Chercheur, enseignant-chercheur, ingénieur de recherche', ben: ['chercheur', 'laboratoire'] },
  { cle: 'equipe', nom: 'Laboratoire ou établissement', ben: ['laboratoire', 'etablissement'] },
  { cle: 'entrepreneur', nom: 'Entrepreneur ou dirigeant', ben: ['startup'] },
  { cle: 'autre', nom: 'Autre situation', ben: [] },
];
export const TYPES_RESULTAT = ['Logiciel', 'Matériau', 'Procédé', 'Méthode', 'Dispositif', 'Instrument', 'Service scientifique', 'Autre'];

/** Les six stades du site (src/lib/stades.ts), dits avec des mots de labo. */
export const STADES_PROJET: { cle: string; n: number; nom: string; phrase: string }[] = [
  { cle: 'recherche', n: 1, nom: 'Recherche amont', phrase: 'J’ai une question ou une idée de recherche' },
  { cle: 'detection-protection', n: 2, nom: 'Détection, protection', phrase: 'J’ai un premier résultat, à protéger' },
  { cle: 'maturation', n: 3, nom: 'Maturation', phrase: 'J’ai une preuve de concept au labo, à faire mûrir' },
  { cle: 'incubation', n: 4, nom: 'Incubation', phrase: 'J’ai un prototype et je prépare une start-up' },
  { cle: 'creation-amorcage', n: 5, nom: 'Création, amorçage', phrase: 'Ma start-up est créée, ou sur le point de l’être' },
  { cle: 'industrialisation', n: 6, nom: 'Industrialisation', phrase: 'Le produit passe à l’échelle industrielle' },
];

export const TRL: { n: number; titre: string; clair: string }[] = [
  { n: 1, titre: 'Principe observé', clair: 'Vous avez observé un phénomène, décrit dans vos travaux.' },
  { n: 2, titre: 'Concept formulé', clair: 'Vous avez imaginé à quoi ce phénomène pourrait servir.' },
  { n: 3, titre: 'Preuve de concept', clair: 'Une première expérience montre que l’idée tient.' },
  { n: 4, titre: 'Validé au laboratoire', clair: 'Les éléments principaux fonctionnent ensemble, au laboratoire.' },
  { n: 5, titre: 'Validé en conditions proches du réel', clair: 'Cela fonctionne dans un environnement qui ressemble à l’usage visé.' },
  { n: 6, titre: 'Prototype démontré', clair: 'Un prototype complet fonctionne dans un environnement représentatif.' },
  { n: 7, titre: 'Prototype en conditions réelles', clair: 'Le prototype est essayé là où il servira vraiment.' },
  { n: 8, titre: 'Système complet et qualifié', clair: 'La version finale est terminée et a passé ses essais.' },
  { n: 9, titre: 'Utilisé en conditions réelles', clair: 'Le système final est en service chez ses utilisateurs.' },
];

export const STATUTS_SEGMENT: Record<StatutSegment, string> = { hypothese: 'Hypothèse', 'en-cours': 'En cours de vérification sur le terrain', confirme: 'Confirmé par des éléments de terrain', contredit: 'Contredit par le terrain' };
export const STATUTS_HYPOTHESE: Record<StatutHypothese, string> = { 'a-tester': 'À tester', 'en-cours': 'En cours', soutenue: 'Soutenue par des éléments', contredite: 'Contredite', 'a-reexaminer': 'À réexaminer' };
export const STATUTS_MEMBRE: Record<StatutMembre, string> = { present: 'Dans l’équipe', prevu: 'Recrutement prévu', 'a-pourvoir': 'Rôle non attribué' };
export const STATUTS_FINANCEMENT: Record<StatutFinancement, string> = { confirme: 'Confirmé', demande: 'Demandé', envisage: 'Envisagé' };
export const STATUTS_TACHE: Record<StatutTache, string> = { 'a-faire': 'À faire', 'en-cours': 'En cours', fait: 'Fait', bloque: 'Bloqué' };
export const TYPES_FINANCEMENT: Record<TypeFinancement, string> = { apport: 'Apport des fondateurs', subvention: 'Subvention ou bourse', pret: 'Prêt ou avance', capital: 'Entrée au capital', autre: 'Autre' };
export const CATEGORIES_DEPENSE: Record<CategorieDepense, string> = { laboratoire: 'Laboratoire', materiel: 'Matériel', locaux: 'Locaux', prestations: 'Prestations', pi: 'Propriété intellectuelle', marketing: 'Marketing', commercial: 'Dépenses commerciales', autre: 'Autres dépenses' };
export const CATEGORIES_TACHE: Record<CategorieTache, string> = { technologie: 'Technologie', marche: 'Marché et clients', pi: 'Propriété intellectuelle', equipe: 'Équipe', financement: 'Financement', creation: 'Création', commercial: 'Lancement commercial', autre: 'Autre' };
export const MODELES_REVENU: Record<ModeleRevenu, { nom: string; formule: string; prix: string; volume: string; unite: string }> = {
  vente: { nom: 'Vente de produit', formule: 'Prix unitaire × quantité vendue dans le mois', prix: 'Prix unitaire (€ HT)', volume: 'Unités vendues par mois au départ', unite: 'unités' },
  abonnement: { nom: 'Abonnement', formule: 'Abonnement mensuel × clients actifs', prix: 'Abonnement mensuel (€ HT)', volume: 'Clients actifs le premier mois', unite: 'clients actifs' },
  prestation: { nom: 'Prestation', formule: 'Prix d’une prestation × prestations du mois', prix: 'Prix d’une prestation (€ HT)', volume: 'Prestations par mois au départ', unite: 'prestations' },
  licence: { nom: 'Licence', formule: 'Prix d’une licence × contrats signés dans le mois', prix: 'Prix d’une licence (€ HT)', volume: 'Contrats par mois (0,25 = un tous les 4 mois)', unite: 'contrats' },
  redevance: { nom: 'Redevance', formule: 'Base de calcul mensuelle × taux', prix: '', volume: 'Base de calcul mensuelle (€ HT)', unite: '€ de base' },
  usage: { nom: 'Paiement par utilisation', formule: 'Prix d’une utilisation × utilisations du mois', prix: 'Prix d’une utilisation (€ HT)', volume: 'Utilisations par mois au départ', unite: 'utilisations' },
  hybride: { nom: 'Modèle hybride', formule: 'Mise en service par nouveau client + abonnement mensuel × clients actifs', prix: 'Abonnement mensuel (€ HT)', volume: 'Clients actifs le premier mois', unite: 'clients actifs' },
};
export const BLOCS: Record<BlocCanevas, { nom: string; aide: string }> = {
  partenaires: { nom: 'Partenaires clés', aide: 'Laboratoire, établissement, industriel, fournisseur' },
  activites: { nom: 'Activités clés', aide: 'Ce que vous devez savoir faire vous-même' },
  ressources: { nom: 'Ressources clés', aide: 'Savoir-faire, équipement, titres de propriété' },
  valeur: { nom: 'Proposition de valeur', aide: 'Le bénéfice, pour qui, avec quelle preuve' },
  relations: { nom: 'Relations clients', aide: 'Accompagnement, support, communauté' },
  canaux: { nom: 'Canaux commerciaux', aide: 'Comment vos clients vous trouvent et achètent' },
  segments: { nom: 'Segments de clients', aide: 'Les groupes qui partagent le même problème' },
  couts: { nom: 'Structure de coûts', aide: 'Ce qui pèse le plus dans vos dépenses' },
  revenus: { nom: 'Sources de revenus', aide: 'Ce que vos clients paient, et comment' },
};

/* ------------------------------------------------------------------ */
/* Équipe : rôles et compétences                                        */
/* ------------------------------------------------------------------ */

export const ROLES = ['Fondateur scientifique', 'Direction générale', 'Direction technique', 'Responsable produit', 'Ingénieur', 'Commercial', 'Responsable réglementaire', 'Responsable opérations'];

/* ------------------------------------------------------------------ */
/* Propriété intellectuelle                                             */
/* ------------------------------------------------------------------ */

export const QUESTIONS_PI: { cle: 'origine' | 'plusieurs' | 'declaration' | 'publication' | 'brevet' | 'titulaire' | 'licence' | 'tiers'; q: string; aide: string }[] = [
  { cle: 'origine', q: 'Le résultat vient-il d’un établissement public ?', aide: 'Université, organisme de recherche, hôpital universitaire…' },
  { cle: 'plusieurs', q: 'Plusieurs établissements sont-ils impliqués ?', aide: 'Laboratoire sous plusieurs tutelles, projet en collaboration, thèse CIFRE…' },
  { cle: 'declaration', q: 'Avez-vous fait une déclaration d’invention ?', aide: 'Le formulaire que l’inventeur remet à son établissement.' },
  { cle: 'publication', q: 'Une publication ou une présentation est-elle prévue ?', aide: 'Article, poster, soutenance publique, congrès, salon…' },
  { cle: 'brevet', q: 'Existe-t-il un brevet, ou une demande de brevet ?', aide: 'Déposé par vous, votre établissement ou un partenaire.' },
  { cle: 'titulaire', q: 'Savez-vous à qui appartiennent les droits ?', aide: 'Le titulaire est écrit sur le titre, le contrat ou la déclaration.' },
  { cle: 'licence', q: 'Envisagez-vous une licence entre le titulaire et l’entreprise ?', aide: 'Elle autorise l’entreprise à exploiter le résultat sans en devenir propriétaire.' },
  { cle: 'tiers', q: 'Utilisez-vous des éléments qui appartiennent à d’autres ?', aide: 'Brevets, logiciels, données ou matériel obtenus par un contrat.' },
];
/** Les mêmes réponses, demandées à un projet né hors d'un laboratoire. */
export const QUESTIONS_PI_SIMPLES: typeof QUESTIONS_PI = [
  { cle: 'titulaire', q: 'Savez-vous à qui appartiennent le nom, le code et les images ?', aide: 'Un associé, un prestataire ou un employeur peut en détenir une partie. Relisez vos contrats.' },
  { cle: 'tiers', q: 'Utilisez-vous des éléments qui appartiennent à d’autres ?', aide: 'Logiciels, images, données ou modèles obtenus par un contrat ou une licence.' },
  { cle: 'brevet', q: 'Existe-t-il un brevet, ou une demande de brevet ?', aide: 'Répondez non si votre projet n’en a pas besoin.' },
  { cle: 'publication', q: 'Allez-vous bientôt présenter le projet en public ?', aide: 'Salon, concours, réseaux sociaux, presse…' },
];
export const NOTIONS_PI: { nom: string; texte: string }[] = [
  { nom: 'Brevet', texte: 'Un titre qui permet d’interdire à d’autres d’exploiter une invention, pour une durée et des pays donnés, en échange de sa publication.' },
  { nom: 'Droit d’auteur', texte: 'Il protège une œuvre originale dès sa création, sans dépôt : un texte, un schéma, le code d’un logiciel.' },
  { nom: 'Secret des affaires', texte: 'Une information qui a de la valeur parce qu’elle n’est pas connue, et que vous protégez par des mesures concrètes.' },
  { nom: 'Licence', texte: 'Un contrat par lequel le titulaire autorise quelqu’un à exploiter son droit. Il en reste propriétaire.' },
  { nom: 'Cession', texte: 'Un contrat par lequel le titulaire transfère son droit. Il n’en est plus propriétaire.' },
  { nom: 'Liberté d’exploitation', texte: 'Le fait de pouvoir vendre un produit sans enfreindre les droits d’un tiers. Avoir un brevet ne la garantit pas : l’INPI rappelle qu’un brevet donne un droit d’interdire, pas une autorisation d’exploiter.' },
];

/* ------------------------------------------------------------------ */
/* Les voies de valorisation                                            */
/* ------------------------------------------------------------------ */

export interface FicheVoie { cle: Voie; nom: string; resume: string; conditions: string[]; avantages: string[]; contraintes: string[]; questions: string[]; interlocuteurs: string[]; actions: string[] }
export const VOIES: FicheVoie[] = [
  {
    cle: 'startup', nom: 'Créer une start-up', resume: 'Une nouvelle entreprise porte la technologie jusqu’au marché.',
    conditions: ['Une équipe prête à s’y consacrer', 'Un problème que des clients paieraient pour résoudre', 'Un accord avec le titulaire des droits'],
    avantages: ['Vous gardez la conduite du projet', 'La technologie est au centre de l’activité', 'Possibilité d’ouvrir le capital'],
    contraintes: ['Du temps et de l’argent avant les premières ventes', 'Des métiers nouveaux : vente, gestion, recrutement', 'Un risque porté par l’équipe'],
    questions: ['Qui dirigera l’entreprise au quotidien ?', 'Le marché est-il assez grand pour une entreprise entière ?', 'Quelle autorisation demander à votre employeur ?'],
    interlocuteurs: ['Service de valorisation de votre établissement', 'SATT', 'Incubateur'],
    actions: ['Rencontrer des clients potentiels', 'Clarifier la propriété intellectuelle', 'Chercher un incubateur dans votre région'],
  },
  {
    cle: 'licence', nom: 'Licence à une entreprise existante', resume: 'Une entreprise en place exploite la technologie et paie pour cela.',
    conditions: ['Un résultat protégé ou protégeable', 'Des entreprises qui ont déjà l’accès au marché'],
    avantages: ['Pas d’entreprise à créer', 'L’entreprise apporte ses moyens et ses clients', 'Vous restez au laboratoire'],
    contraintes: ['Moins de maîtrise sur la suite', 'Il faut trouver et convaincre un preneur', 'Les revenus dépendent de ses ventes'],
    questions: ['Quelles entreprises vendent déjà à vos futurs clients ?', 'La licence serait-elle exclusive ?', 'Pour quels pays et quels usages ?'],
    interlocuteurs: ['Service de valorisation de votre établissement', 'SATT', 'Conseil en propriété industrielle'],
    actions: ['Lister dix entreprises qui pourraient être intéressées', 'Préparer une fiche sans élément confidentiel', 'Consulter les contrats-types officiels'],
  },
  {
    cle: 'codeveloppement', nom: 'Codéveloppement avec un industriel', resume: 'Le laboratoire et une entreprise terminent la mise au point ensemble.',
    conditions: ['Un partenaire qui a le problème et des moyens', 'Un contrat qui fixe d’avance le partage des résultats'],
    avantages: ['La technologie est confrontée à un cas réel', 'Les coûts sont partagés', 'Le partenaire peut devenir le premier client'],
    contraintes: ['Dépendance à un partenaire', 'Négociation des droits sur les résultats', 'Calendrier à deux'],
    questions: ['À qui appartiendront les résultats obtenus ensemble ?', 'Pourrez-vous travailler avec d’autres entreprises ?', 'Que se passe-t-il si le partenaire s’arrête ?'],
    interlocuteurs: ['Service de valorisation de votre établissement', 'Institut Carnot', 'Pôle de compétitivité'],
    actions: ['Signer un accord de confidentialité avant les échanges techniques', 'Définir un premier essai court et mesurable'],
  },
  {
    cle: 'maturation', nom: 'Poursuivre la maturation', resume: 'La technologie a encore besoin de preuves avant de choisir une voie.',
    conditions: ['Des questions techniques précises et ouvertes', 'Un financement de preuve de concept ou de maturation'],
    avantages: ['Moins d’incertitude avant de s’engager', 'Un dossier plus solide pour la suite'],
    contraintes: ['Du temps supplémentaire', 'Le risque de perfectionner sans rencontrer de clients'],
    questions: ['Quelle expérience ferait changer votre décision ?', 'Quel résultat un client ou un partenaire attend-il de voir ?'],
    interlocuteurs: ['SATT', 'Service de valorisation de votre établissement'],
    actions: ['Écrire les deux ou trois essais décisifs', 'Chercher un programme de prématuration ou de maturation', 'Mener des entretiens clients en parallèle'],
  },
  {
    cle: 'combinaison', nom: 'Combiner plusieurs voies', resume: 'Par exemple : une licence pour un usage, une start-up pour un autre.',
    conditions: ['Plusieurs usages distincts', 'Des droits découpés par usage ou par pays'],
    avantages: ['Des revenus de nature différente', 'Un premier usage peut financer le suivant'],
    contraintes: ['Une attention partagée', 'Des contrats qui doivent rester compatibles entre eux'],
    questions: ['Quel usage passe en premier ?', 'Une licence exclusive bloquerait-elle les autres voies ?'],
    interlocuteurs: ['Service de valorisation de votre établissement', 'SATT', 'Avocat ou conseil en propriété industrielle'],
    actions: ['Dresser la liste des usages et choisir le premier', 'Faire relire la compatibilité des contrats'],
  },
];

/* ------------------------------------------------------------------ */
/* Démarches de création (module 12)                                     */
/* ------------------------------------------------------------------ */

type Demarche = Pick<Tache, 'titre' | 'description' | 'categorie' | 'type' | 'duree' | 'preuve'> & { cle: string; apres: string[]; source?: CleSource; lien?: string; si?: 'public' | 'reglemente' };
/** Ordre et dépendances proposés. Les durées sont des hypothèses de départ, modifiables. */
export const DEMARCHES: Demarche[] = [
  { cle: 'droits', titre: 'Échanger avec l’établissement titulaire des droits', description: 'Demander qui est titulaire, et à quelles conditions l’entreprise pourra exploiter le résultat.', categorie: 'pi', type: 'tache', duree: 30, preuve: 'Compte rendu de l’échange', apres: [], lien: '/qui-contacter?situation=invention', si: 'public' },
  { cle: 'transfert', titre: 'Négocier la licence ou l’accord de transfert', description: 'Fixer les usages, les pays, l’exclusivité et le prix.', categorie: 'pi', type: 'tache', duree: 120, preuve: 'Accord signé', apres: ['droits'], lien: '/ressources/contrats-types#licence', si: 'public' },
  { cle: 'equipe', titre: 'Réunir l’équipe fondatrice', description: 'Se mettre d’accord sur les rôles, le temps de chacun et la répartition du capital.', categorie: 'equipe', type: 'tache', duree: 60, preuve: 'Accord écrit entre fondateurs', apres: [] },
  { cle: 'forme', titre: 'Choisir la forme juridique', description: 'Chaque forme a ses règles sociales, fiscales et de fonctionnement. À faire avec un avocat ou un expert-comptable.', categorie: 'creation', type: 'tache', duree: 21, preuve: 'Forme retenue', apres: ['equipe'], source: 'servicePublic' },
  { cle: 'nom', titre: 'Choisir le nom de la société', description: 'La dénomination sociale est obligatoire. Regarder aussi si une marque proche existe.', categorie: 'creation', type: 'tache', duree: 14, preuve: 'Nom retenu', apres: [], source: 'servicePublic' },
  { cle: 'siege', titre: 'Fixer le siège social', description: 'Domicilier la société : c’est l’adresse de son siège.', categorie: 'creation', type: 'tache', duree: 14, preuve: 'Justificatif de domiciliation', apres: [], source: 'servicePublic' },
  { cle: 'reglementee', titre: 'Vérifier les règles de l’activité', description: 'Certaines activités demandent un diplôme, une autorisation ou un agrément avant de commencer.', categorie: 'creation', type: 'tache', duree: 30, preuve: 'Liste des autorisations nécessaires', apres: [], source: 'inpiEtapes', si: 'reglemente' },
  { cle: 'statuts', titre: 'Rédiger les statuts et nommer le dirigeant', description: 'Les statuts fixent le fonctionnement de la société. Un apport en nature peut demander un commissaire aux apports.', categorie: 'creation', type: 'tache', duree: 21, preuve: 'Statuts signés', apres: ['forme', 'nom', 'siege'], source: 'servicePublic' },
  { cle: 'capital', titre: 'Déposer le capital social', description: 'Les fonds sont déposés sur un compte, et récupérés après l’immatriculation.', categorie: 'creation', type: 'tache', duree: 7, preuve: 'Attestation de dépôt', apres: ['forme'], source: 'servicePublic' },
  { cle: 'annonce', titre: 'Publier l’annonce légale', description: 'La création est publiée dans un support habilité, une fois les statuts adoptés.', categorie: 'creation', type: 'tache', duree: 5, preuve: 'Attestation de parution', apres: ['statuts'], source: 'servicePublic' },
  { cle: 'immatriculation', titre: 'Demander l’immatriculation au Guichet unique', description: 'La demande se fait uniquement en ligne, sur le site des procédures de l’INPI. Le dossier se suit depuis le tableau de bord.', categorie: 'creation', type: 'tache', duree: 15, preuve: 'Numéro SIREN', apres: ['statuts', 'capital', 'annonce'], source: 'guichet' },
  { cle: 'creee', titre: 'Entreprise immatriculée', description: 'Les informations sont inscrites au Registre national des entreprises, puis transmises à l’administration fiscale et à l’Urssaf.', categorie: 'creation', type: 'jalon', duree: 0, preuve: 'Extrait du registre', apres: ['immatriculation'], source: 'inpiEtapes' },
  { cle: 'assurances', titre: 'Choisir les assurances', description: 'Responsabilité civile professionnelle, locaux, matériel : selon l’activité.', categorie: 'creation', type: 'tache', duree: 14, preuve: 'Contrats signés', apres: ['forme'] },
  { cle: 'compta', titre: 'Organiser la comptabilité', description: 'Ouvrir le compte bancaire de la société et choisir qui tient les comptes.', categorie: 'creation', type: 'tache', duree: 14, preuve: 'Lettre de mission', apres: ['immatriculation'] },
  { cle: 'contrat', titre: 'Préparer le premier contrat client', description: 'Conditions, prix, délai de paiement, propriété des données.', categorie: 'commercial', type: 'tache', duree: 21, preuve: 'Modèle de contrat', apres: ['creee'], lien: '/ressources/contrats-types' },
  { cle: 'pilote', titre: 'Préparer le premier pilote', description: 'Un essai chez un client, avec un objectif mesurable et une date de fin.', categorie: 'commercial', type: 'tache', duree: 60, preuve: 'Compte rendu du pilote', apres: [] },
  { cle: 'ventes', titre: 'Suivre les premières ventes', description: 'Noter les devis, les refus et leurs raisons, les délais de paiement réels.', categorie: 'commercial', type: 'tache', duree: 90, preuve: 'Tableau de suivi', apres: ['contrat'] },
];

export const JALONS_PROPOSES: { titre: string; categorie: CategorieTache; preuve: string }[] = [
  { titre: 'Premier entretien client', categorie: 'marche', preuve: 'Compte rendu d’entretien' },
  { titre: 'Preuve de concept documentée', categorie: 'technologie', preuve: 'Rapport d’essai' },
  { titre: 'Premier partenaire intéressé', categorie: 'marche', preuve: 'Lettre d’intérêt' },
  { titre: 'Propriété intellectuelle clarifiée', categorie: 'pi', preuve: 'Réponse écrite du titulaire' },
  { titre: 'Premier financement confirmé', categorie: 'financement', preuve: 'Convention signée' },
  { titre: 'Premier pilote', categorie: 'commercial', preuve: 'Accord de pilote' },
  { titre: 'Première vente', categorie: 'commercial', preuve: 'Facture' },
];

/* ------------------------------------------------------------------ */
/* Les modules, et leurs ressources                                      */
/* ------------------------------------------------------------------ */

export type CleModule =
  | 'accueil' | 'guide' | 'tableau' | 'science' | 'besoin' | 'marche' | 'clients' | 'pi' | 'voie' | 'equipe' | 'modele'
  | 'pistes' | 'finances' | 'etsi' | 'analyses' | 'aides' | 'bibliotheque' | 'creation' | 'route' | 'risques' | 'visuel' | 'studio';
export type Vue = 'idee' | 'clients' | 'protection' | 'ventes' | 'argent' | 'aides' | 'planning' | 'dossier';
/** Le menu : six entrées. Seule l'entrée ouverte montre ses écrans. « guide » n'y est pas : il prend tout l'écran. */
export const VUES: { cle: Vue; nom: string; sert: string; modules: CleModule[] }[] = [
  { cle: 'idee', nom: 'L’idée', sert: 'Dites ce que vous proposez et où vous en êtes.', modules: ['science', 'pistes'] },
  { cle: 'clients', nom: 'Les clients', sert: 'Dites qui en a besoin, et comment ils font aujourd’hui.', modules: ['besoin', 'marche', 'clients'] },
  { cle: 'protection', nom: 'La protection', sert: 'Vérifiez ce qui est à vous.', modules: ['pi', 'voie'] },
  { cle: 'ventes', nom: 'Les ventes', sert: 'Dites ce que vous vendez, et à quel prix.', modules: ['modele'] },
  { cle: 'argent', nom: 'L’argent', sert: 'Voyez combien de temps votre argent tient.', modules: ['tableau', 'finances', 'equipe', 'etsi', 'analyses'] },
  { cle: 'aides', nom: 'Les aides', sert: 'Trouvez les aides et les structures de votre domaine.', modules: ['aides', 'bibliotheque'] },
  { cle: 'planning', nom: 'Le planning', sert: 'Posez vos tâches sur un calendrier.', modules: ['route', 'creation', 'risques'] },
  { cle: 'dossier', nom: 'Le dossier', sert: 'Téléchargez un document à montrer.', modules: ['studio', 'visuel'] },
];
export const MODULES: Record<CleModule, { nom: string; intro: string }> = {
  accueil: { nom: 'Accueil', intro: 'Entrez dans une étape, répondez, puis revenez ici. Vous pouvez les prendre dans l’ordre que vous voulez.' },
  guide: { nom: 'Questions de départ', intro: 'Une question à la fois.' },
  tableau: { nom: 'Vue d’ensemble', intro: 'Changez un chiffre : les graphiques se redessinent aussitôt, sur trois ans.' },
  science: { nom: 'Résultat de recherche', intro: 'Décrivez ce que vous avez trouvé, avec des mots qu’un non-spécialiste comprend. N’écrivez aucun secret technique.' },
  besoin: { nom: 'Clients et besoin', intro: 'Dites qui rencontre le problème et ce que votre solution lui apporte. Un seul groupe de clients suffit pour commencer.' },
  marche: { nom: 'Concurrence et marché', intro: 'Notez d’abord ce que vos clients utilisent aujourd’hui. Vous pourrez ensuite estimer la taille du marché.' },
  clients: { nom: 'Entretiens clients', intro: 'Gardez la trace de vos rencontres et voyez quelles hypothèses elles soutiennent ou contredisent.' },
  pi: { nom: 'Propriété intellectuelle', intro: 'Faites le point sur les droits attachés à votre résultat, avant d’en parler en public. Cet outil ne rend pas d’avis juridique.' },
  voie: { nom: 'Start-up ou licence ?', intro: 'Comparez la start-up, la licence, le codéveloppement et la maturation. Vous pouvez changer d’avis à tout moment sans rien perdre.' },
  equipe: { nom: 'Équipe et capital', intro: 'Ajoutez les personnes et les postes prévus. Leur coût entre tout seul dans vos comptes.' },
  modele: { nom: 'Prix et ventes', intro: 'Dites ce que vous vendez, à quel prix et combien. Les ventes prévues se calculent toutes seules.' },
  pistes: { nom: 'Nouvelles idées', intro: 'Cherchez de nouveaux usages, clients, partenaires et façons de vendre à partir de vos réponses. Gardez les idées qui vous parlent, notez-les, puis testez-les.' },
  finances: { nom: 'Dépenses et trésorerie', intro: 'Saisissez ce que vous avez et ce que vous dépensez : l’outil calcule, mois par mois sur trois ans, combien de temps votre argent tient.' },
  etsi: { nom: 'Et si… ?', intro: 'Changez une hypothèse et voyez tout de suite ce qu’elle fait à votre trésorerie. Votre projet de référence ne bouge pas.' },
  analyses: { nom: 'Analyses avancées', intro: 'Voyez quelles hypothèses pèsent le plus, quelles décisions remontent votre trésorerie, et ce que donnent des centaines de scénarios à la fois.' },
  risques: { nom: 'Risques', intro: 'Notez ce qui peut mal tourner, placez chaque risque sur la matrice et décidez d’une réponse avant qu’il n’arrive.' },
  bibliotheque: { nom: 'Contacts et ressources', intro: 'Les structures, outils, contrats-types, formations et start-up recensés par LaValorisation.com. Gardez ce qui vous sert ou ajoutez-le à votre planning.' },
  aides: { nom: 'Financements', intro: 'Les financements recensés par LaValorisation.com, triés selon votre projet. Une aide proposée n’est pas une aide accordée.' },
  creation: { nom: 'Créer la société', intro: 'Les démarches pour créer une société en France, avec leur source officielle. Ajoutez-les à votre planning.' },
  route: { nom: 'Mon planning', intro: 'Vos tâches sur une frise, un tableau, un calendrier ou une liste. Ajoutez, déplacez et cochez : l’avancement se calcule tout seul.' },
  visuel: { nom: 'Mes schémas', intro: 'Votre projet en sept schémas, dessinés à partir de vos données.' },
  studio: { nom: 'Mes documents', intro: 'Prenez un modèle : l’outil le remplit avec vos réponses. Relisez, corrigez, puis téléchargez.' },
};

/** Une ressource : officielle (SOURCES), page du site, ou outil du site (id de fiche). */
export interface Ressource { titre: string; editeur: string; url: string; sert: string; quand: string }
const off = (c: CleSource, sert: string, quand: string): Ressource => ({ titre: SOURCES[c].titre, editeur: SOURCES[c].editeur, url: SOURCES[c].url, sert, quand });
const site = (titre: string, url: string, sert: string, quand: string): Ressource => ({ titre, editeur: 'LaValorisation.com', url, sert, quand });
export const RESSOURCES: Partial<Record<CleModule, Ressource[]>> = {
  tableau: [site('Qui contacter ?', '/qui-contacter', 'Trouver la structure à appeler selon votre situation.', 'Dès que vous avez un résultat.')],
  science: [
    off('satt', 'Comprendre ce que fait une SATT.', 'Quand votre preuve de concept est à faire mûrir.'),
    site('Les financements par stade', '/financement/par-stade', 'Voir ce qui se finance à chaque étape.', 'Une fois votre stade choisi.'),
  ],
  besoin: [
    off('icorps', 'Le programme américain qui fait rencontrer leurs clients aux chercheurs.', 'Avant de fixer votre premier segment.'),
    site('Google Patents, mode d’emploi', '/ressources/google-patents', 'Voir comment d’autres décrivent le même problème.', 'Pour repérer les solutions existantes.'),
  ],
  marche: [
    off('annuaire', 'Vérifier l’existence et l’activité d’une entreprise française.', 'Quand vous ajoutez un concurrent ou un partenaire.'),
    site('Start-up de la recherche', '/ressources/start-up-de-la-recherche', 'Chercher les entreprises nées de laboratoires proches.', 'Pour trouver un modèle ou un partenaire.'),
    site('Trouver un partenaire', '/ressources/trouver-un-partenaire', 'Savoir où chercher un industriel ou un laboratoire.', 'Quand vous avez un premier usage en tête.'),
  ],
  clients: [off('icorps', 'S’inspirer d’une méthode fondée sur les entretiens de terrain.', 'Avant vos premières rencontres.')],
  pi: [
    off('inpiBrevets', 'Chercher si une invention proche est déjà brevetée.', 'Avant de déposer, et avant de vendre.'),
    off('inpiLiberte', 'Comprendre pourquoi un brevet ne suffit pas pour vendre.', 'Avant la mise sur le marché.'),
    site('Contrats-types', '/ressources/contrats-types', 'Lire les modèles officiels de confidentialité et de licence.', 'Avant un échange technique avec un tiers.'),
    site('Combien touche un chercheur inventeur ?', '/ressources/prime-inventeur', 'Estimer la prime d’un agent public inventeur.', 'Quand une licence est envisagée.'),
  ],
  voie: [
    off('cambridge', 'Suivre le chemin d’une idée dans une université étrangère.', 'Pour comparer licence et création.'),
    site('Contrats-types', '/ressources/contrats-types', 'Voir ce que contient un accord de licence ou de collaboration.', 'Si vous penchez pour un partenaire.'),
  ],
  equipe: [
    site('Les fiches métiers', '/carriere/metiers-et-parcours', 'Comprendre les métiers entre laboratoire et entreprise.', 'Pour décrire un poste.'),
    site('Cabinets de recrutement', '/carriere/cabinets-de-recrutement', 'Trouver un cabinet qui place des profils scientifiques.', 'Quand un recrutement est financé.'),
  ],
  modele: [off('businessPlan', 'Voir ce qu’un business plan doit contenir.', 'Avant de rédiger votre dossier.')],
  finances: [
    off('tresorerie', 'Apprendre à construire un plan de trésorerie.', 'En remplissant vos dépenses.'),
    off('businessPlan', 'Situer la trésorerie parmi les autres tableaux.', 'Avant un rendez-vous avec un financeur.'),
  ],
  pistes: [
    off('icorps', 'S’appuyer sur une méthode fondée sur les entretiens.', 'Avant de tester une idée.'),
    site('Trouver un partenaire', '/ressources/trouver-un-partenaire', 'Savoir où chercher un industriel ou un laboratoire.', 'Quand une piste vise un autre secteur.'),
  ],
  analyses: [off('tresorerie', 'Voir comment anticiper un solde négatif.', 'Avant de choisir une décision.'), off('businessPlan', 'Situer ces analyses dans un dossier.', 'Avant un rendez-vous avec un financeur.')],
  risques: [off('inpiLiberte', 'Comprendre le risque lié aux brevets des autres.', 'Avant la mise sur le marché.'), site('Qui contacter ?', '/qui-contacter', 'Trouver la structure qui peut vous aider.', 'Quand un risque dépasse l’équipe.')],
  bibliotheque: [site('Qui contacter ?', '/qui-contacter', 'Trouver la structure à appeler selon votre situation.', 'Quand vous hésitez entre plusieurs structures.')],
  etsi: [off('tresorerie', 'Voir comment anticiper un solde négatif.', 'Quand un scénario passe sous zéro.')],
  aides: [
    site('Calendrier des appels', '/financement/calendrier', 'Ajouter les dates limites à votre agenda.', 'Quand vous avez choisi une aide.'),
    off('incubateurs', 'Comprendre ce qu’un incubateur public apporte.', 'Avant de candidater.'),
  ],
  creation: [
    off('inpiEtapes', 'Lire les étapes dans l’ordre.', 'Avant de commencer.'),
    off('servicePublic', 'Préparer le dossier d’immatriculation.', 'Quand la forme juridique est choisie.'),
    off('guichet', 'Faire la demande en ligne.', 'Une fois les statuts signés et le capital déposé.'),
  ],
  route: [site('Calendrier des appels', '/financement/calendrier', 'Caler vos jalons sur les vraies dates limites.', 'En planifiant vos demandes.')],
  studio: [off('businessPlan', 'Comparer votre dossier à ce qu’attend un lecteur.', 'Avant de l’envoyer.')],
};
