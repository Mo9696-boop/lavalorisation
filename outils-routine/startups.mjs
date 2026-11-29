/**
 * Transforme l'export JSON du jeu « fr-esr-startup-esr-france »
 * (data.enseignementsup-recherche.gouv.fr) en un fichier compact pour
 * l'annuaire /ressources/start-up-de-la-recherche.
 *
 * Usage : node outils-routine/startups.mjs <export.json> <date de mise à jour du jeu AAAA-MM-JJ>
 * Écrit public/donnees/startups-esr.json. Aucune donnée n'est ajoutée ni
 * corrigée : on range seulement (les établissements et incubateurs deviennent
 * des index pour alléger le fichier).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const [entree, maj] = process.argv.slice(2);
if (!entree || !/^\d{4}-\d{2}-\d{2}$/.test(maj ?? '')) {
  console.error('Usage : node outils-routine/startups.mjs <export.json> <AAAA-MM-JJ>');
  process.exit(1);
}
const brut = JSON.parse(readFileSync(entree, 'utf8'));

const nettoie = (s) => (typeof s === 'string' ? s.trim() : '');
const liste = (s, sep) => nettoie(s).split(sep).map((x) => x.trim()).filter(Boolean);
const majuscule = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const etabs = [...new Set(brut.flatMap((r) => liste(r.structures_liees, '|')))].sort((a, b) => a.localeCompare(b, 'fr'));
/* L'incubateur est une liste dans l'export (une start-up peut en avoir eu plusieurs). */
const incubsDe = (r) => [...new Set((Array.isArray(r.incubateur_public_lib) ? r.incubateur_public_lib : [r.incubateur_public_lib]).map(nettoie).filter(Boolean))];
const incubs = [...new Set(brut.flatMap(incubsDe))].sort((a, b) => a.localeCompare(b, 'fr'));
const iE = new Map(etabs.map((e, i) => [e, i]));
const iI = new Map(incubs.map((e, i) => [e, i]));

const ETAT = { Actif: 1, 'Cessé': 2 };
const s = brut
  .map((r) => {
    const url = nettoie(r.url_startup);
    return [
      nettoie(r.raison_sociale_startup),
      nettoie(r.date_creation_startup).slice(0, 4),
      ETAT[nettoie(r.statut_startup)] ?? 0,
      nettoie(r.date_fermeture_startup).slice(0, 4),
      [...new Set(liste(r.actifs, /[|,]/).map(majuscule))],
      liste(r.structures_liees, '|').map((e) => iE.get(e)),
      incubsDe(r).map((e) => iI.get(e)),
      /^https?:\/\//.test(url) ? url : '',
      nettoie(r.commune_startup),
      nettoie(r.region_startup),
    ];
  })
  .sort((a, b) => a[0].localeCompare(b[0], 'fr'));
/* Une ligne sans raison sociale ne peut pas être affichée : on la compte à part. */
const sansNom = s.filter((x) => !x[0]).length;
const affichees = s.filter((x) => x[0]);

mkdirSync('public/donnees', { recursive: true });
writeFileSync('public/donnees/startups-esr.json', JSON.stringify({ maj, total: brut.length, sansNom, etabs, incubs, s: affichees }));
console.log(`${affichees.length} start-up (+${sansNom} sans nom), ${etabs.length} établissements, ${incubs.length} incubateurs → public/donnees/startups-esr.json`);
