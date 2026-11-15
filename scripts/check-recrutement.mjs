/**
 * Contrôle des fiches de la rubrique « Cabinets de recrutement »
 * (src/data/organisations/cabinet-recrutement-*.yaml).
 *
 * Règles (sortie 1 si l'une échoue) :
 *  1. au moins une source, et chaque source porte `consulte_le` ;
 *  2. famille « département d'un grand cabinet » : `offres_url` différent de
 *     `site_web` (le bouton mène aux offres du département, pas à l'accueil) ;
 *  3. `mission` sans formule creuse ni mention interdite ;
 *  4. logo : les organisations n'ont pas de champ `logo`, le site lit
 *     public/logos/<id>.<ext> ; les fiches sans fichier sont listées (pas
 *     une erreur : un logo introuvable sur le site officiel reste absent) ;
 *  5. au moins une fiche par famille (désactivé par --vide, tant que la
 *     recherche n'est pas faite).
 *
 * usage : node scripts/check-recrutement.mjs [--vide]
 */
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const racine = path.resolve(import.meta.dirname, '..');
const dossier = path.join(racine, 'src/data/organisations');
const FAMILLES = ['specialiste-docteurs', 'scientifique-rd', 'departement-grand-cabinet'];
const INTERDITS = ['incontournable', 'au cœur de', 'véritable', 'leader', 'à vérifier', 'à mettre à jour', 'en cours de vérification'];

const fiches = fs
  .readdirSync(dossier)
  .filter((f) => f.startsWith('cabinet-recrutement-') && f.endsWith('.yaml'))
  .map((f) => ({ fichier: f, d: yaml.load(fs.readFileSync(path.join(dossier, f), 'utf8')) }));

const erreurs = [];
for (const { fichier, d } of fiches) {
  const sources = d.sources ?? [];
  if (sources.length === 0) erreurs.push(`${fichier} : aucune source`);
  for (const s of sources) if (!s.consulte_le) erreurs.push(`${fichier} : source sans consulte_le (${s.url ?? '?'})`);
  const norm = (u) => {
    try {
      const x = new URL(u);
      return (x.origin + x.pathname).replace(/\/+$/, '').toLowerCase();
    } catch {
      return u;
    }
  };
  if (d.famille_recrutement === 'departement-grand-cabinet' && d.offres_url) {
    if (d.site_web && norm(d.offres_url) === norm(d.site_web) && !new URL(d.offres_url).search)
      erreurs.push(`${fichier} : offres_url identique au site du cabinet entier`);
    if (new URL(d.offres_url).pathname.replace(/\/+$/, '') === '' && !new URL(d.offres_url).search)
      erreurs.push(`${fichier} : offres_url pointe vers la page d’accueil`);
  }
  if (d.offres_url && !sources.some((s) => s.url && norm(s.url) === norm(d.offres_url)))
    erreurs.push(`${fichier} : la page d’offres n’est pas citée dans les sources`);
  const mission = [d.mission, d.note_publique, d.nom].filter(Boolean).join(' ').toLowerCase();
  for (const mot of INTERDITS) if (mission.includes(mot)) erreurs.push(`${fichier} : « ${mot} » dans la description`);
}
const logos = new Set(fs.readdirSync(path.join(racine, 'public/logos')).map((f) => f.replace(/\.[a-z]+$/, '')));
const sansLogo = fiches.filter(({ d }) => !logos.has(d.id)).map(({ d }) => d.id);
if (sansLogo.length) console.log(`sans logo (${sansLogo.length}) : ${sansLogo.join(', ')}`);
if (!process.argv.includes('--vide'))
  for (const f of FAMILLES)
    if (!fiches.some(({ d }) => d.famille_recrutement === f)) erreurs.push(`aucune fiche dans la famille ${f}`);

if (erreurs.length) {
  console.error(`check-recrutement : ${erreurs.length} erreur(s)\n  ` + erreurs.join('\n  '));
  process.exit(1);
}
console.log(`check-recrutement : ${fiches.length} fiche(s), aucune erreur.`);
