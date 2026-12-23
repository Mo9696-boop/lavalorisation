/** npm run tests — analyses de pilotage et moteur de pistes. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lireProjet, LEVIERS_NEUTRES, INCERTITUDE_DEPART, neuf, projetVide } from '../../src/entreprise/modele.ts';
import { appliquer, entreeDe, simuler } from '../../src/entreprise/finance.ts';
import { acquisition, ameliorations, classes, combiner, grille, indicateurs, leviers, profil, tableCapital, tirages, tornade, toursDe, unitaires } from '../../src/entreprise/analyse.ts';
import { croiser, demandeIA, lireReponse, pistes, SECTEURS, type ChampIA } from '../../src/entreprise/pistes.ts';
import type { ActeurCourt } from '../../src/entreprise/donnees.ts';
import { projetComplet } from './projet-complet.ts';

const proche = (a: number, b: number, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const p = projetComplet();
const e = entreeDe(p);
const r = simuler(e);

test('indicateurs : consommation moyenne, autonomie et équilibre se recalculent à la main', () => {
  const k = indicateurs(r);
  proche(k.consommation, r.mois.slice(0, 6).reduce((s, m) => s + m.decaissements - m.encaisse, 0) / 6);
  assert.equal(k.autonomie, r.rupture! - 1);
  proche(k.ca, r.annees.reduce((s, a) => s + a.facture, 0));
  if (k.equilibre !== null) assert.ok(r.mois.slice(k.equilibre - 1).every((m) => m.fluxOperationnel >= -0.01));
});
test('équilibre : jamais annoncé sans vente', () => {
  assert.equal(indicateurs(simuler(entreeDe(projetVide()))).equilibre, null);
});
test('profil : sept sujets de cinq points, vide à zéro, jamais plus de 100', () => {
  const v = profil(projetVide()); const c = profil(p);
  assert.equal(v.length, 7);
  assert.ok(v.every((d) => d.points.length === 5 && d.pct === 0), JSON.stringify(v.filter((d) => d.pct)));
  assert.ok(c.every((d) => d.pct > 0 && d.pct <= 100));
});
test('tornade : triée par effet, et chaque barre est la simulation correspondante', () => {
  const t = tornade(e, 'confirmes', 'minimum', 20, 3);
  proche(t.base, r.minimum);
  const effets = t.barreaux.map((b) => Math.abs(b.haut - b.bas));
  assert.deepEqual(effets, [...effets].sort((a, b) => b - a));
  const prix = t.barreaux.find((b) => b.nom === 'Prix')!;
  proche(prix.haut, simuler(appliquer(e, leviers({ prixPct: 120 }))).minimum);
  assert.ok(prix.haut >= prix.bas);
});
test('grille : la case 100 % × 100 % est la référence', () => {
  const g = grille(e, 'confirmes', 'fin');
  proche(g.lignes.find((l) => l.ventes === 100)!.valeurs[g.pas.indexOf(100)], r.mois[35].tresorerie);
});
test('tirages : reproductibles ; sans incertitude, ils redonnent la référence', () => {
  const a = tirages(e, INCERTITUDE_DEPART, 200); const b = tirages(e, INCERTITUDE_DEPART, 200);
  assert.deepEqual(a.minimums, b.minimums);
  assert.ok(a.p10.every((v, i) => v <= a.p50[i] + 0.01 && a.p50[i] <= a.p90[i] + 0.01));
  const net = { ventes: 0, prix: 0, depenses: 0, retard: 0, retardFinancement: 0, obtention: 0 };
  proche(tirages(e, net, 20).minimums[0], r.minimum);
  assert.equal(tirages(e, net, 20).sansRupture, r.rupture === null ? 1 : 0);
  proche(tirages(e, { ...net, obtention: 100 }, 20).minimums[0], simuler(e, 'tous').minimum);
});
test('classes : aucun tirage perdu, zéro tombe entre deux tranches', () => {
  for (const l of [[-5, 3, 12, 40], [7], [0, 0, 0], [-120_000, -3, 0, 88_000], r.mois.map((m) => m.tresorerie)]) {
    const c = classes(l);
    assert.equal(c.reduce((s, x) => s + x.n, 0), l.length);
    assert.ok(c.every((x) => x.a <= 1e-9 || x.de >= -1e-9));
  }
});
test('décisions : seules celles qui aident restent, et leur somme se simule', () => {
  const a = ameliorations(p, e, 'confirmes');
  assert.ok(a.length > 1 && a.every((x) => x.gain > 0));
  assert.ok(simuler(appliquer(e, combiner(a.slice(0, 2).map((x) => x.leviers)))).minimum >= r.minimum);
  assert.deepEqual(combiner([]), { ...LEVIERS_NEUTRES, recrutements: {} });
});
test('marge et coût d’un client gagné', () => {
  const u = unitaires(p)[0];
  proche(u.marge!, u.prix - u.cout!); proche(u.taux!, (u.marge! / u.prix) * 100);
  const a = acquisition(p, r)!;
  proche(a.cout, a.depenses / a.clients);
});
test('capital : chaque tour fait 100 %, la part de l’investisseur suit la formule', () => {
  const t = tableCapital(p.equipe, toursDe(p));
  assert.equal(t.length, 3);
  for (const x of t) proche(x.parts.reduce((s, y) => s + y.pct, 0), 100);
  proche(t[1].parts.find((x) => x.id === 'tour-1')!.pct, 20);
  proche(t[2].parts.find((x) => x.id === toursDe(p)[1].id)!.pct, 20);
  assert.deepEqual(tableCapital([], toursDe(p)), []);
});

const acteurs: ActeurCourt[] = [
  { id: 'a', nom: 'Pôle A', type: 'Pôle de compétitivité', groupe: 'industrie', domaines: ['Agriculture'], region: 'Bretagne', ville: '', page: '/organisation/a' },
  { id: 'b', nom: 'Pôle B', type: 'Pôle de compétitivité', groupe: 'industrie', domaines: ['Agriculture'], region: p.region, ville: '', page: '/organisation/b' },
  { id: 'c', nom: 'SATT C', type: 'SATT', groupe: 'accompagnement', domaines: ['Agriculture'], region: p.region, ville: '', page: '/organisation/c' },
];
test('pistes : un projet vide n’invente pas d’usage ; un projet décrit en a dans plusieurs familles', () => {
  assert.equal(pistes(projetVide()).filter((x) => x.famille === 'usage').length, 0);
  const l = pistes(p, acteurs);
  assert.ok(l.length >= 8, String(l.length));
  assert.ok(new Set(l.map((x) => x.famille)).size >= 4);
  assert.equal(new Set(l.map((x) => x.id)).size, l.length);
  for (const x of l) { assert.ok(x.titre && x.pourquoi && x.test, x.id); assert.doesNotMatch(`${x.titre} ${x.pourquoi} ${x.test}`, /undefined|null|NaN|\[object|\.\.|« »/, x.id); }
});
test('acteurs d’une piste : industrie seulement, région du porteur d’abord', () => {
  const agri = SECTEURS.find((s) => s.cherche.test('Agriculture'))!;
  assert.deepEqual(croiser(p, agri, 'Abonnement', acteurs).acteurs!.map((x) => x.id), ['b', 'a']);
});
test('pistes : une idée gardée disparaît de la liste', () => {
  const q = projetComplet(); const [x] = pistes(q);
  q.idees.push({ ...neuf.idee(), titre: x.titre });
  assert.ok(!pistes(q).some((y) => y.titre === x.titre));
});
test('demande pour une IA : rien de ce qui est décoché n’y figure', () => {
  const cles: ChampIA[] = ['domaine', 'probleme', 'solution', 'clients', 'concurrents', 'revenus', 'terrain', 'equipe'];
  const non = Object.fromEntries(cles.map((k) => [k, false])) as Record<ChampIA, boolean>;
  const texte = demandeIA(p, 'usages', non);
  for (const secret of [p.nom, p.region, p.domaine, p.resultat.description, p.resultat.solution, ...p.segments.map((s) => s.nom), ...p.concurrents.map((c) => c.nom), ...p.equipe.map((m) => m.role)]) if (secret) assert.ok(!texte.includes(secret), secret);
  assert.ok(demandeIA(p, 'usages', { ...non, domaine: true }).includes(p.domaine));
});
test('réponse d’une IA : format demandé, liste à puces, ou rien', () => {
  const a = lireReponse('Voici :\nIDÉE | **Suivre les tunnels** | Même béton | Appeler un exploitant\n| IDEE 2 | Barrages | Eau | Visite |');
  assert.deepEqual(a.map((x) => x.titre), ['Suivre les tunnels', 'Barrages']);
  assert.equal(a[0].test, 'Appeler un exploitant');
  const b = lireReponse('1. **Tunnels** : même besoin\n- Barrages\ntexte libre');
  assert.deepEqual(b.map((x) => [x.titre, x.pourquoi]), [['Tunnels', 'même besoin'], ['Barrages', '']]);
  assert.deepEqual(lireReponse('Je ne peux pas répondre.'), []);
});

test('import : un ancien fichier s’ouvre, un fichier abîmé est ramené dans les bornes', () => {
  const vieux = JSON.parse(JSON.stringify(p));
  for (const k of ['carte', 'risques', 'idees', 'incertitude']) delete vieux[k];
  delete vieux.capital.tours;
  const lu = (v: unknown) => { const x = lireProjet(v); assert.ok(x.ok); return x.projet; };
  const l = lu(vieux);
  assert.deepEqual([l.risques, l.idees, l.capital.tours], [[], [], []]);
  assert.deepEqual(l.incertitude, INCERTITUDE_DEPART);
  const q = lu({ ...vieux, risques: [{ id: 'x', probabilite: 99, impact: -3, domaine: 'pirate' }], idees: [{ id: 'y', famille: 'zz', attrait: 42 }], incertitude: { ventes: 1e9 } });
  assert.deepEqual([q.risques[0].probabilite, q.risques[0].impact, q.risques[0].domaine], [5, 1, 'autre']);
  assert.deepEqual([q.idees[0].famille, q.idees[0].attrait], ['autre', 5]);
  assert.ok(q.incertitude.ventes <= 100);
  assert.deepEqual(lu(JSON.parse(JSON.stringify(p))).idees, p.idees);
});
