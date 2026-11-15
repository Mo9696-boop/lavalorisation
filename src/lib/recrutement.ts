/**
 * Rubrique « Cabinets de recrutement » (Carrière, 2026-10-18) : les libellés
 * lisibles des familles et des secteurs, partagés par la liste
 * ([...chemin].astro) et la fiche (organisation/[id].astro).
 */
export const FAMILLES_RECRUTEMENT = [
  { cle: 'specialiste-docteurs', nom: 'Spécialisés dans les docteurs' },
  { cle: 'scientifique-rd', nom: 'Recrutement scientifique, R&D et data' },
  { cle: 'departement-grand-cabinet', nom: 'Grands cabinets et chasseurs de têtes : pôles sciences, ingénierie et data' },
] as const;

export const SECTEURS_RECRUTEMENT: Record<string, string> = {
  'sante-sciences-vie': 'Santé et sciences de la vie',
  'ingenierie-industrie': 'Ingénierie et industrie',
  'numerique-donnees': 'Numérique et données',
  'chimie-materiaux': 'Chimie et matériaux',
  'energie-environnement': 'Énergie et environnement',
};

export const nomFamilleRecrutement = (cle: string | null): string | null =>
  FAMILLES_RECRUTEMENT.find((f) => f.cle === cle)?.nom ?? null;

export const secteursLisibles = (cles: string[]): string | null =>
  cles.length ? cles.map((c) => SECTEURS_RECRUTEMENT[c] ?? c).join(' · ') : null;
