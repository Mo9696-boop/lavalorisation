/**
 * L'adresse publique d'une page, sans « .html » ni « / » final.
 *
 * Avec build.format 'file' (astro.config.mjs), Astro.url.pathname vaut
 * « /financement.html » pendant la construction, alors que la page vit à
 * « /financement » (Netlify sert financement.html à cette adresse). Toute
 * adresse écrite dans la page (canonique, menu actif, lien de partage) passe
 * par ici, pour rester celle du plan du site.
 */
export function cheminPropre(pathname: string): string {
  const p = pathname
    .replace(/\/index\.html$/, '/')
    .replace(/\.html$/, '')
    .replace(/(.)\/+$/, '$1');
  return p === '' ? '/' : p;
}
