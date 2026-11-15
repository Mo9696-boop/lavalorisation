// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

/* Les adresses redirigées par netlify.toml (pages retirées, ou gardées mais
   renvoyées ailleurs comme D&T Consultants) : hors du plan du site, sinon
   Google y trouve des pages qui le renvoient ailleurs. */
const redirigees = new Set(
  [...fs.readFileSync(new URL('./netlify.toml', import.meta.url), 'utf8').matchAll(/^\s*from\s*=\s*"([^"*]+)"/gm)].map(
    (m) => m[1].replace(/\/$/, ''),
  ),
);

export default defineConfig({
  site: 'https://lavalorisation.com',
  output: 'static',
  trailingSlash: 'never',
  /* `file` : /financement s'écrit financement.html, que Netlify sert tel
     quel à l'adresse /financement. Avec un dossier (financement/index.html),
     Netlify redirigeait chaque adresse vers /financement/, alors que le plan
     du site et la balise canonique disent /financement : Google voyait des
     redirections partout et n'indexait pas (constaté le 2026-10-17). */
  build: { format: 'file' },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !redirigees.has(new URL(page).pathname.replace(/\/$/, '')) }),
    react(),
  ],
});
