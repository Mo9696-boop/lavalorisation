// Complétude et fraîcheur par tier, écrit dans TODO-DONNEES.md :
// chaque champ non rempli, groupé par record, avec l'URL à consulter.
import { writeFile } from 'node:fs/promises';
import { chargerRecords } from './lib/donnees.mjs';

// Champs qu'on cherche activement à remplir (jamais deviner — vérifier).
const CHAMPS = {
  organisations: ['nom', 'nom_complet', 'site_web', 'page_utile', 'ville', 'region', 'siren', 'date_creation', 'email'],
  dispositifs: ['nom', 'nom_complet', 'operateur', 'page_officielle', 'eligibilite', 'montant_max'],
  ressources: ['titre', 'organisme', 'date_publication', 'resume'],
};
// Fraîcheur exigée par tier, en jours.
const FRAICHEUR = { 1: 100, 2: 380, 3: Infinity };

const records = await chargerRecords();
const aujourdHui = Date.now();
const lignes = ['# TODO — Données', '', `Généré par \`npm run coverage\` le ${new Date().toISOString().slice(0, 10)}.`, ''];
const stats = { 1: { total: 0, manquants: 0 }, 2: { total: 0, manquants: 0 }, 3: { total: 0, manquants: 0 } };

for (const tier of [1, 2, 3]) {
  const duTier = records.filter((r) => (r.data.tier ?? 3) === tier);
  if (duTier.length === 0) continue;
  lignes.push(`## Tier ${tier} (${duTier.length} record${duTier.length > 1 ? 's' : ''})`, '');
  for (const r of duTier) {
    const champs = CHAMPS[r.collection] ?? [];
    const vides = champs.filter((c) => r.data[c] == null || r.data[c] === '');
    stats[tier].total += champs.length;
    stats[tier].manquants += vides.length;
    const dv = r.data.derniere_verification;
    const perime = dv ? (aujourdHui - Date.parse(dv)) / 86400000 > FRAICHEUR[tier] : true;
    if (vides.length === 0 && !perime) continue;
    const urlRef = r.data.page_utile ?? r.data.site_web ?? r.data.page_officielle ?? r.data.url ?? r.data.sources?.[0]?.url ?? 'aucune URL connue';
    lignes.push(`### ${r.data.id} (${r.collection})`);
    lignes.push(`- À consulter : ${urlRef}`);
    if (perime) lignes.push(`- Vérification ${dv ? `périmée (dernière : ${dv})` : 'jamais faite'}`);
    for (const c of vides) lignes.push(`- [ ] \`${c}\``);
    lignes.push('');
  }
}

lignes.push('## Couverture');
for (const tier of [1, 2, 3]) {
  const { total, manquants } = stats[tier];
  if (total > 0) lignes.push(`- Tier ${tier} : ${total - manquants}/${total} champs suivis remplis`);
}
if (records.length === 0) lignes.push('', 'Aucun record pour l’instant (Étape 1 — fondation).');

await writeFile(new URL('../TODO-DONNEES.md', import.meta.url), lignes.join('\n') + '\n', 'utf8');
console.log(`TODO-DONNEES.md écrit (${records.length} records).`);
