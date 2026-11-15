/**
 * « Ajouter à mon agenda » (lot B, 2026-10-23) : des liens qui ouvrent
 * l'agenda du visiteur avec l'événement déjà rempli (journée entière) ; il
 * n'a plus qu'à l'enregistrer. Aucun fichier à télécharger, aucun compte de
 * notre côté (demande du propriétaire).
 *   - Google Agenda ;
 *   - Outlook « travail ou école » (Microsoft 365, les comptes d'université) ;
 *   - Outlook.com (compte personnel).
 *
 * Module PUR, employé dans le navigateur (la date choisie dépend du jour).
 * Seules les dates publiées au jour près sont proposées.
 */

export interface DateAgenda {
  /** id du dispositif */
  id: string;
  nom: string;
  type: 'ouverture' | 'cloture' | 'resultats';
  /** AAAA-MM-JJ */
  date: string;
  libelle?: string | null;
}

const MOTS = { ouverture: 'Ouverture', cloture: 'Date limite', resultats: 'Résultats' } as const;
const SITE = 'https://lavalorisation.com';

const jour = (iso: string) => iso.replace(/-/g, '');
const lendemain = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

export function liensAgenda(d: DateAgenda): { google: string; outlook: string; outlookPerso: string } {
  const titre = `${MOTS[d.type]} — ${d.nom}`;
  const url = `${SITE}/financement/dispositif/${d.id}`;
  const texte = `${d.libelle ? `${d.libelle}. ` : ''}Date publiée par le financeur ; elle peut changer : relisez-la sur sa page officielle. Fiche : ${url}`;
  const fin = lendemain(d.date);
  const g = new URLSearchParams({ action: 'TEMPLATE', text: titre, dates: `${jour(d.date)}/${jour(fin)}`, details: texte });
  const o = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: titre,
    startdt: d.date,
    enddt: fin,
    allday: 'true',
    body: texte,
  });
  return {
    google: `https://calendar.google.com/calendar/render?${g.toString()}`,
    outlook: `https://outlook.office.com/calendar/0/deeplink/compose?${o.toString()}`,
    outlookPerso: `https://outlook.live.com/calendar/0/deeplink/compose?${o.toString()}`,
  };
}
