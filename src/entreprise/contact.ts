/** Le message de prise de contact : seulement ce que le porteur a coché. Module PUR. */
import type { Projet } from './modele.ts';
import { STADES_PROJET, VOIES } from './reference.ts';
import { phrase } from './documents.ts';

export interface ChoixContact { nom: boolean; etablissement: boolean; domaine: boolean; stade: boolean; probleme: boolean; solution: boolean; besoin: boolean }

export function messageContact(p: Projet, c: ChoixContact): string {
  const r = p.resultat;
  const stade = STADES_PROJET.find((s) => s.cle === r.stade);
  const voie = VOIES.find((v) => v.cle === p.voie);
  const l = [
    'Bonjour,',
    '',
    `Je porte un projet issu de la recherche${c.nom && p.nom ? `, « ${p.nom} »` : ''}${c.etablissement && p.etablissement ? ` (${p.etablissement})` : ''}.`,
    c.domaine && (p.domaine || p.region) ? `Domaine et région : ${[p.domaine, p.region].filter(Boolean).join(', ')}.` : '',
    c.stade && stade ? `Stade actuel : ${stade.nom.toLowerCase()}${r.trl !== null ? `, TRL ${r.trl} selon mon estimation` : ''}.` : '',
    c.probleme && r.probleme ? `Le problème : ${phrase(r.probleme)}` : '',
    c.solution && r.solution ? `La solution envisagée : ${phrase(r.solution)}` : '',
    c.besoin && voie ? `J’étudie la piste suivante : ${voie.nom.toLowerCase()}.` : '',
    '',
    'J’aimerais savoir si vous accompagnez ce type de projet, et quelles seraient les premières étapes.',
    'Je peux vous en dire plus de vive voix, dans un cadre confidentiel si nécessaire.',
    '',
    'Bien cordialement,',
  ];
  return l.filter((x, i) => x !== '' || l[i - 1] !== '').join('\n').replace(/\n{3,}/g, '\n\n');
}
