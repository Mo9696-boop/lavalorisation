// Vérifie chaque URL des records par requête HEAD (GET en secours).
// Sortie : liens morts avec leur record. À lancer chaque semaine en CI.
import { chargerRecords, urlsDuRecord } from './lib/donnees.mjs';

const records = await chargerRecords();
const cibles = [];
for (const r of records) for (const url of urlsDuRecord(r.data)) cibles.push({ id: r.data.id, url });

console.log(`${cibles.length} URL à vérifier sur ${records.length} records.`);
let morts = 0;
let bloques = 0;

// Beaucoup de sites institutionnels refusent un client sans User-Agent.
const UA =
  'Mozilla/5.0 (compatible; LaValorisationBot/1.0; +https://lavalorisation.fr)';

// Un site qui bloque les robots (403/429) n'est PAS un lien mort : le classer
// ainsi ferait supprimer des sources valides. Bpifrance en est le cas typique.
const BLOQUANT = new Set([401, 403, 405, 406, 429, 999]);

async function tester(url) {
  const opts = {
    redirect: 'follow',
    headers: { 'user-agent': UA, accept: '*/*' },
    signal: AbortSignal.timeout(15000),
  };
  try {
    let res = await fetch(url, { ...opts, method: 'HEAD' });
    if (!res.ok) res = await fetch(url, { ...opts, method: 'GET' });
    if (res.ok) return null;
    return { niveau: BLOQUANT.has(res.status) ? 'BLOQUÉ' : 'MORT', detail: `HTTP ${res.status}` };
  } catch (e) {
    const detail = e?.name === 'TimeoutError' ? 'timeout' : (e?.cause?.code ?? e?.message ?? 'échec');
    return { niveau: 'MORT', detail };
  }
}

// 8 en parallèle, pas plus — on ne martèle pas des sites institutionnels.
for (let i = 0; i < cibles.length; i += 8) {
  const lot = cibles.slice(i, i + 8);
  const resultats = await Promise.all(lot.map((c) => tester(c.url)));
  resultats.forEach((err, j) => {
    if (!err) return;
    if (err.niveau === 'MORT') morts++;
    else bloques++;
    console.log(`${err.niveau.padEnd(6)} [${lot[j].id}] ${lot[j].url} — ${err.detail}`);
  });
}

console.log(morts === 0 ? 'Aucun lien mort.' : `${morts} lien(s) mort(s).`);
if (bloques > 0) {
  console.log(`${bloques} lien(s) bloqué(s) par anti-robot — à vérifier à la main, pas à supprimer.`);
}
// Seuls les liens morts font échouer la CI ; un blocage anti-robot ne le doit pas.
process.exitCode = morts === 0 ? 0 : 1;
