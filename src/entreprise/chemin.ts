/** Les cinq étapes, du résultat à l'entreprise, tirées du projet. Module PUR. */
import type { Projet } from './modele.ts';
import { VOIES, type CleModule } from './reference.ts';
import { deRecherche } from './nature.ts';

export function etapesPour(p: Projet): { titre: string; texte: string; module: CleModule }[] {
  const s = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0];
  const revenus = p.finance.revenus.map((r) => r.libelle).filter(Boolean).join(', ');
  const voie = VOIES.find((v) => v.cle === p.voie);
  return [
    { titre: deRecherche(p) ? 'Résultat scientifique' : 'Idée de départ', texte: p.resultat.description, module: 'science' },
    { titre: 'Solution', texte: p.resultat.solution, module: 'science' },
    { titre: 'Besoin client', texte: s ? [s.nom, s.besoin].filter(Boolean).join(' : ') : '', module: 'besoin' },
    { titre: 'Modèle économique', texte: revenus, module: 'modele' },
    { titre: 'Entreprise envisagée', texte: [p.nomEntreprise, voie?.nom].filter(Boolean).join(' · '), module: 'voie' },
  ];
}
