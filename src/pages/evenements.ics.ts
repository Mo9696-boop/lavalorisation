/**
 * /evenements.ics — les événements de /ressources/evenements au format
 * iCalendar (RFC 5545), pour s'y abonner. Mêmes données : src/lib/evenements.ts.
 * UID stable (l'id de l'événement) : une date corrigée remplace l'ancienne.
 */
import type { APIRoute } from 'astro';
import { aVenirDe, lendemain, lieuDe } from '../lib/evenements';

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

export const GET: APIRoute = () => {
  const auj = new Date();
  const stamp = auj.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lignes = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LaValorisation.com//Evenements//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Événements de la valorisation — LaValorisation.com',
    'X-WR-TIMEZONE:Europe/Paris',
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
    ...aVenirDe(auj).flatMap((e) => (e.seances ?? [null]).flatMap((s) => [
      'BEGIN:VEVENT',
      `UID:${e.id}${s ? `-${s}` : ''}@lavalorisation.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${(s ?? e.debut).replace(/-/g, '')}`,
      `DTEND;VALUE=DATE:${lendemain(s ?? e.fin).replace(/-/g, '')}`,
      `SUMMARY:${echapper(e.nom)}`,
      `LOCATION:${echapper(lieuDe(e))}`,
      `DESCRIPTION:${echapper(`${e.ce}\nSite officiel : ${e.site}`)}`,
      `URL:${e.site}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ])),
    'END:VCALENDAR',
  ];
  return new Response(lignes.map(plier).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
