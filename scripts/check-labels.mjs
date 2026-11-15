// Signale les records dont label_valide_jusqu_a est dépassé :
// le site doit alors afficher « labellisation en cours de renouvellement ».
import { chargerRecords } from './lib/donnees.mjs';

// Date partielle -> fin de période ("2026" vaut jusqu'au 2026-12-31).
function finDePeriode(d) {
  if (/^\d{4}$/.test(d)) return `${d}-12-31`;
  if (/^\d{4}-\d{2}$/.test(d)) return `${d}-28`;
  return d;
}

const aujourdHui = new Date().toISOString().slice(0, 10);
let expires = 0;

for (const r of await chargerRecords()) {
  const limite = r.data.label_valide_jusqu_a;
  if (limite && finDePeriode(String(limite)) < aujourdHui) {
    expires++;
    console.log(`EXPIRÉ [${r.data.id}] label « ${r.data.label ?? '?'} » valide jusqu'à ${limite}`);
  }
}

console.log(expires === 0 ? 'Aucun label expiré.' : `${expires} label(s) expiré(s).`);
process.exitCode = expires === 0 ? 0 : 1;
