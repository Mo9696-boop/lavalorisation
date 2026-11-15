// Pour chaque record doté d'un SIREN, interroge recherche-entreprises.api.gouv.fr
// et signale toute entité qui n'est plus administrativement active.
import { chargerRecords } from './lib/donnees.mjs';

const records = (await chargerRecords()).filter((r) => r.data.siren);
console.log(`${records.length} record(s) avec SIREN.`);
let alertes = 0;

for (const r of records) {
  const url = `https://recherche-entreprises.api.gouv.fr/search?q=${r.data.siren}&mtm_campaign=lavalorisation`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) {
      console.log(`ERREUR [${r.data.id}] API HTTP ${res.status}`);
      continue;
    }
    const json = await res.json();
    const ent = json.results?.find((e) => e.siren === r.data.siren);
    if (!ent) {
      alertes++;
      console.log(`ALERTE [${r.data.id}] SIREN ${r.data.siren} introuvable au registre`);
    } else if (ent.etat_administratif && ent.etat_administratif !== 'A') {
      alertes++;
      console.log(`ALERTE [${r.data.id}] état administratif « ${ent.etat_administratif} » (cessée ?) — ${ent.nom_complet ?? ''}`);
    }
  } catch (e) {
    console.log(`ERREUR [${r.data.id}] ${e?.message ?? e}`);
  }
  // L'API publique est limitée en débit : une requête toutes les ~150 ms.
  await new Promise((res) => setTimeout(res, 150));
}

console.log(alertes === 0 ? 'Registre : rien à signaler.' : `${alertes} alerte(s) registre.`);
process.exitCode = alertes === 0 ? 0 : 1;
