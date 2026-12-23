/* Les réponses doivent aller avec le projet : aides, structures, mots, planning. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { lireProjet, neuf, projetVide, type Projet } from '../../src/entreprise/modele.ts';
import { correspond, structuresPour, type ActeurCourt, type DispositifCourt, type DonneesAtelier } from '../../src/entreprise/donnees.ts';
import { nomModule, stadesPour, vuesPour } from '../../src/entreprise/nature.ts';
import { exigences } from '../../src/entreprise/tri-aides.ts';
import { planDepart } from '../../src/entreprise/plans.ts';
import { planifier, versJour } from '../../src/entreprise/calendrier.ts';
import { groupeDe, icsDuPlan, pointPlan } from '../../src/entreprise/planning.ts';
import { suggestions } from '../../src/entreprise/regles.ts';

const hotel = (o: Partial<Projet> = {}) => Object.assign(projetVide(''), { nom: 'Hôtel', nature: 'logiciel', domaine: 'Tourisme, hôtellerie et restauration', region: 'Bretagne', porteur: 'entrepreneur', ...o }) as Projet;
const auStade = (p: Projet, s = 'incubation') => { p.resultat.stade = s; return p; };
const fiche = (id: string, nom: string, resume: string, beneficiaires: string[], stades = ['incubation', 'creation-amorcage'], region = '') => ({ id, nom, resume, beneficiaires, stades, region }) as unknown as DispositifCourt;
const AGRI = fiche('a', 'Aliments de demain', 'Pour les entreprises de l’agriculture et de l’alimentation.', ['startup']);
const LABO = fiche('cnrs-rise', 'CNRS Rise', 'Accompagne les start-up qui exploitent une technologie du CNRS.', ['startup']);
const RD = fiche('r', 'Aide deeptech', 'Finance des dépenses de R&D.', ['startup']);
const PRET = fiche('p', 'Prêt d’honneur', 'Un prêt à taux zéro pour créer son entreprise.', []);
const CREATION = fiche('g', 'Garantie création', 'Garantit le prêt d’une jeune entreprise.', ['startup', 'pme'], ['creation-amorcage']);

test('application pour un hôtel : ni agricole, ni laboratoire, ni R&D ; les aides à la création sortent', () => {
  const p = auStade(hotel()); const garde = (d: DispositifCourt) => correspond(d, p).retenu;
  assert.deepEqual([AGRI, LABO, RD, PRET, CREATION].map(garde), [false, false, false, true, true]);
  p.rd = 'oui'; assert.deepEqual([AGRI, LABO, RD].map(garde), [false, false, true], 'une technologie nouvelle ouvre la R&D, pas l’agricole');
});
test('projet agricole : l’aide agricole sort ; un laboratoire garde ses aides', () => {
  const p = auStade(hotel({ domaine: 'Agriculture et alimentation' })); assert.ok(correspond(AGRI, p).retenu); assert.ok(correspond(AGRI, p).raisons.includes('votre domaine'));
  const labo = auStade(hotel({ nature: 'recherche', domaine: 'Numérique et logiciel', porteur: 'chercheur' }), 'maturation');
  assert.ok(correspond(fiche('m', 'Prématuration', 'Pour les équipes de recherche.', ['chercheur'], ['maturation']), labo).retenu);
});
test('une fiche réservée aux équipes de recherche est reconnue à ses bénéficiaires', () => {
  assert.ok(exigences(fiche('x', 'X', 'Y', ['chercheur', 'laboratoire'])).labo); assert.ok(!exigences(PRET).labo);
});
test('structures : pas de SATT ni de pôle santé pour un hôtel', () => {
  const a = (id: string, type: string, domaines: string[] = []) => ({ id, nom: id, type, groupe: 'accompagnement', region: 'Bretagne', domaines, page: '' }) as unknown as ActeurCourt;
  const d = { dispositifs: [], acteurs: [a('satt', 'SATT'), a('sante', 'Technopole', ['Healthtech, biotech']), a('tech', 'Technopole'), a('inc', 'Incubateur')] } as unknown as DonneesAtelier;
  assert.deepEqual(structuresPour(d, hotel()).map((x) => x.id), ['inc', 'tech']);
  assert.ok(structuresPour(d, hotel({ nature: 'recherche', domaine: '' })).some((x) => x.id === 'satt'));
});
test('les mots suivent l’origine du projet', () => {
  const p = hotel(); const r = hotel({ nature: 'recherche' });
  assert.equal(nomModule('science', p), 'Description du projet'); assert.equal(nomModule('science', r), 'Résultat de recherche');
  assert.ok(!vuesPour(p).some((v) => v.modules.includes('voie'))); assert.ok(vuesPour(r).some((v) => v.modules.includes('voie')));
  assert.doesNotMatch(stadesPour(p).map((s) => s[1]).join(' '), /recherche|labo|preuve de concept/i);
  assert.doesNotMatch(suggestions(auStade(p)).map((s) => s.titre + s.pourquoi).join(' '), /laborato|SATT|service de valorisation/i);
});
test('un ancien projet sans origine s’ouvre ; une origine inconnue est ignorée', () => {
  const v = JSON.parse(JSON.stringify(projetVide(''))); delete v.nature; delete v.rd;
  { const l = lireProjet(v); assert.ok(l.ok); assert.equal(l.projet.nature, ''); }; v.nature = 'autre chose'; { const l = lireProjet(v); assert.ok(l.ok); assert.equal(l.projet.nature, ''); };
});
test('planning de départ : dans l’ordre, sans boucle, sans retard, sans refaire ce qui est fait', () => {
  for (const nature of ['recherche', 'logiciel'] as const) for (const stade of ['recherche', 'maturation', 'incubation', 'industrialisation']) {
    const t = planDepart(auStade(hotel({ nature }), stade), '2027-01-04'); const plan = planifier(t, '2027-01'); const ids = new Set(t.map((x) => x.id));
    assert.ok(t.length >= 6); assert.equal(ids.size, t.length); assert.equal(plan.cycles.length, 0); assert.ok(plan.prevues.every((x) => x.retard === 0), `${nature} ${stade}`);
    assert.ok(t.every((x) => x.dependances.every((d) => ids.has(d))));
  }
  assert.ok(!planDepart(auStade(hotel(), 'incubation')).some((x) => x.id === 'dep-version'));
});
test('point du planning et fichier agenda', () => {
  const T = (id: string, debut: string, duree: number, o = {}) => ({ ...neuf.tache(), id, titre: id, debut, duree, ...o });
  const plan = planifier([T('vieux', '2027-01-01', 3), T('fini', '2027-01-01', 3, { statut: 'fait' }), T('bientôt', '2027-02-03', 5), T('Salon, stand ; démo', '2027-03-20', 0, { type: 'jalon' })], '2027-01');
  const auj = versJour('2027-02-01'); const pt = pointPlan(plan, auj);
  assert.deepEqual([pt.retards, pt.semaine, pt.jalon?.debut], [1, 1, versJour('2027-03-20')]);
  assert.deepEqual(plan.prevues.map((x) => groupeDe(x, auj)), ['retard', 'fait', 'semaine', 'plus-tard']);
  const ics = icsDuPlan(plan, 'Hôtel', new Date('2027-02-01T08:00:00Z'));
  assert.equal(ics.match(/BEGIN:VEVENT/g)?.length, 3); assert.match(ics, /DTSTART;VALUE=DATE:20270203\r\nDTEND;VALUE=DATE:20270208/); assert.match(ics, /SUMMARY:Salon\\, stand \\; démo/);
  assert.ok(ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
});
