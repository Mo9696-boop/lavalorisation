/**
 * Les salons, congrès et rencontres utiles à la valorisation
 * (page /ressources/evenements et /evenements.ics, 2026-12-28, demande du
 * propriétaire).
 *
 * Règle zéro : la date et le lieu sont ceux du site officiel de
 * l'organisateur, ouvert le 28 décembre 2026. Un événement dont le site
 * officiel n'affiche pas encore les dates 2027 n'est pas dans la liste
 * (European Deeptech Week, Rendez-vous Carnot, congrès du Réseau
 * C.U.R.I.E. : pages lues ou refusées ce jour-là, sans date 2027).
 * Les événements passés disparaissent seuls dans le navigateur.
 */

export const LU_LE = '28 et 29 décembre 2026';

export const THEMES = {
  deeptech: 'Deeptech et création d’entreprise',
  sante: 'Santé et biotechnologies',
  numerique: 'Numérique et IA',
  industrie: 'Industrie et matériaux',
  environnement: 'Énergie et environnement',
  metier: 'Transfert de technologie',
  docteurs: 'Docteurs et doctorants',
} as const;
export type Theme = keyof typeof THEMES;

export interface Evenement {
  id: string;
  nom: string;
  /** AAAA-MM-JJ, premier et dernier jour. */
  debut: string;
  fin: string;
  /** Jours précis, quand les séances ne se suivent pas. */
  seances?: string[];
  lieu: string;
  ville: string;
  /** Pays, seulement hors de France. */
  pays?: string;
  theme: Theme;
  ce: string;
  site: string;
}

export const EVENEMENTS: Evenement[] = [
  {
    id: 'first-ticket-2027', nom: 'First Ticket : dernier jour pour candidater', debut: '2027-01-05', fin: '2027-01-05',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'La première édition d’un concours pour les étudiants, jeunes diplômés, doctorants et post-doctorants qui montent leur start-up, organisé par le fonds Campus Fund.',
    site: 'https://pepite-normandie.pepitizy.fr/fr/events/projects/details/1183',
  },
  {
    id: 'lille-webinaire-programme-2027', nom: 'Webinaire : « Entrepreneuriat, pourquoi pas ? »', debut: '2027-01-06', fin: '2027-01-06',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'À 13 h, le Collège doctoral de Lille présente son programme de formation à l’entrepreneuriat pour les doctorants : calendrier et inscriptions.',
    site: 'https://pui-lille.univ-lille.fr/actions-pui/entrepreneuriat-pourquoi-pas',
  },
  {
    id: 'parcours-valorisation-saclay-2027', nom: 'Parcours Valorisation de Paris-Saclay', debut: '2027-01-12', fin: '2027-03-09',
    seances: ['2027-01-12', '2027-01-19', '2027-02-02', '2027-02-03', '2027-03-03', '2027-03-08', '2027-03-09'],
    lieu: 'Bâtiment 660, avenue des Sciences', ville: 'Gif-sur-Yvette', theme: 'docteurs',
    ce: 'Six modules : brevets, marketing de l’innovation, contrats, transfert et création d’entreprise. Ouvert aux doctorants et aux personnels de recherche ; payant pour les personnels extérieurs. Le dernier module existe en anglais les 19 et 20 avril.',
    site: 'https://sciencessociete.universite-paris-saclay.fr/agenda/parcours-valorisation-nouvelle-edition-2027/',
  },
  {
    id: 'phd-impact-nancy-2027', nom: 'PhD Impact Transfert, Nancy', debut: '2027-01-22', fin: '2027-01-22',
    lieu: 'Bâtiment CNRS/INIST, technopôle de Brabois', ville: 'Vandœuvre-lès-Nancy', theme: 'docteurs',
    ce: 'Une matinée pour comprendre le concours i-PhD : témoignages de lauréats, propriété intellectuelle, marché, puis un entretien individuel pour bâtir son dossier. Inscription obligatoire.',
    site: 'https://doctorat.univ-lorraine.fr/fr/actualites/phd-impact-transfert-2027',
  },
  {
    id: 'pepites-des-pepite-2027', nom: 'Pépites des Pépite : dernier jour pour candidater', debut: '2027-02-05', fin: '2027-02-05',
    lieu: 'En ligne', ville: 'En ligne', theme: 'deeptech',
    ce: 'Un concours pour les anciens étudiants-entrepreneurs d’un Pépite. Les candidatures ouvrent le 4 janvier et ferment le 5 février à midi ; le grand oral a lieu le 30 mars.',
    site: 'https://pepite-normandie.pepitizy.fr/fr/events/projects/details/1229',
  },
  {
    id: 'compedoc-lille-2027', nom: 'CompéDoc, lancement du programme', debut: '2027-02-17', fin: '2027-02-17',
    lieu: 'Collège doctoral de Lille', ville: 'Lille', theme: 'docteurs',
    ce: 'Jusqu’en juin, les doctorants lillois construisent leur portfolio de compétences avec un référent, et peuvent suivre deux ateliers de l’Apec. Cette demi-journée est obligatoire.',
    site: 'https://doctorat.univ-lille.fr/college-doctoral/formations/compedoc/',
  },
  {
    id: 'lille-entrepreneurial-project-2027', nom: 'Entrepreneurial project, formation en anglais', debut: '2027-03-30', fin: '2027-03-31',
    lieu: 'Université de Lille', ville: 'Lille', theme: 'docteurs',
    ce: 'Deux jours en anglais pour les doctorants : repérer un marché, tester un prototype, construire un modèle économique et présenter son projet.',
    site: 'https://pui-lille.univ-lille.fr/actions-pui/entrepreneuriat-pourquoi-pas',
  },
  {
    id: 'lille-orienter-creer-2027', nom: 'S’orienter pour créer une entreprise', debut: '2027-05-18', fin: '2027-05-18',
    lieu: 'Université de Lille', ville: 'Lille', theme: 'docteurs',
    ce: 'Une formation du Collège doctoral de Lille pour connaître les structures qui aident à créer une entreprise issue de la recherche, et choisir la sienne.',
    site: 'https://doctorat.univ-lille.fr/college-doctoral/formations/innovation-entrepreneuriat/',
  },
  {
    id: 'blue-day-algues-2027', nom: 'Blue Day : les algues là où on ne les attend pas', debut: '2027-01-08', fin: '2027-01-08',
    lieu: 'Rennes', ville: 'Rennes', theme: 'environnement',
    ce: 'Une journée du Pôle Mer Bretagne Atlantique consacrée aux usages inattendus des algues.',
    site: 'https://www.pole-mer-bretagne-atlantique.com/',
  },
  {
    id: 'sival-2027', nom: 'SIVAL', debut: '2027-01-12', fin: '2027-01-14',
    lieu: 'Parc des Expositions', ville: 'Angers', theme: 'environnement',
    ce: 'Le salon international des techniques de productions végétales.',
    site: 'https://www.sival-angers.com/',
  },
  {
    id: 'forum-atlantique-2027', nom: 'Forum stratégique de l’Atlantique', debut: '2027-01-15', fin: '2027-01-15',
    lieu: 'Le Quartz', ville: 'Brest', theme: 'environnement',
    ce: 'Une rencontre organisée par les Pôles Mer, la FMES et Le Télégramme.',
    site: 'https://www.pole-mer-bretagne-atlantique.com/',
  },
  {
    id: 'deeptech-tour-nantes-2027', nom: 'Deeptech Tour, étape de Nantes', debut: '2027-01-19', fin: '2027-01-19',
    lieu: 'Halle 6, Nantes Université', ville: 'Nantes', theme: 'deeptech',
    ce: 'La tournée de Bpifrance réunit chercheurs, start-up, industriels et investisseurs d’un territoire. Huit étapes sont prévues jusqu’en décembre 2027.',
    site: 'https://evenements.bpifrance.fr/e/deeptech-tour-2026',
  },
  {
    id: 'atelier-mer-sete-2027', nom: 'Atelier : financer son innovation en Occitanie', debut: '2027-01-19', fin: '2027-01-19',
    lieu: 'Sète', ville: 'Sète', theme: 'environnement',
    ce: 'Un après-midi du Pôle Mer Méditerranée sur les aides à l’innovation dans la région.',
    site: 'https://polemermediterranee.com/evenements/',
  },
  {
    id: 'hyvolution-2027', nom: 'Hyvolution Paris', debut: '2027-01-19', fin: '2027-01-21',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'environnement',
    ce: 'Le salon international de l’hydrogène, organisé avec France Hydrogène.',
    site: 'https://paris.hyvolution.com/fr',
  },
  {
    id: 'atlanpole-collaborer-2027', nom: 'Oser collaborer avec la recherche en 2027', debut: '2027-01-22', fin: '2027-01-22',
    lieu: 'Atelier d’Atlanpole', ville: 'Nantes', theme: 'metier',
    ce: 'Un atelier où des chercheurs, des entrepreneurs et des acteurs de la valorisation croisent leurs regards.',
    site: 'https://www.atlanpole.fr/evenements/',
  },
  {
    id: 'forum-innovation-sante-2027', nom: 'Forum d’innovation en santé', debut: '2027-01-22', fin: '2027-01-22',
    lieu: 'PariSanté Campus', ville: 'Paris', theme: 'sante',
    ce: 'Une conférence de France Biotech sur la souveraineté sanitaire européenne et le numérique.',
    site: 'https://france-biotech.fr/agenda/23947/',
  },
  {
    id: 'atelier-mer-la-seyne-2027', nom: 'Atelier : les bases de la levée de fonds', debut: '2027-01-26', fin: '2027-01-26',
    lieu: 'Base Ifremer, Brégaillon', ville: 'La Seyne-sur-Mer', theme: 'environnement',
    ce: 'Un après-midi du Pôle Mer Méditerranée sur le financement privé.',
    site: 'https://polemermediterranee.com/evenements/',
  },
  {
    id: 'pharmapack-2027', nom: 'Pharmapack Europe', debut: '2027-01-27', fin: '2027-01-28',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'sante',
    ce: 'Le salon européen de l’emballage pharmaceutique et de l’administration des médicaments.',
    site: 'https://www.pharmapackeurope.com/',
  },
  {
    id: 'photonics-west-2027', nom: 'SPIE Photonics West', debut: '2027-01-30', fin: '2027-02-04',
    lieu: 'San Francisco', ville: 'San Francisco', pays: 'États-Unis', theme: 'industrie',
    ce: 'Congrès et exposition d’optique et de photonique.',
    site: 'https://spie.org/',
  },
  {
    id: 'tech-fest-2027', nom: 'tech&fest', debut: '2027-02-03', fin: '2027-02-04',
    lieu: 'Alpexpo', ville: 'Grenoble', theme: 'deeptech',
    ce: 'Un salon deeptech avec exposition, conférences et rendez-vous d’affaires entre chercheurs, dirigeants et investisseurs.',
    site: 'https://www.tech-fest.fr/',
  },
  {
    id: 'ocean-btob-2027', nom: 'Ocean BtoB', debut: '2027-02-11', fin: '2027-02-12',
    lieu: 'Palais des Congrès le 11, en ligne le 12', ville: 'Lorient', theme: 'environnement',
    ce: 'Des rendez-vous d’affaires sur les technologies de la mer, ouverts aux entreprises et aux start-up. Inscription jusqu’au 9 février.',
    site: 'https://www.oceanbtob.com/',
  },
  {
    id: 'autm-2027', nom: 'Congrès annuel de l’AUTM', debut: '2027-02-21', fin: '2027-02-24',
    lieu: 'San Diego', ville: 'San Diego', pays: 'États-Unis', theme: 'metier',
    ce: 'La rencontre annuelle de l’association américaine des professionnels du transfert de technologie.',
    site: 'https://autm.net/',
  },
  {
    id: 'salon-agriculture-2027', nom: 'Salon International de l’Agriculture', debut: '2027-02-27', fin: '2027-03-07',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'environnement',
    ce: 'Neuf jours de rencontres avec le monde agricole.',
    site: 'https://www.salon-agriculture.com/fr-FR',
  },
  {
    id: '4yfn-2027', nom: '4YFN', debut: '2027-03-01', fin: '2027-03-04',
    lieu: 'Fira Gran Via', ville: 'Barcelone', pays: 'Espagne', theme: 'deeptech',
    ce: 'Le rendez-vous des start-up et des investisseurs, au même endroit et aux mêmes dates que le congrès mondial du mobile.',
    site: 'https://www.4yfn.com/',
  },
  {
    id: 'jec-world-2027', nom: 'JEC World', debut: '2027-03-02', fin: '2027-03-04',
    lieu: 'Paris Nord Villepinte', ville: 'Villepinte', theme: 'industrie',
    ce: 'Le salon international des matériaux composites, de l’aéronautique au bâtiment.',
    site: 'https://www.jec-world.events/',
  },
  {
    id: 'incyber-2027', nom: 'Forum INCYBER Europe', debut: '2027-03-09', fin: '2027-03-11',
    lieu: 'Lille Grand Palais', ville: 'Lille', theme: 'numerique',
    ce: 'Le forum européen de la cybersécurité.',
    site: 'https://europe.forum-incyber.com/',
  },
  {
    id: 'seanergy-2027', nom: 'Seanergy', debut: '2027-03-10', fin: '2027-03-11',
    lieu: 'Montpellier', ville: 'Montpellier', theme: 'environnement',
    ce: 'Éolien en mer, houle, courants et solaire flottant : le forum des énergies marines.',
    site: 'https://www.seanergy-forum.com/',
  },
  {
    id: 'minalogic-2027', nom: 'Minalogic Business Meetings', debut: '2027-03-11', fin: '2027-03-11',
    lieu: 'Grenoble', ville: 'Grenoble', theme: 'numerique',
    ce: 'La convention d’affaires du pôle du numérique en Auvergne-Rhône-Alpes.',
    site: 'https://www.minalogic.com/',
  },
  {
    id: 'global-industrie-2027', nom: 'Global Industrie', debut: '2027-03-15', fin: '2027-03-18',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'industrie',
    ce: 'Le salon des solutions pour l’industrie, utile pour rencontrer des fabricants et des clients industriels.',
    site: 'https://www.global-industrie.com/',
  },
  {
    id: 'cim-2027', nom: 'Congrès International de Métrologie', debut: '2027-03-15', fin: '2027-03-18',
    lieu: 'Lyon', ville: 'Lyon', theme: 'industrie',
    ce: 'Quatre jours sur la mesure et ses usages dans l’industrie et la recherche.',
    site: 'https://www.cfmetrologie.com/fr/',
  },
  {
    id: 'dataquitaine-2027', nom: 'Dataquitaine', debut: '2027-03-17', fin: '2027-03-18',
    lieu: 'Université de Bordeaux le 17, Kedge à Talence le 18', ville: 'Bordeaux', theme: 'numerique',
    ce: 'Dixième édition de la rencontre régionale sur les données et l’intelligence artificielle.',
    site: 'https://www.dataquitaine.org/',
  },
  {
    id: 'forum-labo-paris-2027', nom: 'Forum LABO Paris', debut: '2027-03-23', fin: '2027-03-25',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'sante',
    ce: 'Le salon de la filière du laboratoire. Ses Trophées de l’Innovation récompensent des produits et des services utiles à la recherche et à l’analyse.',
    site: 'https://www.forumlabo.com/',
  },
  {
    id: 'techinnov-2027', nom: 'Techinnov', debut: '2027-03-23', fin: '2027-03-23',
    lieu: 'Parc Floral de Paris', ville: 'Paris', theme: 'deeptech',
    ce: 'Une journée de rendez-vous d’affaires planifiés autour de l’innovation.',
    site: 'https://www.techinnov.events/',
  },
  {
    id: 'west-data-festival-2027', nom: 'West Data Festival', debut: '2027-03-23', fin: '2027-03-25',
    lieu: 'Laval', ville: 'Laval', theme: 'numerique',
    ce: 'Conférences, ateliers et retours d’expérience sur les données et l’intelligence artificielle.',
    site: 'https://www.westdatafestival.fr/',
  },
  {
    id: 'dijinnov-2027', nom: 'Dij’Innov Connect', debut: '2027-03-31', fin: '2027-03-31',
    lieu: 'Dijon', ville: 'Dijon', theme: 'metier',
    ce: 'Le rendez-vous des coopérations de recherche et développement, annoncé par la SATT Sayens.',
    site: 'https://www.sayens.fr/',
  },
  {
    id: 'paris-space-week-2027', nom: 'Paris Space Week', debut: '2027-03-31', fin: '2027-04-01',
    lieu: 'Paris', ville: 'Paris', theme: 'industrie',
    ce: 'Le rendez-vous d’affaires de la filière spatiale.',
    site: 'https://www.paris-space-week.com/',
  },
  {
    id: 'bepositive-2027', nom: 'BePOSITIVE', debut: '2027-03-31', fin: '2027-04-02',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'environnement',
    ce: 'Le salon de la transition énergétique.',
    site: 'https://www.bepositive-events.com/',
  },
  {
    id: 'bio-europe-spring-2027', nom: 'BIO-Europe Spring', debut: '2027-04-05', fin: '2027-04-07',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'sante',
    ce: 'Des rendez-vous entre biotechs, laboratoires pharmaceutiques et investisseurs. Deux jours de rendez-vous en ligne suivent, les 13 et 14 avril.',
    site: 'https://informaconnect.com/bioeurope-spring/',
  },
  {
    id: 'hannover-messe-2027', nom: 'Hannover Messe', debut: '2027-04-05', fin: '2027-04-08',
    lieu: 'Hanovre', ville: 'Hanovre', pays: 'Allemagne', theme: 'industrie',
    ce: 'Le grand salon allemand de l’industrie.',
    site: 'https://www.hannovermesse.de/en/',
  },
  {
    id: 'b-to-health-2027', nom: 'B to Health', debut: '2027-04-06', fin: '2027-04-06',
    lieu: 'Stade Gaston-Gérard', ville: 'Dijon', theme: 'sante',
    ce: 'Rendez-vous d’affaires, conférences et présentations de start-up en santé.',
    site: 'https://btohealth.fr/',
  },
  {
    id: 'investival-2027', nom: 'LSX Investival Europe', debut: '2027-04-06', fin: '2027-04-08',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'sante',
    ce: 'Levée de fonds et investissement en biotechnologie. Le 6 avril est réservé aux entreprises des sciences de la vie.',
    site: 'https://informaconnect.com/investival-europe/',
  },
  {
    id: 'forum-atlanpole-2027', nom: 'Forum Atlanpole', debut: '2027-04-15', fin: '2027-04-15',
    lieu: 'Saint-Herblain', ville: 'Saint-Herblain', theme: 'deeptech',
    ce: 'Le rendez-vous annuel de la technopole Atlanpole, près de Nantes.',
    site: 'https://www.atlanpole.fr/evenements/',
  },
  {
    id: 'forum-clara-2027', nom: 'Forum de la recherche en cancérologie', debut: '2027-04-20', fin: '2027-04-21',
    lieu: 'Isara, Agrapole', ville: 'Lyon', theme: 'sante',
    ce: 'Le Cancéropôle CLARA réunit chercheurs, soignants et acteurs de l’innovation et de la valorisation.',
    site: 'https://www.canceropole-clara.com/',
  },
  {
    id: 'skin-summit-2027', nom: 'Skin Summit', debut: '2027-04-22', fin: '2027-04-23',
    lieu: 'Antibes', ville: 'Antibes', theme: 'sante',
    ce: 'Deux jours d’Eurobiomed sur l’immuno-dermatologie.',
    site: 'https://www.eurobiomed.org/communaute/evenements/',
  },
  {
    id: 'changenow-2027', nom: 'ChangeNOW', debut: '2027-04-26', fin: '2027-04-28',
    lieu: 'Grand Palais', ville: 'Paris', theme: 'environnement',
    ce: 'Un sommet qui présente des solutions pour la planète à des investisseurs et à des entreprises.',
    site: 'https://www.changenow.world/join-changenow-2027/',
  },
  {
    id: 'go-entrepreneurs-paris-2027', nom: 'Go Entrepreneurs Paris', debut: '2027-04-28', fin: '2027-04-29',
    lieu: 'Plenitude Arena', ville: 'Paris', theme: 'deeptech',
    ce: 'L’ancien Salon des Entrepreneurs, pour créer et développer une entreprise.',
    site: 'https://www.go-entrepreneurs.com/',
  },
  {
    id: 'astp-2027', nom: 'Conférence annuelle de l’ASTP', debut: '2027-05-19', fin: '2027-05-21',
    lieu: 'Thessalonique', ville: 'Thessalonique', pays: 'Grèce', theme: 'metier',
    ce: 'La rencontre des professionnels européens du transfert de connaissances.',
    site: 'https://astp4kt.eu/',
  },
  {
    id: 'santexpo-2027', nom: 'SantExpo', debut: '2027-05-25', fin: '2027-05-27',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'sante',
    ce: 'Le salon de la santé, pour rencontrer les hôpitaux et leurs fournisseurs.',
    site: 'https://www.santexpo.com/',
  },
  {
    id: 'hello-tomorrow-2027', nom: 'Hello Tomorrow Summit', debut: '2027-06-02', fin: '2027-06-03',
    lieu: 'Amsterdam', ville: 'Amsterdam', pays: 'Pays-Bas', theme: 'deeptech',
    ce: 'Le sommet de Hello Tomorrow, un réseau mondial de la deeptech qui relie fondateurs, industriels et pouvoirs publics.',
    site: 'https://hello-tomorrow.org/',
  },
  {
    id: 'south-summit-2027', nom: 'South Summit', debut: '2027-06-02', fin: '2027-06-04',
    lieu: 'Madrid', ville: 'Madrid', pays: 'Espagne', theme: 'deeptech',
    ce: 'Une rencontre entre start-up, investisseurs et grandes entreprises.',
    site: 'https://www.southsummit.io/',
  },
  {
    id: 'expobiogaz-2027', nom: 'Expobiogaz', debut: '2027-06-02', fin: '2027-06-03',
    lieu: 'Reims Expo', ville: 'Reims', theme: 'environnement',
    ce: 'Le salon du biogaz et du gaz renouvelable.',
    site: 'https://www.expobiogaz.com/fr',
  },
  {
    id: 'bio-convention-2027', nom: 'BIO International Convention', debut: '2027-06-07', fin: '2027-06-10',
    lieu: 'Philadelphie', ville: 'Philadelphie', pays: 'États-Unis', theme: 'sante',
    ce: 'Le grand congrès américain des biotechnologies.',
    site: 'https://convention.bio.org/',
  },
  {
    id: 'eacr-2027', nom: 'Congrès de l’EACR', debut: '2027-06-14', fin: '2027-06-17',
    lieu: 'Bilbao', ville: 'Bilbao', pays: 'Espagne', theme: 'sante',
    ce: 'Le congrès de l’association européenne de recherche sur le cancer.',
    site: 'https://www.eacr.org/congress',
  },
  {
    id: 'siae-2027', nom: 'Salon du Bourget', debut: '2027-06-14', fin: '2027-06-20',
    lieu: 'Parc des Expositions', ville: 'Le Bourget', theme: 'industrie',
    ce: 'Aéronautique et espace. Les quatre premiers jours sont réservés aux professionnels.',
    site: 'https://www.siae.fr/infos-pratiques/',
  },
  {
    id: 'france-quantum-2027', nom: 'France Quantum', debut: '2027-06-15', fin: '2027-06-15',
    lieu: 'Station F', ville: 'Paris', theme: 'deeptech',
    ce: 'Laboratoires, start-up et industriels de l’écosystème quantique français réunis pendant une journée.',
    site: 'https://www.francequantum.fr/',
  },
  {
    id: 'vivatech-2027', nom: 'VivaTech', debut: '2027-06-16', fin: '2027-06-19',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'deeptech',
    ce: 'Start-up, grandes entreprises et investisseurs, avec des défis et des prix pour les start-up.',
    site: 'https://vivatech.com/',
  },
  {
    id: 'laser-photonics-2027', nom: 'Laser World of Photonics', debut: '2027-06-22', fin: '2027-06-25',
    lieu: 'Munich', ville: 'Munich', pays: 'Allemagne', theme: 'industrie',
    ce: 'Le salon de la photonique, avec un espace consacré aux technologies quantiques.',
    site: 'https://world-of-photonics.com/en/',
  },
  {
    id: 'sifer-2027', nom: 'SIFER', debut: '2027-06-22', fin: '2027-06-24',
    lieu: 'Lille Grand Palais', ville: 'Lille', theme: 'industrie',
    ce: 'Le salon de l’industrie ferroviaire.',
    site: 'https://www.sifer-expo.com/',
  },
  {
    id: 'medinov-2027', nom: 'Medi’Nov Connection', debut: '2027-06-30', fin: '2027-07-01',
    lieu: 'Centre de Congrès', ville: 'Lyon', theme: 'sante',
    ce: 'Le rendez-vous des acteurs du dispositif médical, avec exposition et conférences.',
    site: 'https://www.medinov-connection.com/',
  },
  {
    id: 'techbbq-2027', nom: 'TechBBQ', debut: '2027-09-08', fin: '2027-09-09',
    lieu: 'Bella Center', ville: 'Copenhague', pays: 'Danemark', theme: 'deeptech',
    ce: 'Un rassemblement de fondateurs et de start-up technologiques.',
    site: 'https://techbbq.dk/',
  },
  {
    id: 'space-2027', nom: 'SPACE', debut: '2027-09-14', fin: '2027-09-16',
    lieu: 'Parc Expo', ville: 'Rennes', theme: 'environnement',
    ce: 'Le salon international de l’élevage.',
    site: 'https://www.space.fr/',
  },
  {
    id: 'sido-lyon-2027', nom: 'SIDO Lyon', debut: '2027-09-15', fin: '2027-09-16',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'industrie',
    ce: 'Un salon sur les objets connectés, l’intelligence artificielle, la robotique et la réalité étendue au service des entreprises.',
    site: 'https://www.sido-lyon.com/',
  },
  {
    id: '3d-print-2027', nom: '3D PRINT Lyon', debut: '2027-09-15', fin: '2027-09-16',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'industrie',
    ce: 'L’impression 3D et la fabrication additive, avec un concours de start-up.',
    site: 'https://www.3dprint-exhibition-lyon.com/',
  },
  {
    id: 'go-entrepreneurs-lyon-2027', nom: 'Go Entrepreneurs Lyon', debut: '2027-09-23', fin: '2027-09-23',
    lieu: 'La Sucrière', ville: 'Lyon', theme: 'deeptech',
    ce: 'L’étape lyonnaise de l’ancien Salon des Entrepreneurs.',
    site: 'https://www.go-entrepreneurs.com/',
  },
  {
    id: 'big-data-ai-2027', nom: 'Big Data & AI Paris', debut: '2027-09-29', fin: '2027-09-30',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'numerique',
    ce: 'Le salon professionnel des données et de l’intelligence artificielle.',
    site: 'https://www.bigdataparis.com/',
  },
  {
    id: 'big-2027', nom: 'BIG', debut: '2027-10-05', fin: '2027-10-05',
    lieu: 'Accor Arena', ville: 'Paris', theme: 'deeptech',
    ce: 'Le grand rassemblement des entrepreneurs organisé par Bpifrance, avec des centaines d’ateliers et de conférences.',
    site: 'https://big.bpifrance.fr/',
  },
  {
    id: 'sommet-elevage-2027', nom: 'Sommet de l’Élevage', debut: '2027-10-05', fin: '2027-10-08',
    lieu: 'Clermont-Ferrand', ville: 'Clermont-Ferrand', theme: 'environnement',
    ce: 'Le salon de l’élevage durable, ouvert aux visiteurs professionnels du monde entier.',
    site: 'https://www.sommet-elevage.fr/',
  },
  {
    id: 'pollutec-2027', nom: 'Pollutec', debut: '2027-10-12', fin: '2027-10-15',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'environnement',
    ce: 'Le salon de l’environnement et de l’énergie, avec des rendez-vous d’affaires et un prix de l’innovation.',
    site: 'https://www.pollutec.com/',
  },
  {
    id: 'cosmetic-360-2027', nom: 'Cosmetic 360', debut: '2027-10-13', fin: '2027-10-14',
    lieu: 'Carrousel du Louvre', ville: 'Paris', theme: 'industrie',
    ce: 'Le salon international de l’innovation pour la parfumerie et la cosmétique.',
    site: 'https://www.cosmetic-360.com/',
  },
  {
    id: 'produrable-2027', nom: 'Produrable', debut: '2027-10-13', fin: '2027-10-14',
    lieu: 'Palais des Congrès', ville: 'Paris', theme: 'environnement',
    ce: 'La rencontre des acteurs de l’économie durable, avec un pavillon de start-up.',
    site: 'https://www.produrable.com/',
  },
  {
    id: 'bio-europe-2027', nom: 'BIO-Europe', debut: '2027-10-25', fin: '2027-10-27',
    lieu: 'Stockholmsmässan', ville: 'Stockholm', pays: 'Suède', theme: 'sante',
    ce: 'Des rendez-vous de partenariat entre biotechs, laboratoires pharmaceutiques et investisseurs.',
    site: 'https://informaconnect.com/bioeurope/',
  },
  {
    id: 'web-summit-2027', nom: 'Web Summit', debut: '2027-11-08', fin: '2027-11-11',
    lieu: 'Lisbonne', ville: 'Lisbonne', pays: 'Portugal', theme: 'numerique',
    ce: 'Une grande conférence technologique, avec start-up et investisseurs.',
    site: 'https://websummit.com/',
  },
  {
    id: 'cphi-2027', nom: 'CPHI Frankfurt', debut: '2027-11-09', fin: '2027-11-11',
    lieu: 'Messe Frankfurt', ville: 'Francfort', pays: 'Allemagne', theme: 'sante',
    ce: 'Le salon mondial de l’industrie pharmaceutique.',
    site: 'https://www.cphi.com/europe/',
  },
  {
    id: 'medica-2027', nom: 'MEDICA et COMPAMED', debut: '2027-11-15', fin: '2027-11-18',
    lieu: 'Düsseldorf', ville: 'Düsseldorf', pays: 'Allemagne', theme: 'sante',
    ce: 'Deux salons en même temps : les technologies médicales, et les composants pour les fabriquer.',
    site: 'https://www.medica-tradefair.com/',
  },
  {
    id: 'biofit-2027', nom: 'BioFIT', debut: '2027-11-30', fin: '2027-12-01',
    lieu: 'Lille', ville: 'Lille', theme: 'sante',
    ce: 'Des rendez-vous entre recherche publique et industrie des sciences de la vie : partenariats et financements de premiers stades.',
    site: 'https://www.biofit-event.com/',
  },
  {
    id: 'medfit-2027', nom: 'MedFIT', debut: '2027-11-30', fin: '2027-12-01',
    lieu: 'Lille', ville: 'Lille', theme: 'sante',
    ce: 'Partenariats et investissements dans les dispositifs médicaux, le diagnostic et la santé numérique.',
    site: 'https://www.medfit-event.com/',
  },
  {
    id: 'wne-2027', nom: 'World Nuclear Exhibition', debut: '2027-12-07', fin: '2027-12-09',
    lieu: 'Paris Nord Villepinte', ville: 'Villepinte', theme: 'environnement',
    ce: 'Le salon mondial du nucléaire civil.',
    site: 'https://www.world-nuclear-exhibition.com/',
  },
  {
    id: 'energaia-2027', nom: 'EnerGaïa', debut: '2027-12-14', fin: '2027-12-15',
    lieu: 'Parc des Expositions', ville: 'Montpellier', theme: 'environnement',
    ce: 'Le forum professionnel des énergies renouvelables.',
    site: 'https://www.energaia.fr/',
  },
  /* --- Docteurs et doctorants (ajout du 29 décembre 2026) --- */
  {
    id: 'bootcamp-phd-provence-2027', nom: 'Bootcamp PhD Provence', debut: '2027-01-11', fin: '2027-01-25',
    seances: ['2027-01-11', '2027-01-18', '2027-01-25'],
    lieu: 'Îlot Bernard du Bois, campus centre', ville: 'Marseille', theme: 'docteurs',
    ce: 'Trois lundis pour passer de la recherche au projet d’entreprise, avec un pitch final devant un jury. Ouvert aux doctorants et aux docteurs depuis moins de cinq ans d’un établissement du PUI Provence, 20 places.',
    site: 'https://pepiteprovence.fr/bootcamp-phd-provence-3/',
  },
  {
    id: 'pepite-deeptech-montpellier-2027', nom: 'PEPITE Deeptech à Montpellier : dernier jour pour candidater', debut: '2027-01-11', fin: '2027-01-11',
    lieu: 'Université de Montpellier', ville: 'Montpellier', theme: 'docteurs',
    ce: 'Le programme dure du 26 janvier au 15 juin, un jour par semaine, pour les projets « Nourrir, Soigner, Protéger » issus du Pôle universitaire d’innovation de Montpellier.',
    site: 'https://www.icgm.fr/programme-pepite-deeptech-2027-incubateur-initium-um/',
  },
  {
    id: 'lille-recherche-usages-2027', nom: 'De la recherche aux usages', debut: '2027-01-19', fin: '2027-01-19',
    lieu: 'Université de Lille', ville: 'Lille', theme: 'docteurs',
    ce: 'Une formation du Collège doctoral de Lille pour trouver des applications à ses travaux et découvrir la valorisation à partir de cas concrets.',
    site: 'https://pui-lille.univ-lille.fr/actions-pui/entrepreneuriat-pourquoi-pas',
  },
  {
    id: 'mystartup-sorbonne-2027', nom: 'myStartup Program : dernier jour pour candidater', debut: '2027-01-25', fin: '2027-01-25',
    lieu: 'Alliance Sorbonne Université', ville: 'Paris', theme: 'docteurs',
    ce: 'De mars à juin, 15 ateliers et des séances individuelles pour les chercheurs, doctorants et post-doctorants de l’Alliance qui veulent créer leur entreprise.',
    site: 'https://www.sorbonne-universite.fr/actualites/10e-appel-candidatures-mystartup-program-pui-alliance-sorbonne-universite',
  },
  {
    id: 'doctinnov-nantes-janvier-2027', nom: 'Doctinnov’ Nantes, session en anglais', debut: '2027-01-26', fin: '2027-01-26',
    lieu: 'Bias 2', ville: 'Nantes', theme: 'docteurs',
    ce: 'De 8 h 30 à 18 h 30, une journée d’initiation à l’entrepreneuriat en équipe, réservée aux doctorants des Pays de la Loire.',
    site: 'https://www.pepite-pdl.fr/je-suis-doctorant-e-jeune-chercheur/',
  },
  {
    id: 'phd-impact-dijon-2027', nom: 'PhD Impact Transfert, Dijon', debut: '2027-01-29', fin: '2027-01-29',
    lieu: 'Maison Régionale de l’Innovation', ville: 'Dijon', theme: 'docteurs',
    ce: 'La SATT Sayens et l’incubateur DECA BFC aident doctorants et jeunes chercheurs à transformer leurs résultats en projet : propriété intellectuelle, marché, proposition de valeur.',
    site: 'https://www.sayens.fr/evenements/chercheurs/phd-impact-transfert-dijon-2/',
  },
  {
    id: 'phd-impact-besancon-2027', nom: 'PhD Impact Transfert, Besançon', debut: '2027-02-05', fin: '2027-02-05',
    lieu: 'Témis Innovation', ville: 'Besançon', theme: 'docteurs',
    ce: 'La SATT Sayens et l’incubateur DECA BFC aident doctorants et jeunes chercheurs à transformer leurs résultats en projet : propriété intellectuelle, marché, proposition de valeur.',
    site: 'https://www.sayens.fr/evenements/chercheurs/phd-impact-transfert-besancon-2/',
  },
  {
    id: 'doctinnov-angers-2027', nom: 'Doctinnov’ Angers', debut: '2027-02-11', fin: '2027-02-11',
    lieu: 'Angers', ville: 'Angers', theme: 'docteurs',
    ce: 'De 8 h 30 à 18 h 30, une journée d’initiation à l’entrepreneuriat en équipe, réservée aux doctorants des Pays de la Loire.',
    site: 'https://www.pepite-pdl.fr/evenement/angers-doctinnov-2027/',
  },
  {
    id: 'doctinnov-nantes-mars-2027', nom: 'Doctinnov’ Nantes', debut: '2027-03-16', fin: '2027-03-16',
    lieu: 'Bias 2', ville: 'Nantes', theme: 'docteurs',
    ce: 'De 8 h 30 à 18 h 30, une journée d’initiation à l’entrepreneuriat en équipe, réservée aux doctorants des Pays de la Loire.',
    site: 'https://www.pepite-pdl.fr/evenement/nantes-doctinnov-2027/',
  },
  {
    id: 'lille-projet-entrepreneurial-2027', nom: 'Construire un projet entrepreneurial', debut: '2027-04-01', fin: '2027-04-02',
    lieu: 'Université de Lille', ville: 'Lille', theme: 'docteurs',
    ce: 'Deux jours du Collège doctoral de Lille : opportunités, prototype, modèle économique et pitch. La même formation a lieu en anglais les 30 et 31 mars.',
    site: 'https://pui-lille.univ-lille.fr/actions-pui/entrepreneuriat-pourquoi-pas',
  },
  {
    id: 'doctinnov-le-mans-2027', nom: 'Doctinnov’ Le Mans', debut: '2027-04-15', fin: '2027-04-15',
    lieu: 'Le Mans', ville: 'Le Mans', theme: 'docteurs',
    ce: 'De 8 h 30 à 18 h 30, une journée d’initiation à l’entrepreneuriat en équipe, réservée aux doctorants des Pays de la Loire.',
    site: 'https://www.pepite-pdl.fr/evenement/le-mans-doctinnov-2027/',
  },
  {
    id: 'doctoriales-pdl-2027', nom: 'Les Doctoriales des Pays de la Loire', debut: '2027-05-31', fin: '2027-06-03',
    lieu: 'Chauché, en Vendée', ville: 'Chauché', theme: 'docteurs',
    ce: 'Quatre jours en immersion et en équipe pour les doctorants de la région, avec le challenge Starthèse.',
    site: 'https://www.pepite-pdl.fr/evenement/les-doctoriales/',
  },
  {
    id: 'deeptech-connect-2027', nom: 'Deeptech Connect', debut: '2027-11-16', fin: '2027-11-16',
    lieu: 'France', ville: 'France', theme: 'deeptech',
    ce: 'Tous les deux ans, le Réseau SATT réunit start-up issues de la recherche publique, industriels et investisseurs. L’édition 2025 s’est tenue au Centquatre, à Paris.',
    site: 'https://www.erganeo.com/evenements/',
  },
  {
    id: 'webinaire-doctorat-janvier-2027', nom: 'Webinaire : la plateforme nationale du doctorat', debut: '2027-01-14', fin: '2027-01-14',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'De 13 h à 14 h. Le ministère et les collèges doctoraux présentent la plateforme, le réseau des ambassadeurs du doctorat et la Journée européenne du doctorat.',
    site: 'https://doctorat.gouv.fr/actualite/cycle-de-webinaires-doctoratgouvfr/',
  },
  {
    id: 'webinaire-doctorat-cifre-2027', nom: 'Webinaire : Cifre, Cofra et thèses en partenariat', debut: '2027-02-11', fin: '2027-02-11',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'De 13 h à 14 h. Comment et pourquoi préparer une thèse avec une entreprise ou une administration, avec un intervenant de l’ANRT.',
    site: 'https://doctorat.gouv.fr/actualite/cycle-de-webinaires-doctoratgouvfr/',
  },
  {
    id: 'webinaire-doctorat-cotutelle-2027', nom: 'Webinaire : la cotutelle internationale de thèse', debut: '2027-03-11', fin: '2027-03-11',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'De 13 h à 14 h. La cotutelle et les autres façons de donner une dimension internationale à sa thèse, avec Campus France.',
    site: 'https://doctorat.gouv.fr/actualite/cycle-de-webinaires-doctoratgouvfr/',
  },
  {
    id: 'webinaire-doctorat-competences-2027', nom: 'Webinaire : les compétences des docteurs', debut: '2027-04-08', fin: '2027-04-08',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'De 13 h à 14 h. Pourquoi et comment préparer un doctorat après plusieurs années d’expérience professionnelle.',
    site: 'https://doctorat.gouv.fr/actualite/cycle-de-webinaires-doctoratgouvfr/',
  },
  {
    id: 'starthese-brest-2027', nom: 'Starthèse Brest', debut: '2027-05-11', fin: '2027-05-12',
    lieu: 'Pôle numérique Brest Iroise', ville: 'Plouzané', theme: 'docteurs',
    ce: 'Un jour et demi en équipe pour imaginer un projet à partir de ses recherches, proposé aux doctorants et jeunes chercheurs par le Pépite Bretagne et Blue Box.',
    site: 'https://www.doctorat-bretagne.fr/',
  },
  {
    id: 'jed-2027', nom: 'Journée européenne du doctorat', debut: '2027-05-13', fin: '2027-05-13',
    lieu: 'Partout en Europe', ville: 'Partout en Europe', theme: 'docteurs',
    ce: 'Des événements sur le doctorat le même jour dans toute l’Europe, ou dans la semaine du 13 au 17 mai. En 2026, Adoc Talent Management, l’ANDès, l’Apec, l’ANRT et le Réseau Biotechno en ont organisé un ensemble.',
    site: 'https://doctorat.gouv.fr/actualite/prenez-date-jed-2027/',
  },
  {
    id: 'webinaire-doctorat-metiers-2027', nom: 'Webinaire : les métiers de l’enseignement supérieur et de la recherche', debut: '2027-06-10', fin: '2027-06-10',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'De 13 h à 14 h. Une table ronde sur l’accès à ces métiers et les évolutions de carrière.',
    site: 'https://doctorat.gouv.fr/actualite/cycle-de-webinaires-doctoratgouvfr/',
  },
  {
    id: 'webinaire-doctorat-entrepreneuriat-2027', nom: 'Webinaire : doctorat et entrepreneuriat', debut: '2027-07-08', fin: '2027-07-08',
    lieu: 'En ligne', ville: 'En ligne', theme: 'docteurs',
    ce: 'De 13 h à 14 h. Missions complémentaires, statut de doctorant entrepreneur, Starthèse, i-PhD et i-Lab, avec des témoignages.',
    site: 'https://doctorat.gouv.fr/actualite/cycle-de-webinaires-doctoratgouvfr/',
  },
];

export interface ForumDocteurs {
  nom: string;
  ce: string;
  derniere: string;
  site: string;
}

/**
 * Les forums de docteurs dont le site officiel n'affiche pas de date 2027 au
 * 29 décembre 2026 : la page donne leur dernière édition, jamais une date
 * supposée. Une date publiée fait passer le forum dans EVENEMENTS.
 */
export const FORUMS_DOCTEURS: ForumDocteurs[] = [
  { nom: 'PhD Job Day', ce: 'Le salon de l’emploi des docteurs dans les Hauts-de-France : rencontres avec des entreprises, aide au CV, conférences. L’organisateur prévoit une édition en mars 2027.', derniere: '16 mars 2026, Villeneuve-d’Ascq', site: 'https://phdjobday.eu/' },
  { nom: 'PhDTalent Career Fair', ce: 'Un forum de recrutement réservé aux doctorants et aux docteurs, toutes disciplines confondues.', derniere: '3 novembre 2026, Paris', site: 'https://careerfair.phdtalent.fr/' },
  { nom: 'Forum Biotechno Sud', ce: 'Une journée du Réseau Biotechno sur les carrières en sciences de la vie : tables rondes, ateliers, relecture de CV.', derniere: '9 décembre 2026, Marseille', site: 'https://www.reseau-biotechno.com/forum-sud/' },
  { nom: 'Bioweek Paris', ce: 'La soirée parisienne du Réseau Biotechno.', derniere: '30 novembre 2026, Le Kremlin-Bicêtre', site: 'https://www.reseau-biotechno.com/' },
  { nom: 'Forum Biotechno Ouest', ce: 'Le rendez-vous nantais du Réseau Biotechno.', derniere: '9 décembre 2025, Nantes', site: 'https://www.reseau-biotechno.com/forum-ouest/' },
  { nom: 'Forum Biotechno Est', ce: 'Le rendez-vous alsacien du Réseau Biotechno.', derniere: '25 novembre 2025, Strasbourg', site: 'https://www.reseau-biotechno.com/forum-est/' },
  { nom: 'Tremplin', ce: 'Le forum carrière du doctorat de l’Université Paris-Saclay, lancé en 2026.', derniere: '6 octobre 2026, Orsay', site: 'https://www.universite-paris-saclay.fr/actualites/tremplin-le-forum-carriere-du-doctorat' },
  { nom: 'Forum Entreprises et Mathématiques', ce: 'L’ABG y organise des entretiens courts pour les docteurs en mathématiques et en informatique.', derniere: '17 novembre 2026, Paris', site: 'https://abg.asso.fr/2026/08/31/labg-au-forum-emploi-maths-2026-vous-donne-rendez-vous-le-17-11-26-a-paris-inscrivez-vous-des-maintenant/' },
  { nom: 'Forum Horizon Chimie', ce: 'Des entreprises de la chimie y rencontrent étudiants, ingénieurs et jeunes diplômés.', derniere: '12 octobre 2026, Paris', site: 'https://www.forumhorizonchimie.com/' },
  { nom: 'Ma thèse en 180 secondes', ce: 'Un concours où chaque doctorant présente sa thèse en trois minutes. Les inscriptions 2027 se font auprès de son université.', derniere: 'finale nationale le 28 mai 2026, Lille', site: 'https://mt180.fr/' },
];

export const lendemain = (iso: string): string => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

/** Le jour de Paris : la page est construite sur un serveur en temps universel. */
const jourDeParis = (d: Date) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(d);

export const aVenirDe = (auj: Date): Evenement[] =>
  EVENEMENTS.filter((e) => e.fin >= jourDeParis(auj)).sort((a, b) => a.debut.localeCompare(b.debut) || a.nom.localeCompare(b.nom, 'fr'));

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const moisDe = (iso: string) => `${MOIS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

/** « 3 et 4 février », « du 2 au 4 mars », « 30 novembre et 1er décembre ». */
export function joursDe(e: Pick<Evenement, 'debut' | 'fin' | 'seances'>): string {
  const j = (iso: string) => { const n = Number(iso.slice(8)); return n === 1 ? '1er' : String(n); };
  const m = (iso: string) => MOIS[Number(iso.slice(5, 7)) - 1];
  if (e.seances) {
    const et = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l.at(-1)}` : l[0]);
    const s = [...new Set(e.seances.map((x) => x.slice(0, 7)))].map((k) => { const l = e.seances!.filter((x) => x.startsWith(k)); return `${et(l.map(j))} ${m(l[0])}`; });
    return s.length > 1 ? `${s.slice(0, -1).join(', ')}, puis ${s.at(-1)}` : s[0];
  }
  if (e.debut === e.fin) return `${j(e.debut)} ${m(e.debut)}`;
  const memeMois = e.debut.slice(0, 7) === e.fin.slice(0, 7);
  const suite = lendemain(e.debut) === e.fin;
  const debut = memeMois ? j(e.debut) : `${j(e.debut)} ${m(e.debut)}`;
  return suite ? `${debut} et ${j(e.fin)} ${m(e.fin)}` : `du ${debut} au ${j(e.fin)} ${m(e.fin)}`;
}

/** Lieu lisible, sans répéter la ville quand le lieu la contient déjà. */
export const lieuDe = (e: Evenement): string =>
  [e.lieu, e.lieu.includes(e.ville) ? null : e.ville, e.pays ?? null].filter(Boolean).join(', ');

export function agendaDe(e: Evenement): { google: string; outlook: string } {
  /* Séances séparées : le lien pose la première et le texte donne toutes les dates. */
  const fin = lendemain(e.seances ? e.debut : e.fin);
  const texte = `${e.seances ? `Dates : ${joursDe(e)}. ` : ''}${e.ce} Site officiel : ${e.site}`;
  const g = new URLSearchParams({
    action: 'TEMPLATE', text: e.nom, dates: `${e.debut.replace(/-/g, '')}/${fin.replace(/-/g, '')}`, details: texte, location: lieuDe(e),
  });
  const o = new URLSearchParams({
    path: '/calendar/action/compose', rru: 'addevent', subject: e.nom, startdt: e.debut, enddt: fin, allday: 'true', body: texte, location: lieuDe(e),
  });
  return {
    google: `https://calendar.google.com/calendar/render?${g.toString()}`,
    outlook: `https://outlook.live.com/calendar/0/deeplink/compose?${o.toString()}`,
  };
}
