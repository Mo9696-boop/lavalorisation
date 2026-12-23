/** Mise en pages des documents, et tri des financements. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { morceaux, paginer, type Mesure } from '../../src/entreprise/pagination.ts';
import { correspond, type DispositifCourt } from '../../src/entreprise/donnees.ts';
import { projetVide } from '../../src/entreprise/modele.ts';

test('un titre n’est jamais seul en bas de page', () => {
  assert.deepEqual(paginer([{ h: 80 }, { h: 10, lie: true }, { h: 30 }], 100), [[0], [1, 2]]);
  assert.deepEqual(paginer([{ h: 70 }, { h: 10, lie: true }, { h: 10, lie: true }, { h: 30 }], 100), [[0], [1, 2, 3]]);
});
test('un tableau se coupe entre deux lignes et compte son en-tête sur chaque page', () => {
  const l: Mesure[] = Array.from({ length: 6 }, () => ({ h: 20, groupe: 't', entete: 20 }));
  assert.deepEqual(paginer(l, 100), [[0, 1, 2, 3], [4, 5]]);
});
test('aucune page vide, même avec des sauts ou un bloc trop grand', () => {
  const p = paginer([{ h: 10, saut: true }, { h: 300 }, { h: 10, saut: true }], 100);
  assert.ok(p.every((x) => x.length > 0));
  assert.equal(p.flat().length, 3);
  assert.deepEqual(paginer([], 100), []);
});
test('toutes les unités sont placées une fois, dans l’ordre, sans dépasser', () => {
  const u = Array.from({ length: 200 }, (_, i) => ({ h: 7 + ((i * 37) % 60), lie: i % 9 === 0 }));
  const p = paginer(u, 250);
  assert.deepEqual(p.flat(), u.map((_, i) => i));
  for (const page of p) assert.ok(page.reduce((s, i) => s + u[i].h, 0) <= 250);
});
test('un long texte est découpé sans perdre un mot', () => {
  const t = 'Une phrase assez longue pour le test. '.repeat(80) + 'x'.repeat(2000);
  const m = morceaux(t);
  assert.ok(m.every((x) => x.length <= 700));
  assert.equal(m.join('').replace(/\s/g, ''), t.replace(/\s/g, ''));
});
test('financements : la région et le stade écartent, une donnée absente n’écarte pas', () => {
  const d = { region: 'Bretagne', stades: ['maturation'], beneficiaires: ['chercheur'] } as unknown as DispositifCourt;
  const p = projetVide();
  assert.ok(correspond(d, p).retenu);
  p.region = 'Occitanie';
  assert.ok(!correspond(d, p).retenu);
  p.region = 'Bretagne';
  p.resultat.stade = 'incubation';
  assert.ok(!correspond(d, p).retenu);
  p.resultat.stade = 'maturation';
  p.porteur = 'chercheur';
  assert.deepEqual(correspond(d, p).raisons, ['votre stade', 'votre profil', 'votre région']);
});
