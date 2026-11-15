/**
 * Typographie française sur toutes les pages, au rendu.
 *
 * Les fiches YAML et les gabarits gardent leur apostrophe droite (plus sûre à
 * écrire dans un fichier) : c'est ici qu'elle devient ’, dans le texte lu par
 * le visiteur — texte des balises et attributs lisibles (alt, title,
 * aria-label, placeholder, content des métadonnées). Jamais dans un script, un
 * style, du code, ni dans les attributs techniques (href, data-*), que les
 * filtres et les liens lisent tels quels.
 *
 * Même règle pour les dates restées en ISO dans un texte (« consulté le
 * 2026-10-05 ») : elles s'écrivent en toutes lettres (« 5 octobre 2026 »).
 */
import { defineMiddleware } from 'astro:middleware';
import { dateLongue } from './lib/fiche-orga';

const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿŒœ';
const APOS = new RegExp(`([${LETTRE}])(?:'|&#39;|&#x27;)(?=[${LETTRE}])`, 'g');
const ATTRS = /(\s(?:alt|title|aria-label|placeholder|content)=")([^"]*)(")/g;
const BRUT = /^<(script|style|pre|code|textarea)\b/i;

const ISO = /(?<![\d-])(\d{4}-\d{2}-\d{2})(?![\d-])/g;
const apostrophes = (t: string) => t.replace(APOS, '$1’');
const texte = (t: string) => apostrophes(t).replace(ISO, (iso) => dateLongue(iso) ?? iso);

export function typographier(html: string): string {
  const morceaux = html.split(/(<[^>]+>)/);
  let brut: string | null = null;
  for (let i = 0; i < morceaux.length; i++) {
    const m = morceaux[i]!;
    if (m.startsWith('<')) {
      if (brut) {
        if (new RegExp(`^</${brut}\\s*>`, 'i').test(m)) brut = null;
        continue;
      }
      const b = BRUT.exec(m);
      if (b) {
        if (!m.endsWith('/>')) brut = b[1]!.toLowerCase();
        continue;
      }
      if (m.startsWith('<!') || m.startsWith('</')) continue;
      morceaux[i] = m.replace(ATTRS, (_, a, v, z) => a + apostrophes(v) + z);
    } else if (!brut) morceaux[i] = texte(m);
  }
  return morceaux.join('');
}

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const reponse = await next();
  if (!(reponse.headers.get('content-type') ?? '').includes('text/html')) return reponse;
  const html = await reponse.text();
  return new Response(typographier(html), { status: reponse.status, statusText: reponse.statusText, headers: reponse.headers });
});
