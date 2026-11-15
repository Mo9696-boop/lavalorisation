// Charge tous les records YAML de src/data, avec leur collection et chemin.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

/*
 * fileURLToPath, et non `.pathname` : sur ce projet le chemin contient un
 * espace (« Claude code »), que `.pathname` renvoie encodé en %20. readdir
 * échouait donc, l'erreur était avalée par le catch, et coverage annonçait
 * tranquillement « 0 records » alors qu'il y en avait 250. Un script de
 * contrôle qui se trompe en silence est pire que pas de script.
 */
const RACINE = fileURLToPath(new URL('../../src/data/', import.meta.url));

export async function chargerRecords() {
  const records = [];
  for (const collection of ['organisations', 'dispositifs', 'ressources']) {
    const dossier = join(RACINE, collection);
    let fichiers = [];
    try {
      fichiers = (await readdir(dossier, { recursive: true })).filter((f) => f.endsWith('.yaml'));
    } catch (e) {
      // Un dossier absent est normal ; toute autre erreur doit remonter.
      if (e.code === 'ENOENT') continue;
      throw e;
    }
    for (const f of fichiers) {
      const chemin = join(dossier, f);
      records.push({ collection, chemin, data: parse(await readFile(chemin, 'utf8')) });
    }
  }
  return records;
}

export function urlsDuRecord(data) {
  const urls = new Set();
  for (const champ of ['site_web', 'page_utile', 'linkedin', 'page_officielle', 'url']) {
    if (typeof data[champ] === 'string') urls.add(data[champ]);
  }
  for (const s of data.sources ?? []) if (s?.url) urls.add(s.url);
  for (const c of data.chiffres ?? []) if (c?.source) urls.add(c.source);
  for (const d of data.direction ?? []) if (d?.source) urls.add(d.source);
  return [...urls];
}
