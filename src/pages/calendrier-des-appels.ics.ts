/**
 * /calendrier-des-appels.ics — les dates du calendrier des appels, au format
 * iCalendar (RFC 5545), pour s'y abonner depuis Google Agenda, Outlook ou
 * Apple Calendrier (2026-12-07, demande du propriétaire).
 *
 * Mêmes données que /financement/calendrier : le champ `echeances` des fiches,
 * dates écrites sur la page officielle. Le fichier est reconstruit à chaque
 * publication (la routine du lundi comprise) : l'agenda abonné le relit seul.
 *
 * - Une date « au jour » : un événement d'une journée.
 * - Une date « au mois » : un événement d'une journée, le 1er du mois, dont le
 *   titre dit « courant <mois> » (la page officielle ne donne pas le jour).
 * - Un rappel une semaine avant chaque date limite.
 * - UID stable (fiche + type + date) : une date déplacée remplace l'ancienne.
 */
import type { APIRoute } from 'astro';
import { nomLong, tousLesDispositifs, urlDispositif } from '../lib/financement';
import { aVenir, estEtape2, etatDe, moisLong, type EcheanceBrute } from '../lib/echeances';

const SITE = 'https://lavalorisation.com';

const echapper = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/* Lignes de 75 octets au plus, suite précédée d'une espace (RFC 5545, 3.1). */
function plier(ligne: string): string {
  const enc = new TextEncoder();
  const morceaux: string[] = [];
  let cur = '';
  let taille = 0;
  for (const ch of ligne) {
    const t = enc.encode(ch).length;
    if (taille + t > (morceaux.length ? 74 : 75)) {
      morceaux.push(cur);
      cur = '';
      taille = 0;
    }
    cur += ch;
    taille += t;
  }
  morceaux.push(cur);
  return morceaux.join('\r\n ');
}

const jourIcs = (iso: string) => iso.replace(/-/g, '');
const lendemain = (iso: string) => {
  const [a, m, j] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(a, m - 1, j + 1));
  return t.toISOString().slice(0, 10).replace(/-/g, '');
};

const TITRES: Record<EcheanceBrute['type'], string> = {
  cloture: 'Date limite',
  ouverture: 'Ouverture',
  resultats: 'Résultats',
};

export const GET: APIRoute = async () => {
  const auj = new Date();
  const stamp = auj.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lignes: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LaValorisation.com//Calendrier des appels//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Appels à projets — LaValorisation.com',
    'X-WR-CALDESC:Les dates limites\\, ouvertures et résultats des financements de la valorisation de la recherche. Chaque date vient de la page officielle du financeur.',
    'X-WR-TIMEZONE:Europe/Paris',
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
  ];

  for (const d of await tousLesDispositifs()) {
    if (etatDe(d, auj).etat === 'clos') continue;
    for (const e of aVenir(d.echeances, auj)) {
      const etape2 = e.type === 'cloture' && estEtape2(e);
      const type = etape2 ? 'Étape 2 (présélectionnés)' : TITRES[e.type];
      const [a, m] = e.date.split('-').map(Number);
      const auMois = e.precision === 'mois';
      const titre = `${type} : ${nomLong(d)}${auMois ? ` (courant ${moisLong(m - 1)} ${a})` : ''}`;
      const url = `${SITE}${urlDispositif(d.id)}`;
      const description = [
        d.operateur_nom ? `Financeur : ${d.operateur_nom}.` : null,
        e.libelle ?? null,
        auMois ? 'La page officielle donne le mois, pas le jour.' : null,
        `Fiche et lien officiel : ${url}`,
      ]
        .filter(Boolean)
        .join('\n');
      lignes.push(
        'BEGIN:VEVENT',
        `UID:${d.id}-${e.type}-${e.date}@lavalorisation.com`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${jourIcs(e.date)}`,
        `DTEND;VALUE=DATE:${lendemain(e.date)}`,
        `SUMMARY:${echapper(titre)}`,
        `DESCRIPTION:${echapper(description)}`,
        `URL:${url}`,
        'TRANSP:TRANSPARENT',
      );
      if (e.type === 'cloture' && !auMois) {
        lignes.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${echapper(`Dans une semaine : ${titre}`)}`, 'TRIGGER:-P7D', 'END:VALARM');
      }
      lignes.push('END:VEVENT');
    }
  }
  lignes.push('END:VCALENDAR');

  return new Response(lignes.map(plier).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
