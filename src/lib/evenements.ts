/**
 * Les salons, congrès et rencontres utiles à la valorisation
 * (page /ressources/evenements et /evenements.ics, 2026-12-28, demande du
 * propriétaire).
 *
 * Règle zéro : la date et le lieu sont ceux du site officiel de
 * l'organisateur, ouvert le 28 décembre 2026. Un événement dont le site
 * officiel n'affiche pas encore les dates 2027 n'est pas dans la liste
 * (European Deeptech Week, VivaTech, Rendez-vous Carnot, congrès du Réseau
 * C.U.R.I.E. : pages lues ou refusées ce jour-là, sans date 2027).
 * Les événements passés disparaissent seuls dans le navigateur.
 */

export const LU_LE = '28 décembre 2026';

export const THEMES = {
  deeptech: 'Deeptech et création d’entreprise',
  sante: 'Santé et biotechnologies',
  industrie: 'Industrie et matériaux',
  environnement: 'Environnement et mer',
  metier: 'Transfert de technologie',
} as const;
export type Theme = keyof typeof THEMES;

export interface Evenement {
  id: string;
  nom: string;
  /** AAAA-MM-JJ, premier et dernier jour. */
  debut: string;
  fin: string;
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
    id: 'deeptech-tour-nantes-2027', nom: 'Deeptech Tour, étape de Nantes', debut: '2027-01-19', fin: '2027-01-19',
    lieu: 'Halle 6, Nantes Université', ville: 'Nantes', theme: 'deeptech',
    ce: 'La tournée de Bpifrance réunit chercheurs, start-up, industriels et investisseurs d’un territoire. Huit étapes sont prévues jusqu’en décembre 2027.',
    site: 'https://evenements.bpifrance.fr/e/deeptech-tour-2026',
  },
  {
    id: 'atlanpole-collaborer-2027', nom: 'Oser collaborer avec la recherche en 2027', debut: '2027-01-22', fin: '2027-01-22',
    lieu: 'Atelier d’Atlanpole', ville: 'Nantes', theme: 'metier',
    ce: 'Un atelier où des chercheurs, des entrepreneurs et des acteurs de la valorisation croisent leurs regards.',
    site: 'https://www.atlanpole.fr/evenements/',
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
    id: 'jec-world-2027', nom: 'JEC World', debut: '2027-03-02', fin: '2027-03-04',
    lieu: 'Paris Nord Villepinte', ville: 'Villepinte', theme: 'industrie',
    ce: 'Le salon international des matériaux composites, de l’aéronautique au bâtiment.',
    site: 'https://www.jec-world.events/',
  },
  {
    id: 'global-industrie-2027', nom: 'Global Industrie', debut: '2027-03-15', fin: '2027-03-18',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'industrie',
    ce: 'Le salon des solutions pour l’industrie, utile pour rencontrer des fabricants et des clients industriels.',
    site: 'https://www.global-industrie.com/',
  },
  {
    id: 'forum-labo-paris-2027', nom: 'Forum LABO Paris', debut: '2027-03-23', fin: '2027-03-25',
    lieu: 'Paris Expo, Porte de Versailles', ville: 'Paris', theme: 'sante',
    ce: 'Le salon de la filière du laboratoire. Ses Trophées de l’Innovation récompensent des produits et des services utiles à la recherche et à l’analyse.',
    site: 'https://www.forumlabo.com/',
  },
  {
    id: 'bio-europe-spring-2027', nom: 'BIO-Europe Spring', debut: '2027-04-05', fin: '2027-04-07',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'sante',
    ce: 'Des rendez-vous entre biotechs, laboratoires pharmaceutiques et investisseurs. Deux jours de rendez-vous en ligne suivent, les 13 et 14 avril.',
    site: 'https://informaconnect.com/bioeurope-spring/',
  },
  {
    id: 'forum-atlanpole-2027', nom: 'Forum Atlanpole', debut: '2027-04-15', fin: '2027-04-15',
    lieu: 'Saint-Herblain', ville: 'Saint-Herblain', theme: 'deeptech',
    ce: 'Le rendez-vous annuel de la technopole Atlanpole, près de Nantes.',
    site: 'https://www.atlanpole.fr/evenements/',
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
    id: 'sido-lyon-2027', nom: 'SIDO Lyon', debut: '2027-09-15', fin: '2027-09-16',
    lieu: 'Eurexpo Lyon', ville: 'Lyon', theme: 'industrie',
    ce: 'Un salon sur les objets connectés, l’intelligence artificielle, la robotique et la réalité étendue au service des entreprises.',
    site: 'https://www.sido-lyon.com/',
  },
  {
    id: 'big-2027', nom: 'BIG', debut: '2027-10-05', fin: '2027-10-05',
    lieu: 'Accor Arena', ville: 'Paris', theme: 'deeptech',
    ce: 'Le grand rassemblement des entrepreneurs organisé par Bpifrance, avec des centaines d’ateliers et de conférences.',
    site: 'https://big.bpifrance.fr/',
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
export function joursDe(e: Pick<Evenement, 'debut' | 'fin'>): string {
  const j = (iso: string) => { const n = Number(iso.slice(8)); return n === 1 ? '1er' : String(n); };
  const m = (iso: string) => MOIS[Number(iso.slice(5, 7)) - 1];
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
  const fin = lendemain(e.fin);
  const texte = `${e.ce} Site officiel : ${e.site}`;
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
