/**
 * Ce que chaque question apprend : un conseil, celui de la réponse cliquée, et une ou
 * deux pages à lire. Module PUR. Chaque page citée a été ouverte le 24 décembre 2026 ;
 * les conseils qui énoncent une règle renvoient à la page qui la donne.
 */
import type { Projet } from './modele.ts';
import { SOURCES, type CleSource } from './reference.ts';
import { horsRecherche } from './nature.ts';
import { enPuces, enSuite, type CleEtape, type CleQuestion } from './parcours.ts';

export type Image = [reponse: string, picto: string];
export const pareil = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/* ---------- Les réponses à cliquer ---------- */
export const CLIENTS: Image[] = [['Des entreprises', 'entreprise'], ['Des hôpitaux et des cliniques', 'sante'], ['Des laboratoires', 'recherche'], ['Des commerces', 'commerce'], ['Des collectivités', 'mairie'], ['Des particuliers', 'personne']];
export const PROBLEMES: Image[] = [['Ils perdent trop de temps.', 'temps'], ['Ils dépensent trop d’argent.', 'argent'], ['Ils font des erreurs.', 'erreur'], ['Ils ne trouvent pas l’information.', 'loupe'], ['Ils prennent un risque.', 'bouclier'], ['Leur travail est trop compliqué.', 'noeud']];
export const ACTUELS: Image[] = [['Un cahier', 'cahier'], ['Un tableur', 'tableur'], ['Un logiciel', 'logiciel'], ['Un appareil', 'usage'], ['Un prestataire', 'prestation'], ['Un travail à la main', 'main']];
export const RYTHMES: Image[] = [['Plusieurs fois par jour', 'temps'], ['Tous les jours', 'soleil'], ['Chaque semaine', 'agenda'], ['Chaque mois', 'lune'], ['Quelques fois par an', 'feuille']];
export const LIMITES: Image[] = [['Trop lent', 'temps'], ['Trop cher', 'argent'], ['Trop compliqué', 'noeud'], ['Source d’erreurs', 'erreur'], ['Pas assez précis', 'cible'], ['Difficile à partager', 'groupe']];
export const CONSEQUENCES: Image[] = [['Du temps perdu', 'temps'], ['De l’argent perdu', 'argent'], ['Des erreurs', 'erreur'], ['Des clients mécontents', 'triste'], ['Des décisions tardives', 'agenda'], ['Un risque pour la sécurité', 'bouclier']];
export const BENEFICES: Image[] = [['de gagner du temps', 'temps'], ['de dépenser moins', 'argent'], ['de faire moins d’erreurs', 'erreur'], ['de décider plus vite', 'fusee']];
export const RECUS: Image[] = [['Un objet livré.', 'vente'], ['Un accès en ligne.', 'logiciel'], ['Un appareil installé chez lui.', 'usage'], ['Un rapport.', 'licence'], ['Une visite ou une mission.', 'prestation'], ['Une formation.', 'chapeau']];
export const FORMES: Image[] = [['Logiciel', 'logiciel'], ['Dispositif', 'usage'], ['Procédé', 'abonnement'], ['Méthode', 'cahier'], ['Matériau', 'vente'], ['Instrument', 'loupe'], ['Service scientifique', 'recherche']];
export const PREUVES: Image[] = [['Un client l’a essayé.', 'main'], ['Une mesure a été faite.', 'loupe'], ['Des clients ont confirmé le problème.', 'bulles'], ['Quelqu’un a déjà payé.', 'argent']];
export const DOUTES: Image[] = [['Les clients accepteront-ils le prix ?', 'argent'], ['S’en serviront-ils souvent ?', 'agenda'], ['Est-ce que cela marchera partout ?', 'globe'], ['Combien coûtera la fabrication ?', 'balance'], ['Trouverons-nous assez de clients ?', 'groupe'], ['Quelqu’un le fait-il déjà ?', 'loupe']];
export const CANAUX: Image[] = [['Mon réseau', 'groupe'], ['Le démarchage direct', 'bulles'], ['Les salons et congrès', 'drapeau'], ['Un site internet', 'globe'], ['Les réseaux sociaux', 'usage'], ['Des revendeurs', 'commerce'], ['Les appels d’offres', 'mairie'], ['Le bouche-à-oreille', 'megaphone']];
export const PARTENAIRES: Image[] = [['Un fournisseur', 'camion'], ['Un sous-traitant', 'engrenage'], ['Un distributeur', 'commerce'], ['Un client pilote', 'personne'], ['Un laboratoire', 'recherche'], ['Un incubateur', 'feuille'], ['Une fédération professionnelle', 'groupe']];
export const ACTIVITES: Image[] = [['Développer le produit', 'logiciel'], ['Fabriquer', 'engrenage'], ['Vendre', 'commerce'], ['Installer chez le client', 'camion'], ['Former les clients', 'chapeau'], ['Assurer le suivi', 'bulles']];
export const MOYENS: Image[] = [['Une équipe', 'groupe'], ['Un local', 'entreprise'], ['Des machines', 'engrenage'], ['Un logiciel', 'logiciel'], ['Des données', 'tableur'], ['Un droit d’exploitation', 'cle']];
export const METIERS: Image[] = [['Direction générale', 'drapeau'], ['Direction technique', 'engrenage'], ['Commercial', 'commerce'], ['Responsable produit', 'cible'], ['Ingénieur', 'logiciel'], ['Fondateur scientifique', 'recherche']];
export const ACHATS: Image[] = [['Un ordinateur', 'logiciel'], ['Une machine', 'engrenage'], ['Un site internet', 'globe'], ['Un dépôt de marque', 'bouclier'], ['Des travaux', 'entreprise'], ['Un véhicule', 'camion']];
export const FONDS: [nom: string, picto: string, type: 'apport' | 'subvention' | 'pret' | 'capital'][] = [['Mon apport', 'personne', 'apport'], ['Une subvention', 'mairie', 'subvention'], ['Un prêt', 'argent', 'pret'], ['Un investisseur', 'balance', 'capital']];
export const RISQUES: [nom: string, picto: string, domaine: Projet['risques'][number]['domaine']][] = [
  ['Un retard technique', 'temps', 'technologie'], ['Un financement refusé', 'argent', 'financement'], ['Un client important qui se retire', 'triste', 'marche'],
  ['Un recrutement difficile', 'personne', 'equipe'], ['Un concurrent plus rapide', 'fusee', 'marche'], ['Une autorisation qui tarde', 'mairie', 'creation'],
];

/* ---------- Le conseil de chaque question ---------- */
export interface Page { titre: string; dit: string; url: string; /** Sans objet pour un projet né hors d'un laboratoire. */ labo?: true }
export interface Riche { /** Le conseil de départ, puis celui de la dernière réponse cliquée. */ retenir: string; selon?: Record<string, string>; pages?: Page[]; picto: string; /** Le nom court, dans le portrait. */ ligne: string }
const officielle = (c: CleSource, titre: string): Page => ({ titre, dit: c === 'annuaire' ? 'L’Annuaire des Entreprises, site de l’État' : SOURCES[c].editeur, url: SOURCES[c].url });
const ici = (url: string, titre: string): Page => ({ titre, dit: 'LaValorisation.com', url, labo: true });

export const RICHES: Record<CleQuestion, Riche> = {
  /* L'idée */
  nom: { ligne: 'Nom', picto: 'ecrit', retenir: 'Avant de dessiner un logo, cherchez si le nom est déjà pris. Le titulaire d’une marque plus ancienne peut contester la vôtre.', pages: [officielle('inpiMarque', 'Les quatre conditions pour déposer une marque')] },
  nature: {
    ligne: 'Point de départ', picto: 'idee', retenir: 'Aucun point de départ n’est meilleur qu’un autre. Chacun a sa première chose à vérifier.',
    selon: {
      besoin: 'Vous connaissez déjà le problème. Vérifiez que d’autres le vivent aussi, et qu’ils veulent le régler.',
      logiciel: 'Montrez-le tôt, même incomplet. Regarder quelqu’un s’en servir vous dira quoi corriger.',
      idee: 'Racontez-la à cinq clients possibles avant de construire. Leurs questions montreront ce qui manque.',
      recherche: 'Voyez le service de valorisation avant d’en parler en public : une présentation peut empêcher un brevet.',
    },
    pages: [ici('/ressources/start-up-de-la-recherche', 'Voir les start-up nées de la recherche')],
  },
  resultat: { ligne: 'Votre projet', picto: 'bulles', retenir: 'Dites à quoi cela sert avant de dire comment cela marche.', pages: [officielle('resume', 'Écrire une première phrase qui résume le projet')] },
  stade: {
    ligne: 'Avancement', picto: 'drapeau', retenir: 'Restez exact. Une étape annoncée trop tôt se voit au premier rendez-vous.',
    selon: {
      recherche: 'C’est le moment où changer d’avis coûte le moins. Parlez à des clients avant de construire.',
      'detection-protection': 'Faites le point sur la protection avant d’en parler en public.',
      maturation: 'Repérez l’essai qui pourrait tout arrêter, et faites-le en premier.',
      incubation: 'Faites-le essayer par un client qui n’est pas un ami. Il vous dira ce que les autres n’osent pas dire.',
      'creation-amorcage': 'Regardez votre trésorerie chaque mois : elle dit combien de temps vous avez.',
      industrialisation: 'Demandez-vous ce qui casserait si les ventes doublaient : la production, le suivi ou la trésorerie.',
    },
    pages: [ici('/financement/par-stade', 'Les aides de chaque stade')],
  },
  vendre: {
    ligne: 'Ce que reçoit le client', picto: 'vente', retenir: 'Décrivez ce que le client verra le jour de la livraison.',
    selon: {
      'Un objet livré.': 'Dites sa taille, son poids et ce qu’il y a dans la boîte. Le transport fait partie du prix.',
      'Un accès en ligne.': 'Dites qui se connecte, sur quel appareil, et ce que la personne voit en premier.',
      'Un appareil installé chez lui.': 'Comptez l’installation : qui se déplace, combien de temps, et qui répare.',
      'Un rapport.': 'Montrez un exemple d’une page. C’est plus clair qu’une description.',
      'Une visite ou une mission.': 'Fixez la durée et ce qui reste au client après votre départ.',
      'Une formation.': 'Dites ce que la personne saura faire en sortant.',
    },
  },
  forme: {
    ligne: 'Ce qui existe', picto: 'engrenage', retenir: 'Un premier essai bricolé suffit pour apprendre. Montrez-le avant de l’améliorer.',
    selon: {
      Logiciel: 'Un logiciel original est protégé par le droit d’auteur dès sa création, sans dépôt. Gardez une preuve de la date.',
      Dispositif: 'Filmez-le en marche. Une minute de vidéo s’envoie, un prototype non.',
      Procédé: 'Notez les quantités et les durées. Elles serviront à calculer votre coût.',
      Méthode: 'Écrivez-la étape par étape, puis demandez à quelqu’un d’autre de la suivre.',
      Matériau: 'Gardez des échantillons datés. Vos partenaires voudront les mesurer eux-mêmes.',
      Instrument: 'Comparez-le à l’appareil que vos clients ont déjà.',
      'Service scientifique': 'Listez ce que le client vous envoie, et ce qu’il reçoit en retour.',
    },
    pages: [officielle('logicielDroit', 'Ce qui protège un logiciel')],
  },
  prouve: {
    ligne: 'Déjà vérifié', picto: 'loupe', retenir: 'Donnez un chiffre, une date et le nombre d’essais. Un lecteur retient mieux un fait qu’un adjectif.',
    selon: {
      'Un client l’a essayé.': 'Ajoutez combien de temps, et ce qu’il en a dit avec ses mots.',
      'Une mesure a été faite.': 'Ajoutez le résultat, et à quoi vous l’avez comparé.',
      'Des clients ont confirmé le problème.': 'Ajoutez combien de personnes, et leur métier.',
      'Quelqu’un a déjà payé.': 'Ajoutez le montant. Même petit, il compte plus qu’une promesse.',
    },
  },
  incertain: {
    ligne: 'Vos doutes', picto: 'erreur', retenir: 'Un doute écrit devient un essai à faire. Commencez par celui qui arrêterait tout.',
    selon: {
      'Les clients accepteront-ils le prix ?': 'Annoncez un prix à trois clients, et regardez leur réaction avant de parler.',
      'S’en serviront-ils souvent ?': 'Prêtez-le deux semaines, puis comptez combien de fois il a servi.',
      'Est-ce que cela marchera partout ?': 'Essayez dans deux endroits très différents plutôt que dix fois au même.',
      'Combien coûtera la fabrication ?': 'Demandez un devis pour dix pièces, puis pour mille. Comparez les deux.',
      'Trouverons-nous assez de clients ?': 'Écrivez une liste de vingt noms. Si elle est difficile à remplir, élargissez le groupe.',
      'Quelqu’un le fait-il déjà ?': 'Cherchez avec les mots de vos clients, pas avec les vôtres.',
    },
    pages: [{ titre: 'Chercher si quelqu’un l’a déjà inventé', dit: 'Google Patents, notre mode d’emploi', url: '/ressources/google-patents' }],
  },
  entreprise: { ligne: 'L’entreprise', picto: 'entreprise', retenir: 'Parler à des clients et faire un essai ne demande pas encore de société. Notez déjà les noms auxquels vous pensez.', selon: { oui: 'Gardez son numéro SIREN à portée de main : les financeurs le demandent.', non: 'Vous avez le temps de trouver le nom. La création se fait en ligne, au Guichet unique.' }, pages: [officielle('inpiEtapes', 'Les étapes de la création')] },

  /* Les clients */
  client: { ligne: 'Votre client',
    picto: 'personne', retenir: 'Un petit groupe précis est plus facile à convaincre que « tout le monde ». Vous élargirez ensuite.',
    selon: {
      'Des entreprises': 'Précisez la taille et le métier. « Les garages de moins de dix salariés » se trouvent, « les entreprises » non.',
      'Des hôpitaux et des cliniques': 'Nommez le service. Une pharmacie d’hôpital et un bloc opératoire n’ont pas les mêmes besoins.',
      'Des laboratoires': 'Dites s’ils sont publics ou privés : ils n’achètent pas de la même façon.',
      'Des commerces': 'Partez d’un seul type de commerce, et allez en voir cinq près de chez vous.',
      'Des collectivités': 'Une commune, un département et une région décident différemment. Prenez-en un pour commencer.',
      'Des particuliers': 'Décrivez leur situation plutôt que leur âge : « ceux qui rentrent d’une opération du genou ».',
    },
    pages: [officielle('annuaire', 'Trouver des entreprises d’un métier et d’une région')],
  },
  probleme: { ligne: 'Son problème',
    picto: 'besoin', retenir: 'Décrivez leur journée, pas votre solution. Le lecteur doit reconnaître la situation.',
    selon: {
      'Ils perdent trop de temps.': 'Ajoutez combien, et sur quelle tâche : « une heure par jour à recopier des mesures ».',
      'Ils dépensent trop d’argent.': 'Ajoutez le montant et ce qu’il paie. C’est lui qui rendra votre prix acceptable.',
      'Ils font des erreurs.': 'Racontez une erreur réelle et ce qu’elle a coûté.',
      'Ils ne trouvent pas l’information.': 'Dites où ils la cherchent aujourd’hui, et combien de temps.',
      'Ils prennent un risque.': 'Dites lequel, et qui en répond si l’accident arrive.',
      'Leur travail est trop compliqué.': 'Comptez les étapes. Le nombre parle plus que l’adjectif.',
    },
    pages: [officielle('entretiens', 'Comprendre pourquoi un client achète')],
  },
  actuel: { ligne: 'Aujourd’hui',
    picto: 'cahier', retenir: 'Ce qu’ils utilisent déjà est votre premier concurrent, même si c’est une feuille de papier.',
    selon: {
      'Un cahier': 'Un cahier ne coûte presque rien et ne tombe jamais en panne. Dites ce que vous faites de mieux.',
      'Un tableur': 'Un tableur est déjà payé et chacun l’arrange à sa façon. Reprendre leurs fichiers aidera à les convaincre.',
      'Un logiciel': 'Demandez ce qu’ils n’utilisent jamais dedans. Vous saurez quoi ne pas construire.',
      'Un appareil': 'Demandez quand il sera remplacé : c’est le bon moment pour proposer le vôtre.',
      'Un prestataire': 'Demandez une facture. Elle donne le prix que le client accepte déjà.',
      'Un travail à la main': 'Observez la tâche une fois en entier, montre en main.',
    },
    pages: [officielle('etudeMarche', 'Repérer les concurrents directs et indirects')],
  },
  moment: { ligne: 'Fréquence',
    picto: 'agenda', retenir: 'Plus un problème revient souvent, plus vite le client voit l’effet de votre solution.',
    selon: {
      'Plusieurs fois par jour': 'Chaque geste compte : une minute gagnée l’est plusieurs fois dans la journée.',
      'Tous les jours': 'Votre solution entre dans une habitude. Elle doit être au moins aussi simple que l’ancienne.',
      'Chaque semaine': 'Assez souvent pour agacer, assez rarement pour oublier le mode d’emploi : restez simple.',
      'Chaque mois': 'Regardez ce qui se passe ce jour-là : une clôture, un contrôle, une livraison.',
      'Quelques fois par an': 'Un problème rare se vend bien s’il coûte cher à chaque fois. Cherchez ce coût.',
    },
    pages: [officielle('questionnaire', 'Écrire un questionnaire pour vérifier la fréquence')],
  },
  limites: { ligne: 'Ce qui le gêne',
    picto: 'erreur', retenir: 'Reprenez les mots de vos clients. Ce sont ceux qu’ils liront avec attention.',
    selon: {
      'Trop lent': 'Chronométrez la tâche avec un client. Une durée mesurée convainc mieux qu’un adjectif.',
      'Trop cher': 'Demandez ce que le client paie aujourd’hui. Ce montant vous aide à fixer votre prix.',
      'Trop compliqué': 'Regardez quelqu’un s’en servir sans l’aider. Notez l’endroit où il s’arrête.',
      'Source d’erreurs': 'Demandez le récit de la dernière erreur : ce qui s’est passé, et ce qu’elle a coûté.',
      'Pas assez précis': 'Demandez quelle précision leur suffit. Au-delà, ils ne paieront pas plus.',
      'Difficile à partager': 'Demandez qui a besoin de l’information, et comment elle lui arrive aujourd’hui.',
    },
    pages: [{ titre: 'Voir comment d’autres décrivent le même problème', dit: 'Google Patents, notre mode d’emploi', url: '/ressources/google-patents' }],
  },
  consequence: { ligne: 'Ce qu’il risque',
    picto: 'argent', retenir: 'La conséquence fixe la valeur : personne ne paie 1 000 € pour éviter une perte de 100 €.',
    selon: {
      'Du temps perdu': 'Multipliez les heures perdues par le coût d’une heure de travail : vous obtenez un montant.',
      'De l’argent perdu': 'Un montant par an se compare directement à votre prix.',
      'Des erreurs': 'Dites qui les corrige, et combien de temps cela prend.',
      'Des clients mécontents': 'Cherchez combien partent, ou combien réclament.',
      'Des décisions tardives': 'Donnez un exemple : quelle décision, avec combien de jours de retard ?',
      'Un risque pour la sécurité': 'Cherchez si une règle oblige déjà à l’éviter. Elle devient un argument.',
    },
    pages: [officielle('prix', 'Fixer un prix en partant de la valeur et des coûts')],
  },
  promesse: { ligne: 'Votre promesse',
    picto: 'fusee', retenir: 'Dites ce que le client pourra faire, pas comment votre solution marche.',
    selon: {
      'de gagner du temps': 'Précisez dès que vous le pouvez : « de préparer un audit en une heure ».',
      'de dépenser moins': 'Précisez sur quoi : l’énergie, les déplacements, les produits jetés.',
      'de faire moins d’erreurs': 'Précisez lesquelles : une saisie, un dosage, une livraison.',
      'de décider plus vite': 'Précisez quelle décision, et qui la prend.',
    },
  },
  decide: { ligne: 'Qui achète', picto: 'groupe', retenir: 'Celui qui s’en sert veut du confort, celui qui paie regarde le prix. Préparez un argument pour chacun.', pages: [officielle('etudeMarche', 'Distinguer le client de l’utilisateur')] },
  autres: { ligne: 'Autres solutions', picto: 'balance', retenir: 'Reconnaissez ce que les autres font bien. Un dossier sans concurrent inquiète plus qu’il ne rassure.', pages: [officielle('annuaire', 'Vérifier l’activité d’un concurrent français'), officielle('prix', 'Relever les prix des concurrents')] },
  taille: { ligne: 'Votre marché', picto: 'cible', retenir: 'Comptez les clients un par un avant de parler de millions : combien sont-ils, et combien pouvez-vous en appeler ?', pages: [officielle('inseeSecteurs', 'Le nombre d’entreprises de chaque secteur')] },
  terrain: { ligne: 'Vos échanges', picto: 'bulles', retenir: 'Laissez parler. Si vous présentez votre solution trop tôt, on vous répondra par politesse.', pages: [officielle('entretiens', 'Préparer et mener un entretien'), officielle('questionnaire', 'Écrire un questionnaire')] },

  /* La protection */
  droits: {
    ligne: 'À qui est le résultat', picto: 'cle', retenir: 'Une invention montrée au public n’est plus nouvelle, et ne peut plus être brevetée. Protégez d’abord, publiez ensuite.',
    selon: { 'publication oui': 'Une conférence, un article ou un salon rendent l’invention publique. Voyez le service de valorisation avant la date.', 'publication non': 'Gardez ce rythme : le dépôt d’abord, l’article ensuite.' },
    pages: [officielle('inpiCriteres', 'Les trois critères d’un brevet'), ici('/qui-contacter', 'Trouver le service de valorisation à appeler')],
  },
  propriete: {
    ligne: 'Ce qui est à vous', picto: 'cle', retenir: 'Faites la liste : le nom, le code, les images, les textes. En face de chacun, écrivez qui l’a fait.',
    selon: { 'tiers oui': 'Gardez la licence de chaque élément. Elle dit si vous avez le droit de le vendre.', 'titulaire oui': 'Rangez les contrats au même endroit. Un investisseur les demandera.' },
    pages: [officielle('logicielDroit', 'Code écrit par un prestataire : à qui est-il ?')],
  },
  titres: {
    ligne: 'Brevet', picto: 'bouclier', retenir: 'Le brevet n’est pas la seule protection. Le secret peut suffire, si vous savez le garder.',
    selon: { 'brevet oui': 'Notez la date de dépôt et les pays couverts. Un partenaire commence par là.', 'publication oui': 'Dites ce que votre produit fait. Gardez pour vous comment il le fait.' },
    pages: [officielle('inpiSecret', 'Douze conseils pour protéger une innovation'), ici('/ressources/prime-inventeur', 'Calculer la prime de l’inventeur')],
  },
  accords: {
    ligne: 'Droits et licence', picto: 'licence', retenir: 'Un brevet permet d’interdire aux autres. Il ne garantit pas que vous pouvez vendre : un autre brevet peut vous en empêcher.',
    pages: [officielle('inpiLiberte', 'Vendre sans enfreindre le brevet d’un autre'), ici('/ressources/contrats-types', 'Des modèles de contrats officiels')],
  },
  voie: {
    ligne: 'Votre voie', picto: 'fusee', retenir: 'Créer une entreprise n’est pas la seule façon d’amener un résultat jusqu’au marché.',
    selon: {
      startup: 'Demandez-vous qui dirigera l’entreprise tous les jours. Ce n’est pas toujours l’inventeur.',
      licence: 'Listez dix entreprises qui vendent déjà à vos futurs clients. Ce sont vos premiers appels.',
      codeveloppement: 'Écrivez dès le départ à qui appartiendront les résultats obtenus ensemble.',
      maturation: 'Écrivez les deux ou trois essais qui feraient changer votre décision.',
      combinaison: 'Une licence exclusive peut bloquer les autres voies. Regardez ce point en premier.',
    },
    pages: [ici('/qui-contacter', 'Trouver qui peut vous conseiller')],
  },
  regles: {
    ligne: 'Autorisations', picto: 'mairie', retenir: 'Vérifiez avant de signer un bail ou d’acheter une machine.',
    selon: {
      oui: 'Un diplôme, une expérience ou une autorisation peuvent être exigés. Vérifiez que vous remplissez les conditions avant le lancement.',
      non: 'Agent immobilier, coiffeur, boulanger, architecte : des métiers courants sont réglementés. Regardez la liste une fois.',
      inconnu: 'Agent immobilier, coiffeur, boulanger, architecte : des métiers courants sont réglementés. Regardez la liste une fois.',
    },
    pages: [officielle('reglementee', 'Savoir si une activité est réglementée')],
  },

  /* Les ventes */
  vente: {
    ligne: 'Façon de vendre', picto: 'commerce', retenir: 'Plusieurs façons peuvent se compléter. Commencez par vendre la plus simple à expliquer.',
    selon: {
      vente: 'Chaque vente est à refaire. Demandez-vous ce que le même client pourrait racheter.',
      abonnement: 'L’argent rentre lentement au début, puis s’ajoute mois après mois. Surveillez combien de clients partent.',
      prestation: 'Vos ventes dépendent du temps disponible. Comptez les jours que vous pouvez vraiment vendre.',
      licence: 'Peu de contrats, mais longs à signer. Prévoyez de quoi tenir jusqu’au premier.',
      usage: 'Le client paie peu pour essayer. En échange, vos recettes varient d’un mois à l’autre.',
    },
    pages: [officielle('evoluer', 'Changer de modèle quand le premier ne marche pas')],
  },
  prix: { ligne: 'Prix et volume', picto: 'argent', retenir: 'Partez de ce que le problème coûte au client. Vérifiez ensuite que ce prix couvre vos dépenses.', pages: [officielle('prix', 'Quatre façons de fixer un prix')] },
  canaux: {
    ligne: 'Premiers clients', picto: 'megaphone', retenir: 'Deux moyens bien suivis valent mieux que huit essayés une fois.',
    selon: {
      'Mon réseau': 'Écrivez à vingt personnes, une par une. Demandez-leur à qui en parler, pas d’acheter.',
      'Le démarchage direct': 'Préparez une seule question sur leur problème. Présentez votre solution après la réponse.',
      'Les salons et congrès': 'Prenez vos rendez-vous avant d’y aller. Sur place, tout le monde est occupé.',
      'Un site internet': 'Une page suffit : le problème, votre réponse, un moyen de vous joindre.',
      'Les réseaux sociaux': 'Prenez celui où vos clients sont déjà, et racontez ce que vous apprenez.',
      'Des revendeurs': 'Demandez leur marge avant de fixer votre prix.',
      'Les appels d’offres': 'Lisez-en trois anciens. Vous saurez quels papiers préparer.',
      'Le bouche-à-oreille': 'Demandez à chaque client content un nom, et la permission de citer le sien.',
    },
    pages: [officielle('premiersClients', 'Trouver ses premiers clients')],
  },
  cout: { ligne: 'Coût d’une vente', picto: 'balance', retenir: 'Entre professionnels, le délai de paiement est en principe de 30 jours. Un contrat peut prévoir plus. Comptez cette attente.', pages: [officielle('delaiPaiement', 'Les délais de paiement entre professionnels')] },
  partenaires: {
    ligne: 'Partenaires', picto: 'groupe', retenir: 'Un bon partenaire gagne quelque chose lui aussi. Écrivez quoi.',
    selon: {
      'Un fournisseur': 'Trouvez-en un deuxième avant d’en avoir besoin.',
      'Un sous-traitant': 'Écrivez dans le contrat à qui appartient ce qu’il fabrique ou programme.',
      'Un distributeur': 'Demandez ce qu’il vend déjà. Votre produit doit compléter les autres, pas les gêner.',
      'Un client pilote': 'Fixez une date de fin et ce que vous mesurerez ensemble.',
      'Un laboratoire': 'Réglez la propriété des résultats avant le premier essai.',
      'Un incubateur': 'Demandez à parler à deux entreprises qu’il a accompagnées.',
      'Une fédération professionnelle': 'Elle connaît le nombre de vos clients et leurs réunions. Commencez par ces deux questions.',
    },
    pages: [officielle('annuaire', 'Regarder une entreprise avant de signer'), ici('/ressources/trouver-un-partenaire', 'Chercher un partenaire de recherche')],
  },
  moyens: { ligne: 'Activités et moyens', picto: 'engrenage', retenir: 'Faites vous-même ce qui vous distingue. Le reste peut s’acheter.', pages: [officielle('evoluer', 'Dessiner son activité en neuf cases')] },

  /* L'argent */
  caisse: { ligne: 'Argent disponible', picto: 'argent', retenir: 'Comptez seulement ce qui est sur le compte. Une promesse ne paie pas une facture.', pages: [officielle('tresorerie', 'Suivre son argent mois par mois')] },
  depenses: { ligne: 'Dépenses', picto: 'cahier', retenir: 'Pensez aux petites dépenses : assurance, banque, comptable, déplacements.', pages: [officielle('urssaf', 'Calculer le coût complet d’un salaire')] },
  equipe: {
    ligne: 'Équipe', picto: 'groupe', retenir: 'Vous êtes deux associés ? Évitez de partager à 50/50 : en cas de désaccord, personne ne pourrait trancher.',
    selon: {
      'Direction générale': 'Une seule personne doit pouvoir trancher. Dites laquelle dès maintenant.',
      'Direction technique': 'Demandez qui prend le relais si cette personne s’absente un mois.',
      Commercial: 'Au début, le premier vendeur est souvent un fondateur. Personne ne connaît mieux le projet.',
      'Responsable produit': 'Cette personne dit non à la plupart des demandes. C’est son travail.',
      Ingénieur: 'Donnez-lui un essai court et payé avant de l’embaucher.',
      'Fondateur scientifique': 'Écrivez combien de jours par semaine il ou elle peut donner au projet.',
    },
    pages: [officielle('associes', 'Bien s’entendre avec ses associés')],
  },
  achats: { ligne: 'Gros achats', picto: 'camion', retenir: 'Avant d’acheter, regardez si vous pouvez louer ou attendre. L’argent gardé vous laisse du temps.', pages: [officielle('planFinancement', 'Lister ce qu’il faut payer au départ')] },
  fonds: {
    ligne: 'Financements', picto: 'mairie', retenir: 'Une demande n’est pas une réponse. L’outil ne compte que l’argent confirmé.',
    selon: {
      apport: 'Il montre que vous prenez une part du risque. Gardez de quoi vivre à côté.',
      subvention: 'Demandez quand elle est versée : avant ou après vos dépenses. Votre trésorerie en dépend.',
      pret: 'Il se rembourse même si les ventes tardent. Demandez à partir de quel mois.',
      capital: 'Un investisseur devient votre associé. Il partage les gains, et les décisions.',
    },
    pages: [officielle('financer', 'Combiner plusieurs sources d’argent')],
  },
  cherche: { ligne: 'Montant cherché', picto: 'cible', retenir: 'Donnez le montant et ce qu’il paie : « 40 000 € pour deux salaires pendant six mois, et un prototype ».', pages: [officielle('planFinancement', 'Mettre les besoins face aux ressources'), ici('/financement/comparer', 'Comparer les aides entre elles')] },

  /* Les aides */
  lieu: { ligne: 'Domaine et région', picto: 'globe', retenir: 'Une partie des aides dépend de votre région. L’adresse de l’entreprise compte donc.', pages: [ici('/financement/trouver', 'Chercher une aide pas à pas')] },
  situation: {
    ligne: 'Votre situation', picto: 'personne', retenir: 'Lisez d’abord la ligne « qui peut demander ». Elle vous évite un dossier inutile.',
    selon: {
      doctorant: 'Parlez-en à votre école doctorale : le projet doit rester compatible avec la thèse.',
      postdoc: 'Regardez la date de fin de votre contrat. Une demande se prépare des mois avant.',
      chercheur: 'Demandez à votre employeur quelle autorisation il vous faut pour participer à une entreprise.',
      equipe: 'Désignez une seule personne pour suivre les demandes d’aide.',
      entrepreneur: 'Vérifiez l’âge et la taille maximum de l’entreprise dans chaque règlement.',
    },
    pages: [ici('/carriere/metiers-et-parcours', 'Voir les métiers et les parcours possibles')],
  },
  nouveaute: {
    ligne: 'Technologie nouvelle', picto: 'recherche', retenir: 'La recherche ne se limite pas aux laboratoires. Une entreprise peut en faire aussi.',
    selon: { oui: 'Le crédit d’impôt recherche couvre la recherche fondamentale, la recherche appliquée et le développement expérimental.', non: 'Cela n’enlève rien au projet. L’outil écarte les aides réservées à la recherche.' },
    pages: [officielle('cir', 'Le crédit d’impôt recherche')],
  },
  retenir: { ligne: 'Aides gardées', picto: 'agenda', retenir: 'Gardez-en deux ou trois, et notez leurs dates limites. Chaque dossier demande du temps.', pages: [ici('/financement/calendrier', 'Les dates limites des appels')] },

  /* Le planning */
  planning: { ligne: 'Tâches', picto: 'agenda', retenir: 'Un planning sert à voir ce qui bloque la suite. Les dates changeront, l’ordre beaucoup moins.' },
  jalons: {
    ligne: 'Dates clés', picto: 'drapeau', retenir: 'Une date clé se vérifie par une preuve : un contrat signé, une facture, un essai réussi.',
    selon: {
      'Premier entretien client': 'Prenez ce rendez-vous cette semaine. Il ne demande aucun produit.',
      'Preuve de concept documentée': 'Datez le rapport et gardez les données brutes.',
      'Premier partenaire intéressé': 'Demandez une lettre d’intérêt : quelques lignes, signées.',
      'Propriété intellectuelle clarifiée': 'Demandez une réponse écrite. Un accord oral ne se montre pas à un investisseur.',
      'Premier financement confirmé': 'Attendez la convention signée avant de dépenser.',
      'Premier pilote': 'Écrivez à l’avance ce qui en ferait un succès.',
      'Première vente': 'Une seule facture suffit. Elle prouve que quelqu’un accepte de payer.',
    },
  },
  risques: {
    ligne: 'Risques', picto: 'bouclier', retenir: 'Un risque nommé, avec une réponse, rassure plus qu’un dossier sans risque.',
    selon: {
      'Un retard technique': 'Préparez une version plus petite, à livrer si la grande prend du retard.',
      'Un financement refusé': 'Écrivez ce que vous feriez avec la moitié de la somme.',
      'Un client important qui se retire': 'Regardez la part de vos ventes qui dépend de lui.',
      'Un recrutement difficile': 'Cherchez qui pourrait faire ce travail quelques jours par mois.',
      'Un concurrent plus rapide': 'Dites ce que vos clients perdraient en vous quittant.',
      'Une autorisation qui tarde': 'Listez ce que vous pouvez faire sans elle, et commencez par là.',
    },
  },

  /* Le dossier */
  document: { ligne: 'Documents', picto: 'cahier', retenir: 'Le résumé se lit en premier. Deux pages au plus, écrites à la fin.', pages: [officielle('resume', 'Six conseils pour écrire le résumé'), officielle('businessPlan', 'Ce que contient un business plan')] },
};
/** Le titre du portrait, étape par étape. */
export const PORTRAITS: Record<CleEtape, string> = { idee: 'La carte de votre projet', clients: 'Le portrait de votre client', protection: 'Votre protection', ventes: 'Vos ventes', argent: 'Votre argent', aides: 'Votre profil pour les aides', planning: 'Votre calendrier', dossier: 'Votre dossier' };
export const pagesDe = (q: CleQuestion, p: Projet) => (RICHES[q].pages ?? []).filter((x) => !x.labo || !horsRecherche(p));

/** Les réponses toutes faites présentes dans un texte, dans l'ordre où elles y sont. */
export const presentes = (l: Image[], texte: string) => l.map(([x]) => x).filter((x) => texte.includes(x)).sort((a, b) => texte.indexOf(a) - texte.indexOf(b));
/** Les réponses données, de la première à la dernière, telles que `selon` les nomme. */
function dites(q: CleQuestion, p: Projet): string[] {
  const s = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0];
  const pi = (...l: (keyof Projet['pi'])[]) => l.map((k) => `${k} ${p.pi[k]}`);
  switch (q) {
    case 'nature': return [p.nature];
    case 'stade': return [p.resultat.stade];
    case 'vendre': return presentes(RECUS, p.resultat.solution);
    case 'forme': return enPuces(p.resultat.type);
    case 'prouve': return presentes(PREUVES, p.resultat.demontre);
    case 'incertain': return presentes(DOUTES, p.resultat.incertitudes);
    case 'entreprise': return [p.entrepriseCreee];
    case 'client': return [s?.nom ?? '', ...p.segments.filter((x) => x !== s).map((x) => x.nom)];
    case 'probleme': return presentes(PROBLEMES, p.resultat.probleme);
    case 'actuel': return p.concurrents.map((c) => c.nom);
    case 'moment': return [s?.frequence ?? ''];
    case 'limites': return enPuces(s?.limites ?? '');
    case 'consequence': return enPuces(s?.consequence ?? '');
    case 'promesse': return enSuite(p.proposition.benefice);
    case 'droits': return pi('origine', 'publication');
    case 'propriete': return pi('titulaire', 'tiers');
    case 'titres': return pi('brevet', 'publication');
    case 'voie': return [p.voie];
    case 'regles': return [p.secteurReglemente];
    case 'vente': return p.finance.revenus.map((r) => r.modele);
    case 'canaux': return [...p.canevas.canaux];
    case 'partenaires': return [...p.canevas.partenaires];
    case 'equipe': return p.equipe.map((m) => m.role);
    case 'fonds': return p.finance.financements.map((f) => f.type);
    case 'situation': return [p.porteur];
    case 'nouveaute': return [p.rd];
    case 'jalons': return p.taches.filter((t) => t.type === 'jalon').map((t) => t.titre);
    case 'risques': return p.risques.map((r) => r.titre);
    default: return [];
  }
}
/** Le conseil : celui de la dernière réponse cliquée, sinon celui de la question. */
export function conseil(q: CleQuestion, p: Projet): string {
  const r = RICHES[q]; const selon = Object.entries(r.selon ?? {});
  for (const x of dites(q, p).reverse()) { const c = selon.find(([k]) => pareil(k, x)); if (c) return c[1]; }
  return r.retenir;
}
