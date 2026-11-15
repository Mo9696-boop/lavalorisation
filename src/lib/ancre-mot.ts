/**
 * L'ancre d'un mot de « Les bases » (src/components/Bases.astro) :
 * « PUI (Pôle universitaire d’innovation) » → « mot-pui-pole-universitaire-d-innovation ».
 *
 * La carte du mot porte cet id ; /#mot-… ouvre sa famille et la montre. Une
 * seule fonction pour les deux côtés : le lien et la carte ne peuvent pas se
 * désaccorder.
 */
export function ancreMot(terme: string): string {
  return (
    'mot-' +
    terme
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  );
}
