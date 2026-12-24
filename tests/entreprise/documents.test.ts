/** Rédaction des documents : rien d'inventé, sections respectées, retouches gardées. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { docVide, empreinte, neuf, projetVide, type Format, type Projet } from '../../src/entreprise/modele.ts';
import { contexte, sections, sectionsChoisies, sujetsAbsents, texteDe, proposition, propositionACompleter, type Bloc } from '../../src/entreprise/documents.ts';
import { projetComplet } from './projet-complet.ts';
import { euros } from '../../src/entreprise/format.ts';

const FORMATS: Format[] = ['fiche', 'dossier', 'presentation', 'feuille'];
const plat = (b: Bloc): string => (b.t === 'table' ? [...b.colonnes, ...b.lignes.flat()].join(' ') : b.t === 'liste' ? b.items.join(' ') : b.t === 'chiffres' ? b.items.map((i) => `${i.v} ${i.l}`).join(' ') : b.t === 'cartes' ? b.items.map((i) => [i.sur, i.titre, i.gros, i.texte, ...(i.lignes ?? [])].filter(Boolean).join(' ')).join('\n') : b.t === 'dates' ? b.items.map((i) => `${i.titre} ${i.dit}`).join('\n') : b.t === 'parts' ? b.items.map((i) => `${i.nom} ${euros(i.v)}`).join(' ') : 'texte' in b ? b.texte : '');
const texte = (p: Projet, f: Format, cfg = docVide()) => sections(f, contexte(p, cfg)).flatMap((s) => [s.titre, ...s.blocs.map(plat)]).join('\n');

test('aucun « undefined », « null », double ponctuation ni crochet dans aucun document', () => {
  const partiel = projetVide();
  partiel.nom = 'Essai';
  partiel.resultat.probleme = 'un problème';
  partiel.segments = [Object.assign(neuf.segment(), { nom: 'Hôpitaux' })];
  partiel.equipe = [neuf.membre()];
  partiel.finance.revenus = [neuf.revenu()];
  for (const p of [projetVide(), partiel, projetComplet()])
    for (const f of FORMATS) {
      const t = texte(p, f);
      assert.doesNotMatch(t, /undefined|\bnull\b|NaN|\[object|\.\.(?!\.)| ,|,\.|\[\w/, `${f} : ${t.match(/.{30}(undefined|null|NaN|\.\.| ,|,\.|\[\w).{0,30}/)?.[0]}`);
    }
});

test('projet vide : pas de section vide, et rien d’affirmé', () => {
  for (const f of FORMATS) {
    const s = sections(f, contexte(projetVide(), docVide()));
    assert.ok(s.every((x) => x.blocs.length > 0));
    assert.doesNotMatch(texte(projetVide(), f), /brevet déclaré|partenariat|clients? signé/i);
  }
  assert.ok(sections('presentation', contexte(projetVide(), docVide())).length <= 2);
});

test('une intention n’est pas un fait', () => {
  const p = projetComplet();
  const t = texte(p, 'dossier');
  assert.match(t, /licence .* est envisagée ; elle n’est pas signée/);
  assert.match(t, /Aucun brevet n’est déclaré/);
  assert.match(t, /Envisagé/);
  assert.match(t, /n’est pas acquis/);
  p.pi.brevet = '';
  p.pi.licence = '';
  assert.doesNotMatch(texte(p, 'dossier'), /brevet|licence .* envisagée/i);
});

test('11. les chiffres du document sont ceux du simulateur', () => {
  const p = projetComplet();
  const c = contexte(p, docVide());
  const t = texte(p, 'dossier');
  for (const a of c.sans.annees) assert.ok(t.includes(euros(a.facture)) && t.includes(euros(a.tresorerie)));
  assert.ok(t.includes(euros(c.sans.besoin)));
  const cfg = { ...docVide(), scenario: 'prudent' };
  assert.notEqual(contexte(p, cfg).sans.besoin, c.sans.besoin);
  assert.match(texte(p, 'dossier', cfg), /Scénario prudent/);
});

test('15. sections masquées et ordre choisi', () => {
  const p = projetComplet();
  const cfg = { ...docVide(), masquees: ['pi', 'risques'], ordre: ['equipe', 'resume'] };
  const ids = sectionsChoisies('dossier', contexte(p, cfg)).map((s) => s.id);
  assert.ok(!ids.includes('pi') && !ids.includes('risques'));
  assert.ok(ids.indexOf('equipe') < ids.indexOf('resume'));
});

test('16-17. une retouche est gardée, et signalée quand la donnée change', () => {
  const cfg = docVide();
  assert.deepEqual(texteDe(cfg, 'a', 'généré'), { texte: 'généré', retouche: false, perime: false });
  cfg.textes.a = { texte: 'mon texte', base: 'généré' };
  assert.deepEqual(texteDe(cfg, 'a', 'généré'), { texte: 'mon texte', retouche: true, perime: false });
  assert.deepEqual(texteDe(cfg, 'a', 'nouveau'), { texte: 'mon texte', retouche: true, perime: true });
  const p = projetComplet();
  const e = empreinte(p);
  p.finance.revenus[0].prix = 600;
  assert.notEqual(empreinte(p), e);
});

test('proposition de valeur : complète ou signalée', () => {
  const p = projetComplet();
  assert.match(proposition(p)!, /^Pour les bureaux d’inspection de ponts, notre solution permet de voir .*, grâce à une méthode .*, avec comme preuve actuelle un prototype/);
  p.proposition.benefice = '';
  assert.equal(proposition(p), null);
  assert.match(propositionACompleter(p), /\[bénéfice\]/);
});

test('présentation : dix à douze diapositives pour un projet complet (couverture comprise), plus deux annexes', () => {
  const l = sections('presentation', contexte(projetComplet(), docVide()));
  const n = l.filter((s) => !s.id.startsWith('annexe-')).length + 1;
  assert.equal(l.length + 1 - n, 2);
  assert.ok(n >= 10 && n <= 12, String(n));
});

test('ce qui n’a pas de réponse n’apparaît pas dans un document', () => {
  const p = projetVide(''); Object.assign(p, { nom: 'Essai', nature: 'logiciel' }); p.resultat.probleme = 'Un problème.'; p.segments = [Object.assign(neuf.segment(), { nom: 'Des hôtels' })]; p.concurrents = [Object.assign(neuf.concurrent(), { nom: 'Un cahier' })];
  p.equipe = [Object.assign(neuf.membre(), { role: 'Direction' })]; p.finance.revenus = [Object.assign(neuf.revenu(), { prix: 90, volume: 2 })]; p.risques = [Object.assign(neuf.risque(), { titre: 'Un retard' })];
  for (const x of [p, projetVide(''), projetComplet()]) for (const f of FORMATS) assert.doesNotMatch(texte(x, f), /renseign|À décider|n’est pas décrit|aucune tâche/i, f);
  assert.ok(sujetsAbsents(p).includes('le planning')); assert.deepEqual(sections('dossier', contexte(projetVide(''), docVide())), []);
});
