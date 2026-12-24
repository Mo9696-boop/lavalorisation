import test from 'node:test';
import assert from 'node:assert/strict';
import { projetVide, neuf } from '../../src/entreprise/modele.ts';
import { entreeDe, simuler } from '../../src/entreprise/finance.ts';
import { argentEnClair, estVierge, etapeIci, etapes, PLUS, plusPour, basculerActuel, basculerClient, basculerPhrase, basculerSuite, basculerVente, poserActuel, poserLimites, dePuces, enPuces, QUESTIONS, questionsPour, reponseA, richesse } from '../../src/entreprise/parcours.ts';
import { contexte, sections } from '../../src/entreprise/documents.ts';
import { projetComplet } from './projet-complet.ts';
import fs from 'node:fs';
import * as C from '../../src/entreprise/conseils.ts';
import { NATURES_PROJET } from '../../src/entreprise/nature.ts';
import { JALONS_PROPOSES, PORTEURS, ROLES, STADES_PROJET, TYPES_RESULTAT, VOIES } from '../../src/entreprise/reference.ts';
import { REGIONS_CARTE } from '../../src/lib/carte-regions.ts';
import { REGIONS } from '../../src/lib/trouver.ts';
const { RICHES, conseil, pagesDe } = C;

test('huit étapes ; les questions sur les droits suivent l’origine du projet', () => {
  assert.deepEqual(QUESTIONS.slice(0, 2).map((q) => q.cle), ['nom', 'nature']);
  for (const nature of ['recherche', 'logiciel', 'idee', 'besoin'] as const) {
    const p = projetVide(''); p.nature = nature; const l = etapes(p);
    assert.deepEqual(l.map((e) => e.cle), ['idee', 'clients', 'protection', 'ventes', 'argent', 'aides', 'planning', 'dossier']);
    assert.ok(l.every((e) => e.questions.length >= 1 && e.questions.length <= 4 && e.modules.length > 0));
    assert.deepEqual(l[2].questions.map((q) => q.cle), [nature === 'recherche' ? 'droits' : 'propriete']);
  }
});
test('projet vide : vierge, rien de rempli, on est à la première étape', () => {
  const p = projetVide('');
  assert.ok(estVierge(p)); assert.ok(etapes(p).every((e) => e.faites === 0 && !e.finie)); assert.equal(etapeIci(p)?.cle, 'idee');
  assert.ok([...QUESTIONS, ...PLUS].every((q) => reponseA(q.cle, p) === '' && !q.repondu(p))); assert.equal(richesse(p).faits, 0);
});
test('le prix n’est demandé que si une vente est prévue', () => {
  const p = projetVide('');
  assert.ok(!questionsPour(p).some((q) => q.cle === 'prix'));
  p.finance.revenus.push(neuf.revenu());
  assert.ok(questionsPour(p).some((q) => q.cle === 'prix'));
});
test('« vous êtes ici » avance quand une étape est remplie, dans n’importe quel ordre', () => {
  const p = projetVide(''); p.finance.tresorerieInitiale = 0; p.finance.depenses.push({ ...neuf.depense(), montant: 700 });
  assert.ok(etapes(p).find((e) => e.cle === 'argent')!.finie); assert.equal(etapeIci(p)?.cle, 'idee');
  Object.assign(p, { nom: 'P', nature: 'logiciel' }); p.resultat.description = 'Une application'; p.resultat.stade = 'maturation';
  assert.equal(etapeIci(p)?.cle, 'clients'); assert.match(reponseA('depenses', p), /700.€ par mois/);
});
test('projet complet : chaque étape remplie a une réponse à montrer', () => {
  const p = projetComplet(); const r = simuler(entreeDe(p), 'confirmes');
  for (const e of etapes(p)) for (const q of [...e.questions, ...e.plus]) if (q.repondu(p)) { const v = reponseA(q.cle, p); assert.ok(v, q.cle); assert.doesNotMatch(v, /undefined|null|NaN/); }
  assert.match(argentEnClair(p, r).apres, /67.500.€/);
});
test('pas assez d’argent pour le premier mois : dit en clair', () => {
  const p = projetVide(''); p.finance.tresorerieInitiale = 0; p.equipe.push({ ...neuf.membre(), statut: 'present', cout: 3000 });
  const a = argentEnClair(p, simuler(entreeDe(p), 'confirmes'));
  assert.equal(`${a.avant} ${a.gros}`, 'Vous n’avez pas encore de quoi payer vos dépenses du premier mois');
  assert.match(a.apres, /108.000.€/);
});

/* ---------- Ce que chaque question apprend ---------- */
test('chaque question a son conseil, et chaque réponse cliquable le sien', () => {
  const toutes = [...QUESTIONS, ...PLUS].map((q) => q.cle); assert.deepEqual(Object.keys(RICHES).sort(), [...toutes].sort());
  const dit = (q: keyof typeof RICHES, l: string[]) => { for (const x of l) assert.ok(RICHES[q].selon?.[x], `${q} : ${x}`); };
  const noms = (l: (readonly [string, ...string[]])[]) => l.map(([x]) => x);
  dit('client', noms(C.CLIENTS)); dit('probleme', noms(C.PROBLEMES)); dit('actuel', noms(C.ACTUELS)); dit('moment', noms(C.RYTHMES)); dit('limites', noms(C.LIMITES)); dit('consequence', noms(C.CONSEQUENCES)); dit('promesse', noms(C.BENEFICES));
  dit('vendre', noms(C.RECUS)); dit('forme', noms(C.FORMES)); dit('prouve', noms(C.PREUVES)); dit('incertain', noms(C.DOUTES)); dit('canaux', noms(C.CANAUX)); dit('partenaires', noms(C.PARTENAIRES)); dit('equipe', noms(C.METIERS)); dit('risques', noms(C.RISQUES)); dit('fonds', C.FONDS.map((x) => x[2]));
  dit('jalons', JALONS_PROPOSES.map((x) => x.titre)); dit('voie', VOIES.map((v) => v.cle)); dit('stade', STADES_PROJET.map((x) => x.cle)); dit('nature', NATURES_PROJET.map((x) => x.cle)); dit('situation', PORTEURS.map((x) => x.cle).filter((x) => x !== 'autre'));
  assert.ok(C.FORMES.every(([x]) => TYPES_RESULTAT.includes(x)), 'les formes restent celles du reste de l’outil'); assert.ok(C.METIERS.every(([x]) => ROLES.includes(x)));
});
test('le conseil suit la réponse ; hors recherche, aucun lien de laboratoire', () => {
  const p = projetVide(''); assert.equal(conseil('stade', p), RICHES.stade.retenir); p.resultat.stade = 'maturation'; assert.equal(conseil('stade', p), RICHES.stade.selon!.maturation);
  p.canevas.canaux = ['Mon réseau', 'Un site internet', 'Ma tante']; assert.equal(conseil('canaux', p), RICHES.canaux.selon!['Un site internet']);
  p.nature = 'logiciel'; for (const q of [...QUESTIONS, ...PLUS]) assert.ok(pagesDe(q.cle, p).every((x) => !x.labo), q.cle); p.nature = 'recherche'; assert.ok(pagesDe('stade', p).length);
});
test('plusieurs façons de vendre : chacune a son prix, et toutes comptent', () => {
  const p = projetVide(''); p.nature = 'logiciel'; basculerVente(p, 'abonnement'); basculerVente(p, 'prestation');
  const [a, b] = p.finance.revenus; Object.assign(a, { prix: 100, volume: 10, debut: 1 });
  const prix = QUESTIONS.find((q) => q.cle === 'prix')!; assert.ok(!prix.repondu(p), 'il manque le prix de la deuxième'); Object.assign(b, { prix: 500, volume: 2, debut: 1 }); assert.ok(prix.repondu(p));
  assert.equal(simuler(entreeDe(p), 'confirmes').mois[0].facture, 2000); assert.equal(reponseA('vente', p), 'Abonnement, Prestation'); assert.match(reponseA('prix', p), /Abonnement : 100.€ × 10 ; Prestation : 500.€ × 2/);
  const t = JSON.stringify(sections('dossier', contexte(p, p.documents.dossier))); assert.match(t, /2 sources de revenus/); assert.match(t, /"titre":"Prestation","gros":"500.€"/);
  assert.equal(conseil('vente', p), RICHES.vente.selon!.prestation); basculerVente(p, 'abonnement'); assert.deepEqual(p.finance.revenus.map((r) => [r.modele, r.prix]), [['prestation', 500]], 'l’autre garde son prix');
});
test('plusieurs clients : le premier est le principal, et ses réponses restent si on l’enlève', () => {
  const p = projetVide(''); basculerClient(p, 'Des commerces'); basculerClient(p, 'Des laboratoires'); assert.equal(p.segments.length, 2); assert.equal(reponseA('client', p), 'Des commerces, des laboratoires');
  p.segments[0].frequence = 'Tous les jours'; p.entretiens.push({ ...neuf.entretien(), segment: p.segments[1].id }); basculerClient(p, 'Des commerces');
  assert.deepEqual(p.segments.map((s) => [s.id === p.segmentPrincipal, s.nom, s.frequence]), [[true, 'Des laboratoires', 'Tous les jours']]); assert.equal(p.entretiens[0].segment, p.segments[0].id);
  basculerClient(p, 'Des laboratoires'); assert.equal(reponseA('client', p), '');
});
test('plusieurs solutions actuelles, plusieurs phrases', () => {
  const p = projetVide(''); basculerClient(p, 'Des commerces'); basculerActuel(p, 'Un cahier'); basculerActuel(p, 'Un tableur'); assert.equal(p.segments[0].solutionActuelle, 'Un cahier, un tableur'); basculerActuel(p, 'Un cahier'); assert.deepEqual([p.concurrents.length, p.segments[0].solutionActuelle], [1, 'Un tableur']);
  let t = basculerPhrase('Mon texte', 'Un rapport.'); assert.equal(t, 'Mon texte. Un rapport.'); t = basculerPhrase(t, 'Une formation.'); assert.equal(basculerPhrase(t, 'Un rapport.'), 'Mon texte. Une formation.');
  let s = ''; for (const x of ['de gagner du temps', 'de dépenser moins', 'de décider plus vite']) s = basculerSuite(s, x); assert.equal(s, 'de gagner du temps, de dépenser moins et de décider plus vite'); assert.equal(basculerSuite(s, 'de dépenser moins'), 'de gagner du temps et de décider plus vite');
  p.resultat.type = 'Logiciel, dispositif'; p.resultat.description = 'Un boîtier.'; assert.match(JSON.stringify(sections('dossier', contexte(p, p.documents.dossier))), /de type « logiciel et dispositif »/);
});
test('chaque dessin demandé existe', () => {
  const src = fs.readFileSync(new URL('../../src/entreprise/dessins.tsx', import.meta.url), 'utf8'); const a = (n: string) => new RegExp(`\\n  '?${n}'?: <`).test(src);
  for (const r of Object.values(RICHES)) assert.ok(a(r.picto), r.picto);
  for (const l of [C.CLIENTS, C.PROBLEMES, C.ACTUELS, C.RYTHMES, C.LIMITES, C.CONSEQUENCES, C.BENEFICES, C.RECUS, C.FORMES, C.PREUVES, C.DOUTES, C.CANAUX, C.PARTENAIRES, C.ACTIVITES, C.MOYENS, C.METIERS, C.ACHATS, C.FONDS, C.RISQUES]) for (const x of l) assert.ok(a(x[1]), x[1]);
  for (const s of STADES_PROJET) assert.ok(a(s.cle), s.cle);
});
test('la carte de France porte les noms de la liste des régions', () => { assert.deepEqual(REGIONS_CARTE.map((r) => r.nom).sort(), [...REGIONS].sort()); });

/* ---------- Les questions facultatives ---------- */
test('questions facultatives : elles n’empêchent jamais une étape d’être remplie', () => {
  const p = projetVide(''); Object.assign(p, { nom: 'P', nature: 'logiciel' }); p.resultat.description = 'Une application'; p.resultat.stade = 'maturation';
  const e = etapes(p)[0]; assert.ok(e.finie); assert.equal(e.plusFaits, 0); assert.ok(e.plus.length >= 4);
  const cles = plusPour(p).map((q) => q.cle); assert.ok(!cles.includes('voie') && !cles.includes('situation') && cles.includes('nouveaute'), 'rien sur les laboratoires pour un logiciel');
  p.nature = 'recherche'; assert.ok(plusPour(p).some((q) => q.cle === 'voie'));
  assert.equal(new Set([...QUESTIONS, ...PLUS].map((q) => q.cle)).size, QUESTIONS.length + PLUS.length);
});
test('ce qu’ils utilisent aujourd’hui va aussi dans la fiche du groupe, sans écraser un texte plus précis', () => {
  const p = projetVide(''); p.segments.push({ ...neuf.segment(), nom: 'Hôtels' }); poserActuel(p, 'Un cahier'); poserActuel(p, 'Un cahier papier'); assert.equal(p.segments[0].solutionActuelle, 'Un cahier papier');
  p.segments[0].solutionActuelle = 'Un cahier à la réception, relu le soir'; poserActuel(p, 'Un tableur'); assert.equal(p.segments[0].solutionActuelle, 'Un cahier à la réception, relu le soir');
  assert.equal(dePuces(['Trop lent', 'Trop cher', 'TVA mal suivie']), 'Trop lent, trop cher, TVA mal suivie'); assert.deepEqual(enPuces('Trop lent, trop cher, perd 2,5 heures'), ['Trop lent', 'Trop cher', 'Perd 2,5 heures']);
});
test('les réponses facultatives arrivent dans le dossier', () => {
  const p = projetVide(''); Object.assign(p, { nom: 'Vigie', nature: 'logiciel', nomEntreprise: 'Vigie SAS' }); p.resultat.probleme = 'Les pannes se perdent.';
  const s = { ...neuf.segment(), nom: 'Les hôtels de 50 chambres', frequence: 'Tous les jours', consequence: 'Du temps perdu', acheteur: 'La direction' }; p.segments.push(s); poserActuel(p, 'Un cahier'); poserLimites(p, 'Trop lent');
  p.proposition.benefice = 'de suivre chaque panne'; p.proposition.approche = 'une application partagée'; p.canevas.canaux = ['Mon réseau', 'Un site internet']; p.risques.push({ ...neuf.risque(), titre: 'Un retard technique', reponse: 'Réduire la première version' });
  const t = JSON.stringify(sections('dossier', contexte(p, p.documents.dossier)));
  for (const x of ['Vigie SAS', 'Tous les jours', 'Du temps perdu', 'Acheteur : la direction', 'Un cahier', 'Trop lent', 'Pour les hôtels de 50 chambres, notre solution permet de suivre chaque panne', 'mon réseau et un site internet', 'Un retard technique', 'Réduire la première version']) assert.ok(t.includes(x), x);
});

/* ---------- L'argent : la phrase suit les chiffres saisis ---------- */
const comptes = (caisse: number, depense: number, vente?: { prix: number; volume: number; debut: number; croissance?: number }) => {
  const p = projetVide(''); p.finance.tresorerieInitiale = caisse; p.finance.depenses.push({ ...neuf.depense(), montant: depense });
  if (vente) p.finance.revenus.push({ ...neuf.revenu(), modele: 'vente', evolution: 'unites', croissance: 0, delai: 0, ...vente });
  const a = argentEnClair(p, simuler(entreeDe(p), 'confirmes'));
  return { ...a, tout: `${a.avant} ${a.gros}. ${a.apres}`.replace(/[\u00a0\u202f]/g, ' ') };
};
test('gagner plus que dépenser : on dit le surplus, jamais un manque', () => {
  const a = comptes(0, 700, { prix: 250, volume: 20, debut: 1 });
  assert.equal(a.ton, 'bien'); assert.match(a.tout, /vous gagnez 154 800 € de plus que vos dépenses/); assert.match(a.tout, /dès le premier mois/); assert.doesNotMatch(a.tout, /manque/);
});
test('ventes plus tard : le manque s’arrête quand les ventes couvrent les dépenses', () => {
  const a = comptes(0, 700, { prix: 250, volume: 20, debut: 9 });
  assert.equal(a.ton, 'attention'); assert.match(a.tout, /Vos ventes couvrent vos dépenses à partir de/); assert.match(a.tout, /il vous manque 5 600 €/); assert.match(a.tout, /Au bout de trois ans, il vous reste/);
});
test('sans vente : ce qui manque, ou ce qui reste', () => {
  assert.match(comptes(1000, 700).tout, /Aucune vente n’est comptée/);
  assert.match(comptes(100000, 700).tout, /suffit pour les trois ans simulés.*il vous reste 74 800 €/i);
});
