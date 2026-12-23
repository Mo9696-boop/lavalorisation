/** npm run tests — calculs, calendrier, import, règles de « Créer votre entreprise ». */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVIERS_NEUTRES, lireFichier, lireProjet, neuf, projetVide, empreinte, type Leviers, type Projet, type Tache } from '../../src/entreprise/modele.ts';
import { appliquer, dateDuMois, diluer, entreeDe, simuler, tailleMarche, ventes, verifierCapital, versCsv } from '../../src/entreprise/finance.ts';
import { creeraitCycle, planAvecRetard, planifier, trouverCycles, versIso } from '../../src/entreprise/calendrier.ts';
import { suggestions } from '../../src/entreprise/regles.ts';
import { projetComplet } from './projet-complet.ts';

const leviers = (l: Partial<Leviers>): Leviers => ({ ...LEVIERS_NEUTRES, recrutements: {}, ...l });
const base = (): Projet => {
  const p = projetVide();
  p.finance.debut = '2027-01';
  p.finance.tresorerieInitiale = 10_000;
  return p;
};
const revenu = (o: object) => Object.assign(neuf.revenu(), { modele: 'vente', debut: 1, prix: 100, volume: 10, croissance: 0, delai: 0, coutUnitaire: 0, ...o });
const proche = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.01, `${a} ≠ ${b}`);

test('trésorerie : fin = début + encaissements − décaissements, et le mois suivant repart de là', () => {
  const r = simuler(entreeDe(projetComplet()), 'tous');
  let caisse = 40_000;
  for (const m of r.mois) {
    proche(m.debut, caisse);
    proche(m.tresorerie, m.debut + m.encaissements - m.decaissements);
    proche(m.flux, m.fluxOperationnel + m.fluxInvestissement + m.fluxFinancement);
    caisse = m.tresorerie;
  }
});

test('1. un recrutement coûte à partir du mois choisi', () => {
  const p = base();
  p.equipe = [Object.assign(neuf.membre(), { statut: 'prevu', debut: 4, cout: 1000 })];
  const r = simuler(entreeDe(p));
  assert.equal(r.mois[2].salaires, 0);
  assert.equal(r.mois[3].salaires, 1000);
  assert.equal(r.totalEquipe, 33_000);
  assert.equal(r.mois[2].tresorerie, 10_000);
  assert.equal(r.mois[3].tresorerie, 9_000);
});

test('2. retarder un financement déplace l’argent au bon mois', () => {
  const p = base();
  p.finance.financements = [Object.assign(neuf.financement(), { montant: 5000, mois: 7, statut: 'confirme' })];
  const e = entreeDe(p);
  assert.equal(simuler(e).mois[6].tresorerie, 15_000);
  const tard = simuler(appliquer(e, leviers({ decalageFinancements: 3 })));
  assert.equal(tard.mois[8].tresorerie, 10_000);
  assert.equal(tard.mois[9].tresorerie, 15_000);
});

test('3. retarder le lancement décale les revenus', () => {
  const p = base();
  p.finance.revenus = [revenu({ debut: 3 })];
  const e = entreeDe(p);
  assert.equal(simuler(e).mois[2].facture, 1000);
  const tard = simuler(appliquer(e, leviers({ decalageLancement: 2, dureeDeveloppement: 1 })));
  assert.equal(tard.mois[4].facture, 0);
  assert.equal(tard.mois[5].facture, 1000);
});

test('4. changer un prix change les revenus', () => {
  const p = base();
  p.finance.revenus = [revenu({})];
  assert.equal(simuler(entreeDe(p)).annees[0].facture, 12_000);
  assert.equal(simuler(appliquer(entreeDe(p), leviers({ prixPct: 200, clientsPct: 50 }))).annees[0].facture, 12_000);
  p.finance.revenus[0].prix = 150;
  assert.equal(simuler(entreeDe(p)).annees[0].facture, 18_000);
});

test('5. les scénarios sont indépendants, et la référence ne bouge pas', () => {
  const p = projetComplet();
  const e = entreeDe(p);
  const avant = JSON.stringify(e);
  const a = simuler(appliquer(e, leviers({ prixPct: 50 })));
  const b = simuler(appliquer(e, leviers({ decalageFinancements: 6 })), 'tous');
  assert.equal(JSON.stringify(e), avant);
  p.scenarios[0].leviers.prixPct = 10;
  assert.equal(p.scenarios[1].leviers.prixPct, 100);
  assert.notEqual(a.mois[20].tresorerie, b.mois[20].tresorerie);
});

test('6. une dépense n’est comptée qu’une fois, même liée à une tâche', () => {
  const p = base();
  const t: Tache = { ...neuf.tache(), id: 't1', debut: '2027-05-10', duree: 10, cout: 700 };
  p.taches = [t];
  p.finance.depenses = [Object.assign(neuf.depense(), { nature: 'ponctuelle', montant: 700, debut: 1, tache: 't1' })];
  const r = simuler(entreeDe(p));
  assert.equal(r.mois.reduce((s, m) => s + m.decaissements, 0), 700);
  assert.equal(r.mois[4].decaissements, 700, 'elle suit la date de la tâche (mai = mois 5)');
});

test('un apport n’est pas ajouté deux fois à la trésorerie initiale', () => {
  const p = base();
  p.finance.financements = [Object.assign(neuf.financement(), { type: 'apport', montant: 2000, mois: 1, statut: 'confirme' })];
  const r = simuler(entreeDe(p));
  assert.equal(r.mois[0].tresorerie, 12_000);
  assert.equal(r.mois[35].tresorerie, 12_000);
});

test('7. une donnée manquante est signalée', () => {
  const p = projetVide();
  p.equipe = [Object.assign(neuf.membre(), { role: 'Ingénieur', cout: null })];
  p.finance.revenus = [Object.assign(neuf.revenu(), { libelle: 'Licence', prix: null, volume: 2 })];
  const r = simuler(entreeDe(p));
  assert.equal(r.manquants.length, 3);
  assert.match(r.manquants.join(), /Trésorerie initiale/);
  assert.match(r.manquants.join(), /Ingénieur/);
  assert.equal(tailleMarche(p).accessible, null);
});

test('8. répartition du capital : dépassement, manque, total juste, dilution', () => {
  const m = (part: number | null) => Object.assign(neuf.membre(), { part });
  assert.equal(verifierCapital([m(60), m(50)], true).etat, 'depasse');
  assert.equal(verifierCapital([m(60), m(30)], true).etat, 'incomplet');
  assert.equal(verifierCapital([m(60), m(30)], false).etat, 'partiel');
  assert.equal(verifierCapital([m(33.33), m(33.33), m(33.34)], true).etat, 'complet');
  const d = diluer([m(60), m(40)], 800_000, 200_000)!;
  proche(d.partInvestisseur, 20);
  proche(d.parts[0].apres, 48);
  proche(d.parts.reduce((s, x) => s + x.apres, 0) + d.partInvestisseur, 100);
  assert.equal(diluer([m(60)], null, 5), null);
});

test('9. un import invalide est refusé avec un message clair', () => {
  for (const t of ['pas du json', '[]', '{"a":1}', '{"version":99,"finance":{},"resultat":{}}']) {
    const r = lireFichier(t);
    assert.equal(r.ok, false);
    assert.ok(!r.ok && r.erreur.length > 20);
  }
});

test('un import hostile est neutralisé', () => {
  const p = JSON.parse(JSON.stringify(projetComplet()));
  p.organisations = [{ id: 'o', nom: 'x', lien: 'javascript:alert(1)' }];
  p.logo = 'data:image/svg+xml;base64,PHN2Zz4=';
  p.equipe[0].debut = 9999;
  p.equipe[0].cout = 'beaucoup';
  p.inconnu = { a: 1 };
  const r = lireProjet(p);
  assert.ok(r.ok);
  assert.equal(r.projet.organisations[0].lien, '');
  assert.equal(r.projet.logo, '');
  assert.equal(r.projet.equipe[0].debut, 36);
  assert.equal(r.projet.equipe[0].cout, null);
  assert.ok(!('inconnu' in r.projet));
});

test('10. sauvegarde puis restauration : le projet est identique', () => {
  const p = projetComplet();
  const r = lireFichier(JSON.stringify(p));
  assert.ok(r.ok);
  assert.deepEqual(r.projet, p);
  assert.equal(empreinte(r.projet), empreinte(p));
});

test('11. le CSV reprend les chiffres du simulateur', () => {
  const e = entreeDe(projetComplet());
  const [sans, avec] = [simuler(e), simuler(e, 'tous')];
  const lignes = versCsv(sans, avec, 'Référence').split('\r\n');
  assert.equal(lignes.length, 38);
  const c = lignes[2 + 11].split(';');
  proche(Number(c[11].replace(',', '.')), sans.mois[11].tresorerie);
  proche(Number(c[12].replace(',', '.')), avec.mois[11].tresorerie);
});

test('19. un financement non confirmé n’entre jamais dans le résultat principal', () => {
  const p = base();
  p.finance.financements = [
    Object.assign(neuf.financement(), { montant: 1000, mois: 2, statut: 'demande' }),
    Object.assign(neuf.financement(), { montant: 500, mois: 2, statut: 'confirme' }),
  ];
  const e = entreeDe(p);
  assert.equal(simuler(e).mois[1].tresorerie, 10_500);
  assert.equal(simuler(e, 'tous').mois[1].tresorerie, 11_500);
});

test('20. les boucles de dépendances sont détectées, sans bloquer le reste', () => {
  const t = (id: string, dependances: string[]): Tache => ({ ...neuf.tache(), id, titre: id, debut: '2027-01-01', duree: 5, dependances });
  const boucle = [t('a', ['c']), t('b', ['a']), t('c', ['b']), t('d', [])];
  assert.equal(trouverCycles(boucle).length, 1);
  assert.equal(planifier(boucle, '2027-01').prevues.length, 4);
  assert.ok(creeraitCycle([t('a', []), t('b', ['a'])], 'a', 'b'));
  assert.ok(!creeraitCycle([t('a', []), t('b', [])], 'a', 'b'));
});

test('retarder une tâche décale celles qui en dépendent, et elles seules', () => {
  const t = (id: string, debut: string, duree: number, dependances: string[] = []): Tache => ({ ...neuf.tache(), id, debut, duree, dependances });
  const l = [t('a', '2027-01-01', 10), t('b', '2027-01-05', 5, ['a']), t('c', '2027-01-05', 5)];
  assert.equal(versIso(planifier(l, '2027-01').parId.get('b')!.debut), '2027-01-11');
  l[0].duree = 20;
  const plan = planifier(l, '2027-01');
  assert.equal(versIso(plan.parId.get('b')!.debut), '2027-01-21');
  assert.equal(versIso(plan.parId.get('c')!.debut), '2027-01-05');
  const { decales } = planAvecRetard(projetComplet(), 2);
  assert.ok(decales.some((d) => d.jalon && /pilote/i.test(d.titre)));
});

test('rupture, minimum et besoin', () => {
  const p = base();
  p.finance.depenses = [Object.assign(neuf.depense(), { montant: 1000 })];
  p.finance.reserve = 3000;
  const r = simuler(entreeDe(p));
  assert.equal(r.rupture, 11);
  assert.equal(r.minimum, -26_000);
  assert.equal(r.moisMinimum, 36);
  assert.equal(r.besoin, 29_000);
  p.finance.tresorerieInitiale = 100_000;
  const ok = simuler(entreeDe(p));
  assert.equal(ok.rupture, null);
  assert.equal(ok.besoin, 0);
});

test('facturé et encaissé : délais clients et fournisseurs', () => {
  const p = base();
  p.finance.revenus = [revenu({ delai: 2 })];
  p.finance.delaiFournisseurs = 1;
  p.finance.depenses = [Object.assign(neuf.depense(), { montant: 100 })];
  const r = simuler(entreeDe(p));
  assert.equal(r.mois[0].facture, 1000);
  assert.equal(r.mois[1].encaisse, 0);
  assert.equal(r.mois[2].encaisse, 1000);
  assert.equal(r.mois[0].decaissements, 0);
  assert.equal(r.mois[1].decaissements, 100);
  assert.equal(r.creances, 2000);
});

test('modèles de revenus', () => {
  const v = (o: object, m: number) => ventes(revenu(o), m).montant;
  assert.equal(v({ modele: 'abonnement', prix: 50, volume: 2, croissance: 1 }, 3), 200);
  assert.equal(v({ modele: 'abonnement', prix: 50, volume: 1, croissance: 0.5 }, 2), 50, 'pas de demi-client');
  assert.equal(v({ modele: 'redevance', volume: 10_000, taux: 5 }, 1), 500);
  assert.equal(v({ modele: 'hybride', prix: 10, prixEntree: 100, volume: 1, croissance: 1 }, 2), 120);
  const contrats = Array.from({ length: 12 }, (_, i) => v({ modele: 'licence', prix: 1000, volume: 0.25 }, i + 1));
  assert.equal(contrats.reduce((s, x) => s + x, 0), 3000);
  assert.equal(contrats[3], 1000);
  proche(v({ modele: 'usage', prix: 1, volume: 100, evolution: 'pct', croissance: 10 }, 2), 110);
});

test('seuil de rentabilité : seulement avec une marge connue', () => {
  const p = base();
  p.finance.revenus = [revenu({ coutUnitaire: 60 })];
  p.finance.depenses = [Object.assign(neuf.depense(), { montant: 400 })];
  const a = simuler(entreeDe(p)).annees[0];
  proche(a.marge!, 0.4);
  proche(a.seuil!, 12_000);
  p.finance.revenus[0].coutUnitaire = null;
  assert.equal(simuler(entreeDe(p)).annees[0].seuil, null);
});

test('dates des mois et projet vide', () => {
  assert.equal(dateDuMois('2026-11', 1), '2026-11');
  assert.equal(dateDuMois('2026-11', 3), '2027-01');
  assert.equal(dateDuMois('2026-11', 36), '2029-10');
  const r = simuler(entreeDe(projetVide()));
  assert.equal(r.rupture, null);
  assert.equal(r.mois[35].tresorerie, 0);
  assert.ok(suggestions(projetVide()).length > 0);
});

test('prochaines actions : publication sans droits clairs, trésorerie, ignorer', () => {
  const p = base();
  p.pi.publication = 'oui';
  assert.equal(suggestions(p)[0].id, 'pi-publication');
  p.suggestionsIgnorees.push('pi-publication');
  assert.ok(!suggestions(p).some((s) => s.id === 'pi-publication'));
  p.finance.depenses = [Object.assign(neuf.depense(), { montant: 5000 })];
  const s = suggestions(p).find((x) => x.id === 'treso-negative')!;
  assert.match(s.pourquoi, /mois 3/);
});
