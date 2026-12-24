// Parcours complets de l'atelier dans un vrai Chrome.
//   node tests/entreprise/parcours.mjs [dist | http://localhost:3700] [groupe]
// Groupes indépendants (à lancer en parallèle) : depart, saisie, finances, pilotage, route, studio, donnees, acces.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { lancer } from './navigateur.mjs';
import { projetComplet } from './projet-complet.ts';

const SITE = process.argv[2] ?? 'dist';
const CHOIX = process.argv[3];
const URL_A = '/creer-votre-entreprise/atelier';
const N = await lancer(SITE);
let rates = 0;
const MODULES = ['accueil', 'guide', 'tableau', 'science', 'besoin', 'marche', 'clients', 'pi', 'voie', 'equipe', 'modele', 'pistes', 'finances', 'etsi', 'analyses', 'route', 'risques', 'creation', 'aides', 'bibliotheque', 'visuel', 'studio'];
const CAS = { depart: [], saisie: [], finances: [], pilotage: [], route: [], studio: [], donnees: [], acces: [] };
const cas = (g, nom, f) => CAS[g].push([nom, f]);
const texte = (p, s) => p.ev(`document.querySelector(${JSON.stringify(s)})?.innerText.replace(/[\\u00a0\\u202f]/g,' ') ?? ''`);
const stocke = (p, cle = 'lv-entreprise') => p.ev(`JSON.parse(localStorage.getItem(${JSON.stringify(cle)}))`);
const enregistre = async (p) => { await p.attendre(500); await p.jusqua(`document.querySelector('.ate-projet span').textContent.startsWith('Enregistré')`, 'enregistrement'); };
const vider = async (p) => { await p.aller('/mentions-legales'); await p.ev('localStorage.clear()'); };
const ouvrir = async (p, q = '') => { await p.aller(URL_A + q); await p.jusqua(`document.querySelector('.ate-centre')`, 'atelier'); await p.attendre(150); };
const carte = async (p, t) => { await p.ev(`[...document.querySelectorAll('.gui-cartes label')].find(x=>x.textContent.trim().startsWith(${JSON.stringify(t)})).querySelector('input').click()`); await p.attendre(120); };
const suite = async (p, t = 'Continuer') => { await p.clic(t, '.gui-suite'); await p.attendre(120); };
const question = (p) => texte(p, '.gui h2');
const complet = async (p) => { await vider(p); await p.ev(`localStorage.setItem('lv-entreprise',${JSON.stringify(JSON.stringify(projetComplet()))})`); await ouvrir(p); };

/* ---------- Départ ---------- */
const etape = async (p, cle) => { await p.ev(`document.querySelector('.par-ligne a[href="#guide/${cle}"], .lig a[href="#guide/${cle}"]').click()`); await p.jusqua(`document.querySelector('.gui') && location.hash.startsWith('#guide/${cle}')`, 'étape ' + cle); await p.attendre(150); };
/* L'étape remplie enchaîne sur les questions facultatives : on peut toujours en sortir. */
const surLaLigne = async (p) => { if (await p.ev(`!!document.querySelector('.gui')`)) await p.clic('Revenir au parcours', '.gui-suite'); await p.jusqua(`document.querySelector('.par-ligne')`, 'la ligne'); };
const carteDe = (p, cle) => texte(p, `.par-ligne a[href="#guide/${cle}"]`);
cas('depart', 'projet neuf : la première question est le nom, seule à l’écran, même si l’adresse vise un autre écran', async (p) => {
  await vider(p); await ouvrir(p); assert.match(await question(p), /Comment s’appelle votre projet/);
  assert.equal(await p.ev(`document.querySelectorAll('.ate-nav').length`), 0, 'pas de ligne avant le nom');
  await vider(p); await ouvrir(p, '#finances'); assert.match(await question(p), /Comment s’appelle votre projet/);
});
cas('depart', 'une fois nommé, le projet entier apparaît : huit étapes, on est à la première', async (p) => {
  await p.remplir('Nom du projet', 'Projet Express'); assert.equal(await p.ev(`document.querySelectorAll('.ate-nav').length`), 0, 'la ligne ne surgit pas pendant la saisie'); await suite(p); await surLaLigne(p);
  assert.equal(await p.ev(`document.querySelectorAll('.par-ligne li').length`), 8); assert.match(await texte(p, '.par-ligne .est-ici'), /L’idée[\s\S]*Vous êtes ici/); assert.equal(await p.ev(`!!document.querySelector('.par-essai')`), false, 'pas de curseurs sans chiffres');
  assert.equal(await p.ev(`document.querySelectorAll('.scene g').length`), 8); assert.equal(await p.ev(`document.querySelectorAll('.scene .est-pleine').length`), 0, 'tout est au crayon'); assert.match(await p.ev(`document.querySelector('.scene svg').getAttribute('aria-label')`), /Votre boutique/); assert.ok(await p.ev(`!document.querySelector('.scene figcaption')`), 'aucune légende sous le dessin');
});
cas('depart', 'entrer dans une étape, répondre, revenir : la carte se remplit et on avance', async (p) => {
  await p.clic('Continuer cette étape', '.par'); assert.match(await question(p), /D’où part votre projet/); await carte(p, 'D’un résultat de recherche'); await suite(p); assert.match(await question(p), /Qu’avez-vous trouvé/);
  await p.remplir('Votre projet en quelques mots', 'Un capteur souple.'); await suite(p); assert.match(await question(p), /Où en êtes-vous/);
  await p.ev('history.back()'); await p.attendre(300); assert.match(await question(p), /Qu’avez-vous trouvé/); await suite(p); await carte(p, 'J’ai un prototype'); await suite(p); await surLaLigne(p);
  assert.equal(await p.ev(`[...document.querySelectorAll('.scene .est-pleine')].map(g=>g.dataset.partie).join()`), 'idee', 'seule la partie remplie est en couleurs'); assert.match(await p.ev(`document.querySelector('.scene svg').getAttribute('aria-label')`), /Votre laboratoire/, 'un résultat de recherche donne un laboratoire');
  assert.match(await carteDe(p, 'idee'), /Un capteur souple/); assert.match(await texte(p, '.par-ligne .est-ici'), /Les clients/); assert.match(await texte(p, '.par-suite'), /L’idée : étape remplie/);
  await enregistre(p); await ouvrir(p); await surLaLigne(p); assert.match(await carteDe(p, 'idee'), /Un capteur souple/);
  await etape(p, 'clients'); await p.remplir('Votre premier groupe', 'Les centres de rééducation'); await suite(p); await p.remplir('Le problème', 'La mesure prend une heure.'); await suite(p); await p.remplir('Ce qu’ils utilisent', 'Un mètre ruban'); await suite(p); await surLaLigne(p);
  await etape(p, 'protection'); await p.ev(`document.querySelectorAll('.gui .ch--rep').forEach(x=>x.querySelector('input').click())`); await p.attendre(150); assert.match(await texte(p, '.gui-aussitot'), /service de valorisation/); await suite(p); await surLaLigne(p);
  await enregistre(p); const d = await stocke(p); assert.equal(d.segments.length, 1); assert.equal(d.segmentPrincipal, d.segments[0].id); assert.equal(d.pi.publication, 'oui'); assert.deepEqual([d.concurrents.length, d.concurrents[0].nom], [1, 'Un mètre ruban']);
});
cas('depart', 'ventes, argent, aides, planning : la ligne montre les vrais résultats', async (p) => {
  await etape(p, 'ventes'); await carte(p, 'Un abonnement'); await suite(p); await p.remplir('Abonnement mensuel', '300'); await p.remplir('Clients actifs', '2'); await p.remplir('De plus chaque mois', '1'); await suite(p); await surLaLigne(p); assert.match(await carteDe(p, 'ventes'), /300 €/);
  await etape(p, 'argent'); await p.remplir('Argent disponible', '60 000'); await suite(p); await p.remplir('Salaires par mois', '5 000'); await p.remplir('Autres dépenses', '1 000'); assert.match(await texte(p, '.gui-aussitot'), /Votre argent suffit jusqu’à/); await suite(p); await surLaLigne(p); assert.match(await carteDe(p, 'argent'), /Votre argent suffit/);
  await etape(p, 'aides'); await p.remplir('Domaine', 'Santé et biotechnologies'); await p.remplir('Région', 'Bretagne'); await p.jusqua(`document.querySelector('.gui-aussitot')`, 'aides trouvées'); await suite(p); await surLaLigne(p); assert.match(await carteDe(p, 'aides'), /aides? à regarder/);
  await etape(p, 'planning'); await p.clic('Créer ce planning', '.gui'); await suite(p); await surLaLigne(p); assert.match(await carteDe(p, 'planning'), /0 sur \d+ terminés/); assert.match(await texte(p, '.par-ligne .est-ici'), /Le dossier/);
  await enregistre(p); const d = await stocke(p);
  assert.equal(d.finance.tresorerieInitiale, 60000); assert.equal(d.equipe.length, 1); assert.equal(d.equipe[0].cout, 5000); assert.equal(d.finance.depenses.length, 1); assert.equal(d.finance.depenses[0].montant, 1000);
  assert.deepEqual([d.finance.revenus.length, d.finance.revenus[0].modele, d.finance.revenus[0].prix, d.finance.revenus[0].volume], [1, 'abonnement', 300, 2]); assert.ok(d.taches.length >= 8);
});
cas('depart', 'curseurs : la ligne suit, les chiffres du projet ne changent pas', async (p) => {
  const avant = JSON.stringify((await stocke(p)).finance); const v = await texte(p, '.par-verdict'); const c = await carteDe(p, 'ventes');
  await p.ev(`(()=>{const e=document.querySelector('.par-essai input[type=range]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'200');e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await p.attendre(200);
  assert.notEqual(await texte(p, '.par-verdict'), v); assert.notEqual(await carteDe(p, 'ventes'), c); await enregistre(p).catch(() => {}); assert.equal(JSON.stringify((await stocke(p)).finance), avant);
  await p.clic('Revenir à mes chiffres', '.par-essai'); assert.equal(await texte(p, '.par-verdict'), v);
});
cas('depart', 'étape déjà remplie : résumé, modifier une réponse, étape suivante', async (p) => {
  await etape(p, 'idee'); assert.match(await texte(p, '.ri-fiche'), /Un capteur souple/); await p.ev(`document.querySelectorAll('.ri-fiche button')[2].click()`); await p.attendre(250);
  await p.remplir('Votre projet en quelques mots', 'Un capteur rigide.'); await suite(p, 'Valider'); assert.match(await texte(p, '.ri-fiche'), /Un capteur rigide/);
  await p.clic('Étape suivante', '.gui-suite'); await p.attendre(200); assert.match(await question(p), /Les clients/); await p.clic('Revenir au parcours', '.gui-suite'); await surLaLigne(p); assert.match(await carteDe(p, 'idee'), /rigide/);
});
cas('depart', 'aller plus loin : les questions s’enchaînent, se cliquent, se passent, et arrivent dans le dossier', async (p) => {
  const puce = async (t) => { await p.clic(t, '.puces'); await p.attendre(100); };
  await etape(p, 'clients'); assert.match(await texte(p, '.ri-fiche .est-plein'), /Votre client\s*Les centres de rééducation/); await p.clic('Quand ce problème', '.ri-fiche'); await p.attendre(200);
  assert.match(await texte(p, '.gui .ate-sur'), /pour aller plus loin/); const c = await texte(p, '.ri-conseil p'); await puce('Tous les jours'); assert.notEqual(await texte(p, '.ri-conseil p'), c, 'le conseil suit la réponse'); assert.match(await texte(p, '.ri-rythme'), /365 fois/); assert.match(await texte(p, '.ri-portrait'), /4 sur 11[\s\S]*Fréquence : Tous les jours/); await suite(p);
  assert.match(await question(p), /ce qui ne va pas/); assert.match(await texte(p, '.puces legend'), /mètre ruban/); await puce('Trop lent'); await puce('Source d’erreurs'); await puce('Autre réponse'); await p.remplir('Votre réponse', 'Pas de suivi'); assert.match(await texte(p, '.ri-conseil p'), /récit de la dernière erreur/); await suite(p);
  assert.match(await question(p), /si rien ne change/); await suite(p, 'Passer'); await p.remplir('Notre solution permet', 'de mesurer en une minute'); await p.remplir('grâce à', 'un capteur souple'); assert.match(await texte(p, '.ri-phrase'), /Pour les centres de rééducation, notre solution permet de mesurer en une minute/); await suite(p);
  assert.match(await question(p), /qui paie/); await p.remplir('La personne qui s’en sert', 'Le kiné'); await p.clic('La même personne', '.gui-corps'); await surLaLigne(p);
  await enregistre(p); const d = await stocke(p); assert.equal(d.segments[0].decideur, 'Le kiné'); assert.deepEqual([d.segments[0].frequence, d.segments[0].limites, d.segments[0].solutionActuelle, d.concurrents[0].limites], ['Tous les jours', 'Trop lent, source d’erreurs, pas de suivi', 'Un mètre ruban', 'Trop lent, source d’erreurs, pas de suivi']);
  assert.match(await carteDe(p, 'clients'), /4 détails à ajouter/); await etape(p, 'dossier'); assert.match(await texte(p, '.riche'), /Les clients[\s\S]*7 sur 11/);
});
cas('depart', 'réponses en images : cliquer remplit, un texte déjà écrit se récupère', async (p) => {
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'Images'); await suite(p); await surLaLigne(p); await etape(p, 'clients');
  const v = () => p.ev(`document.querySelector('.gui-corps input[type=text]').value`);
  await p.clic('Des commerces', '.puces'); assert.equal(await v(), 'Des commerces'); assert.match(await texte(p, '.ri-conseil p'), /cinq près de chez vous/); await p.clic('Des laboratoires', '.puces'); assert.equal(await v(), 'Des commerces', 'le premier reste principal'); assert.equal(await p.ev(`document.querySelectorAll('.puces [aria-pressed=true]').length`), 2); await p.clic('Des laboratoires', '.puces');
  await p.remplir('Votre premier groupe', 'Les boulangeries de Lyon'); await p.clic('Des commerces', '.puces'); assert.equal(await v(), 'Les boulangeries de Lyon', 'un clic n’efface pas ce qui est écrit'); await p.clic('Des commerces', '.puces'); await p.clic('Annuler'); await p.attendre(150); assert.equal(await p.ev(`document.querySelectorAll('.puces [aria-pressed=true]').length`), 1, 'Annuler rend le groupe');
  await suite(p); await p.clic('Ils perdent trop de temps', '.puces'); await p.clic('Ils font des erreurs', '.puces'); assert.equal(await p.ev(`document.querySelector('.gui-corps textarea').value`), 'Ils perdent trop de temps. Ils font des erreurs.'); await suite(p); await p.clic('Un cahier', '.puces'); await p.clic('Un tableur', '.puces'); await suite(p); assert.match(await question(p), /Quand ce problème/);
  assert.ok(await p.ev(`[...document.querySelectorAll('.ri-voir a')].every(a=>a.target==='_blank'&&/^https:/.test(a.href)||a.getAttribute('href').startsWith('/'))`)); await p.ev(`document.querySelectorAll('.ri-portrait button')[0].click()`); await p.attendre(250); assert.match(await question(p), /Qui en a besoin/);
});
cas('depart', 'les activités : on clique, on glisse, et seul ce qu’on garde est enregistré', async (p) => {
  const va = async (h) => { await p.ev(`location.hash='guide/${h}'`); await p.attendre(300); };
  const glisse = async (sel, v) => { await p.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'${v}');e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await p.attendre(150); };
  await vider(p); await ouvrir(p); assert.ok(await p.ev(`!document.querySelector('.ri-conseil,.ri-portrait')`), 'le nom reste seul à l’écran'); await p.remplir('Nom du projet', 'Activités'); await suite(p); await surLaLigne(p);
  await va('protection/1'); await p.ev(`document.querySelectorAll('.act-vf button')[0].click()`); await p.attendre(100); assert.match(await texte(p, '.act-suite'), /Non, c’est faux[\s\S]*cession des droits/);
  await va('ventes/1'); await carte(p, 'Vendre un produit'); await va('ventes/2'); assert.match(await texte(p, '.act-prix'), /Il vous faut 30 unités/); await glisse('.act-prix input', 300); assert.match(await texte(p, '.act-prix'), /Il vous faut 10 unités/); await enregistre(p); assert.equal((await stocke(p)).finance.revenus[0].prix, null, 'un essai ne change rien'); await p.clic('Garder 300', '.act-prix'); await enregistre(p); assert.equal((await stocke(p)).finance.revenus[0].prix, 300);
  await va('ventes/1'); await carte(p, 'Un service'); assert.equal(await p.ev(`document.querySelectorAll('.gui-cartes input:checked').length`), 2); await va('ventes/2'); await p.remplir('Unités vendues', '10'); await p.remplir('Prix d’une prestation', '500'); await p.remplir('Prestations par mois', '2'); assert.match(await texte(p, '.act-parts'), /48 000 €[\s\S]*36 000 €[\s\S]*12 000 €/); assert.match(await texte(p, '.act-prix'), /Le prix de…/);
  await va('ventes/1'); await carte(p, 'Un service'); await p.clic('Annuler'); await p.attendre(150); await enregistre(p); assert.deepEqual((await stocke(p)).finance.revenus.map((r) => [r.modele, r.prix, r.volume]), [['vente', 300, 10], ['prestation', 500, 2]], 'Annuler rend la façon de vendre'); await carte(p, 'Un service'); await va('ventes/2'); await p.ev(`(()=>{const e=[...document.querySelectorAll('.gui label')].find(l=>l.textContent.startsWith('Unités vendues')).querySelector('input')??document.querySelectorAll('.gui input[type=text]')[1];Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'');e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await p.attendre(150);
  await va('argent/1'); await p.ev(`document.querySelectorAll('.puces button')[3].click()`); await p.attendre(100); await va('argent/2'); await p.remplir('Autres dépenses', '4 000'); assert.match(await texte(p, '.act-caisse'), /Il reste\s*6 000 €/); await p.clic('Aller au premier mois à sec', '.act-caisse'); assert.match(await texte(p, '.act-caisse'), /Il manque\s*2 000 €/);
  await va('argent/3'); await p.clic('Commercial', '.puces'); await va('argent/4'); await p.clic('Une machine', '.puces'); await p.remplir('Une machine', '8 000'); await va('argent/5'); await p.clic('Un prêt', '.puces'); await p.remplir('Un prêt', '20 000'); await enregistre(p);
  let d = await stocke(p); assert.deepEqual(d.equipe.map((m) => m.role), ['Commercial']); assert.deepEqual(d.finance.depenses.map((x) => [x.nature, x.montant]), [['recurrente', 4000], ['ponctuelle', 8000]]); assert.deepEqual([d.finance.financements[0].type, d.finance.financements[0].montant], ['pret', 20000]);
  await p.clic('Un prêt', '.puces'); assert.equal(await p.ev(`document.querySelector('.puces button:nth-child(3)').getAttribute('aria-pressed')`), 'false'); await p.clic('Annuler'); await p.attendre(150); await enregistre(p); assert.equal((await stocke(p)).finance.financements.length, 1, 'Annuler rend le prêt');
  await va('aides/1'); await p.ev(`[...document.querySelectorAll('.act-france g')].find(g=>g.querySelector('title').textContent==='Occitanie').dispatchEvent(new MouseEvent('click',{bubbles:true}))`); await enregistre(p); assert.equal((await stocke(p)).region, 'Occitanie');
  await va('planning/2'); await p.clic('Première vente', '.puces'); await p.attendre(150); const auj = Math.floor(Date.now() / 864e5); await glisse('.act-dates input', auj + 100); await enregistre(p); d = await stocke(p); assert.deepEqual([d.taches.length, d.taches[0].debut, d.taches[0].preuve], [1, new Date((auj + 100) * 864e5).toISOString().slice(0, 10), 'Facture']);
  await va('dossier/1'); assert.match(await texte(p, '.act-livret article'), /Activités/); const n = await p.ev(`document.querySelectorAll('.act-livret nav li').length`); for (let i = 1; i < n; i++) { await p.clic('Tourner la page', '.act-livret'); const t = await texte(p, '.act-livret article'); assert.ok(t.length > 10, `page ${i}`); assert.doesNotMatch(t, /undefined|NaN|\bnull\b|\[object/); } assert.ok(await p.ev(`document.querySelectorAll('.act-livret footer button')[1].disabled`));
});
cas('depart', 'chaque question facultative s’ouvre, sur un projet vide comme sur un projet complet', async (p) => {
  const tout = async (nom) => { for (const [k, n] of [['idee', 9], ['clients', 11], ['protection', 5], ['ventes', 6], ['argent', 6], ['aides', 3], ['planning', 3]]) for (let i = 1; i <= n; i++) { await p.ev(`location.hash='guide/${k}/${i}'`); await p.attendre(90); const t = await texte(p, '.gui'); assert.ok(t.length > 60, `${nom} ${k}/${i}`); assert.doesNotMatch(t, /undefined|NaN|\bnull\b|\[object/, `${nom} ${k}/${i}`); assert.ok(await p.ev(`document.documentElement.scrollWidth<=innerWidth`), `${nom} ${k}/${i} déborde`); } };
  await complet(p); const avant = await stocke(p); await tout('complet'); const apres = await stocke(p); assert.deepEqual({ ...apres, maj: '' }, { ...avant, maj: '' }, 'ouvrir ne change rien');
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'Vide'); await suite(p); await surLaLigne(p); await tout('vide');
});
cas('depart', 'projet détaillé : ouvrir chaque question ne l’écrase pas', async (p) => {
  await complet(p); const avant = JSON.stringify((await stocke(p)).finance);
  for (const k of ['idee/3', 'clients', 'clients/3', 'protection/1', 'ventes/1', 'ventes/2', 'argent', 'argent/1', 'argent/2', 'aides', 'planning', 'planning/1', 'dossier', 'dossier/1', 'inconnu/9']) { await p.ev(`location.hash='guide/${k}'`); await p.attendre(250); assert.ok(await p.ev(`!!document.querySelector('.gui h2')`), k); assert.doesNotMatch(await texte(p, '.gui'), /undefined|NaN|\bnull\b/, k); }
  assert.equal(JSON.stringify((await stocke(p)).finance), avant);
});
cas('depart', 'application pour un hôtel : ni mots de laboratoire, ni aides hors sujet', async (p) => {
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'Appli Hôtel'); await suite(p); await surLaLigne(p); await etape(p, 'idee'); await carte(p, 'D’un logiciel'); await suite(p);
  assert.match(await question(p), /Que fait votre logiciel/); await p.remplir('Votre projet en quelques mots', 'Une application pour les équipes d’un hôtel.'); await suite(p); await carte(p, 'Ma première version marche'); await suite(p); await surLaLigne(p);
  await etape(p, 'protection'); assert.match(await question(p), /Tout est-il bien à vous/); await suite(p, 'Passer'); await surLaLigne(p);
  await etape(p, 'aides'); await p.remplir('Domaine', 'Tourisme, hôtellerie et restauration'); await p.remplir('Région', 'Auvergne-Rhône-Alpes'); await suite(p); await surLaLigne(p);
  await p.module('aides'); await p.jusqua(`document.querySelector('.ate-aide')`, 'aides'); for (let k = 0; k < 3; k++) if (await p.ev(`[...document.querySelectorAll('.ate-centre button')].some(b=>b.textContent==='En voir plus')`)) await p.clic('En voir plus');
  const noms = await p.ev(`[...document.querySelectorAll('.ate-aide h4')].map(x=>x.textContent).join(' | ')`); assert.match(noms, /honneur/i); assert.doesNotMatch(noms, /CNRS|INRAE|Inserm|agro|agri|food|cancer|défense/i); assert.doesNotMatch(await texte(p, '.ate-acteurs'), /SATT|Filiale de valorisation/);
  for (const m of ['accueil', 'science', 'pi', 'creation']) { await p.module(m); assert.doesNotMatch(await texte(p, '.ate-centre'), /[Rr]ésultat de recherche(?!\n)|laboratoire|service de valorisation/, m === 'science' ? undefined : m); }
  await p.module('pi'); assert.doesNotMatch(await texte(p, '.ate-nav'), /licence/i);
});

/* ---------- Saisie ---------- */
cas('saisie', 'projet vide : aucun écran ne casse, « À renseigner » partout', async (p) => {
  await vider(p); await ouvrir(p);
  for (const m of MODULES) {
    await p.module(m);
    const t = await texte(p, '.ate-centre');
    assert.doesNotMatch(t, /undefined|NaN|\bnull\b|\[object|Infinity/, m);
    assert.ok(t.length > 60, `${m} est vide`);
  }
  await p.module('etsi'); await p.clic('Remplir mes chiffres');
  assert.match(await texte(p, '.ate-tete h2'), /Dépenses et trésorerie/);
  await p.ev(`location.hash='guide/idee'`); await p.attendre(300);
  assert.match(await texte(p, '.gui'), /question|À renseigner/);
});
cas('saisie', 'projet créé à la main, retrouvé après rechargement', async (p) => {
  await vider(p); await ouvrir(p); await p.module('science');
  assert.match(await texte(p, '.ate-tete h2'), /Description du projet/);
  await p.remplir('Nom du projet', 'Projet Hélice');
  await p.remplir('Décrivez votre projet', 'Un capteur souple qui mesure la pression.');
  await p.remplir('Région', await p.ev(`[...document.querySelectorAll('.ate-centre option')].find(o=>o.textContent==='Bretagne').value`));
  await enregistre(p); await ouvrir(p);
  assert.match(await texte(p, '.ate-projet b'), /Projet Hélice/);
  await p.module('science');
  assert.ok(await p.ev(`[...document.querySelectorAll('.ate-centre option:checked')].some(o=>o.textContent==='Bretagne')`), 'région retrouvée à l’écran');
});
cas('saisie', 'segment, entretien et hypothèse : ajout, suppression, annulation', async (p) => {
  await p.module('besoin');
  await p.clic('+ Ajouter', '.ate-centre');
  await enregistre(p);
  assert.equal((await stocke(p)).segments.length, 1);
  await p.clic('Supprimer', '.ate-fiches');
  await p.jusqua(`document.querySelector('.ate-toast button')`, 'annulation proposée');
  assert.equal(await p.ev(`document.querySelectorAll('.ate-fiches .ate-fiche').length`), 0);
  await p.clic('Annuler', '.ate-toast'); await enregistre(p);
  assert.equal((await stocke(p)).segments.length, 1);
});
cas('saisie', 'nombre invalide signalé, sans perdre la valeur', async (p) => {
  await p.module('finances');
  await p.remplir('Argent disponible', '50 000');
  await p.remplir('Réserve de sécurité', 'abc');
  assert.equal(await p.ev(`document.querySelectorAll('.ate-centre [aria-invalid="true"]').length`), 1);
  await enregistre(p);
  assert.equal((await stocke(p)).finance.tresorerieInitiale, 50000);
});

/* ---------- Finances ---------- */
cas('finances', 'un projet complet passe sous zéro ; un financement confirmé efface la rupture', async (p) => {
  await complet(p);
  await p.module('finances');
  assert.match(await texte(p, '.ate-verdict'), /il vous manque 67 500 €/i);
  assert.match(await texte(p, '.ate-verdict'), /77 500 €/);
  await p.clic('Subvention d’amorçage'); await p.remplir('Statut', 'confirme');
  assert.match(await texte(p, '.ate-verdict'), /Votre argent suffit pour les trois ans|vous gagnez/);
  await p.remplir('Statut', 'envisage');
  assert.match(await texte(p, '.ate-verdict'), /il vous manque/i);
});
cas('finances', 'décaler un recrutement change la trésorerie', async (p) => {
  await p.module('equipe');
  const avant = await texte(p, '.ate-chiffres');
  await p.ev(`(()=>{const e=document.querySelector('.ate-centre input[type=range]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'12');e.dispatchEvent(new Event('input',{bubbles:true}))})()`);
  await p.attendre(150);
  assert.notEqual(await texte(p, '.ate-chiffres'), avant);
});
cas('finances', 'scénario : la référence ne bouge pas, l’écart s’affiche', async (p) => {
  await p.module('etsi');
  const ligne = `document.querySelector('.ate-table--nb tbody tr').innerText`;
  const ref = await p.ev(ligne);
  await p.clic('+ Créer un scénario');
  await p.remplir('Prix', 50);
  assert.equal(await p.ev(ligne), ref);
  assert.match(await texte(p, '.ate-ecarts'), /prix à 50 % de la référence/);
  await p.remplir('Durée du développement', 4);
  assert.match(await texte(p, '.ate-ecarts'), /plus tard/);
});
cas('finances', 'aides : tri annoncé, ajout « non confirmé », pas de changement du résultat principal', async (p) => {
  await p.module('finances'); const avant = await texte(p, '.ate-verdict-titre');
  await p.module('aides');
  await p.jusqua(`document.querySelector('.ate-aide')`, 'fiches');
  assert.match(await texte(p, '.ate-aide'), /À confirmer avec l’organisme/);
  await p.clic('Ajouter à ma simulation', '.ate-aides'); await p.remplir('Montant que vous supposez', 30000); await p.clic('Ajouter, comme non confirmé', '.ate-aides');
  assert.match(await texte(p, '.ate-aides'), /Dans votre simulation \(envisagé\)/);
  await p.module('finances'); assert.equal(await texte(p, '.ate-verdict-titre'), avant);
});

/* ---------- Pilotage ---------- */
cas('pilotage', 'tableau de bord : même date que le simulateur, filtres actifs, chaque chiffre ouvre son écran', async (p) => {
  await complet(p); await p.module('tableau');
  const hero = await texte(p, '.pil-hero');
  const mois = hero.match(/suffit jusqu’à\s+([^\n]+)/)[1];
  assert.ok(await p.ev(`document.querySelectorAll('.pil svg').length`) >= 9);
  await p.clic('Tous les financements', '.pil-filtres');
  assert.notEqual(await texte(p, '.pil-hero'), hero);
  await p.module('finances'); assert.ok((await texte(p, '.ate-verdict')).includes(mois), mois);
  await p.module('tableau'); await p.clic('Coût de l’équipe', '.pil-tuiles');
  assert.match(await texte(p, '.ate-tete h2'), /Équipe/);
});
cas('pilotage', 'mes chiffres : changer un nombre redessine tout ; gagner plus que dépenser se dit', async (p) => {
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'Comptes'); await enregistre(p); await p.module('tableau'); assert.match(await texte(p, '.pil-hero'), /Commencez par trois chiffres/);
  await p.remplir('Argent disponible', '1 000'); await p.remplir('Autres dépenses', '700'); assert.match(await texte(p, '.pil-hero'), /Votre argent suffit jusqu’à/); assert.match(await texte(p, '.pil-hero'), /il vous manque/);
  await p.remplir('Façon de vendre', 'vente'); await p.remplir('Prix', '250'); await p.ev(`(()=>{const l=[...document.querySelectorAll('.chi-reglages label')].at(-3);const e=document.getElementById(l.htmlFor);Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'20');e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await p.remplir('Première vente', '1'); await p.attendre(150);
  const h = await texte(p, '.pil-hero'); assert.match(h, /vous gagnez/); assert.doesNotMatch(h, /manque/); assert.equal(await p.ev(`document.querySelectorAll('.pil-tuile').length`), 5);
  await enregistre(p); const f = (await stocke(p)).finance; assert.deepEqual([f.tresorerieInitiale, f.depenses.length, f.depenses[0].montant, f.revenus.length, f.revenus[0].volume], [1000, 1, 700, 1, 20]);
  await complet(p);
});
cas('pilotage', 'analyses : une décision cochée devient un scénario', async (p) => {
  await p.module('analyses');
  await p.jusqua(`document.querySelectorAll('.pil-deux svg').length>=2`, 'simulations');
  const n = (await stocke(p)).scenarios.length;
  await p.ev(`document.querySelector('.pil-decisions input').click()`); await p.attendre(150);
  assert.match(await texte(p, '.pil-bilan'), /point le plus bas de/);
  await p.clic('En faire un scénario'); await enregistre(p);
  assert.equal((await stocke(p)).scenarios.length, n + 1);
  await p.module('analyses');
  const avant = await p.ev(`document.querySelector('.ate-centre .pil-gros').innerText`);
  await p.remplir('Financements non confirmés obtenus', 100); await p.remplir('Ventes', 0); await p.attendre(900);
  assert.notEqual(await p.ev(`document.querySelector('.ate-centre .pil-gros').innerText`), avant);
});
cas('pilotage', 'pistes : garder, planifier, ignorer, croiser', async (p) => {
  await p.module('pistes');
  await p.jusqua(`document.querySelector('.pil-piste')`, 'pistes');
  const d0 = await stocke(p); const titre = await p.ev(`document.querySelector('.pil-piste h4').textContent`);
  await p.clic('Planifier l’essai', '.pil-piste:first-child'); await p.clic('Croiser', '.ate-centre');
  await p.ev(`document.querySelector('.pil-piste .ate-boutons button').click()`); await enregistre(p);
  const d1 = await stocke(p);
  assert.equal(d1.idees.length, d0.idees.length + 1); assert.equal(d1.taches.length, d0.taches.length + 1);
  assert.equal(d1.idees.at(-1).titre, titre);
  const compte = () => p.ev(`Number(document.querySelector('.ate-centre .ate-onglets button').textContent.match(/[0-9]+/)[0])`); const n = await compte();
  await p.ev(`[...document.querySelector('.pil-pistes-grille').querySelectorAll('button')].find(b=>b.textContent==='Ignorer').click()`); await p.attendre(150);
  assert.equal(await compte(), n - 1);
  await p.clic('Revoir les pistes ignorées'); assert.equal(await compte(), n);
});
cas('pilotage', 'assistant IA : la demande n’envoie rien, la réponse collée devient des idées', async (p) => {
  const avant = p.requetes.length; const n = (await stocke(p)).idees.length;
  assert.doesNotMatch(await p.ev(`document.getElementById('ia-demande').value`), /undefined|null|Projet d’exemple/);
  await p.remplir('La réponse de l’assistant', 'IDÉE | Surveiller des barrages | Même béton | Appeler un exploitant\nIDÉE | Former des inspecteurs | Besoin de méthode | Proposer un atelier');
  await p.clic('Ajouter à mes idées'); await enregistre(p);
  assert.equal((await stocke(p)).idees.length, n + 2);
  assert.equal(p.requetes.length, avant);
});
cas('pilotage', 'risques : ceux repérés s’ajoutent et se placent sur la matrice', async (p) => {
  await p.module('risques');
  const n = (await stocke(p)).risques.length;
  await p.clic('Ajouter', '.pil-reperes'); await enregistre(p);
  assert.equal((await stocke(p)).risques.length, n + 1);
  assert.equal(await p.ev(`document.querySelectorAll('.ate-centre .pil-risques li').length`), n + 1);
});
cas('pilotage', 'bibliothèque : six rayons remplis, recherche et ajout', async (p) => {
  await p.module('bibliotheque');
  for (const r of ['Structures', 'Outils', 'Contrats-types', 'Formations', 'Métiers', 'Start-up']) {
    await p.clic(r, '.ate-centre .ate-onglets');
    await p.jusqua(`document.querySelectorAll('.pil-item').length>3`, r);
    assert.doesNotMatch(await texte(p, '.ate-centre'), /undefined|NaN|\bnull\b/, r);
  }
  await p.clic('Structures', '.ate-centre .ate-onglets'); await p.remplir('Région', ''); await p.remplir('Chercher', 'satt'); await p.attendre(200);
  assert.ok(await p.ev(`document.querySelectorAll('.pil-item').length`) > 3);
  const n = (await stocke(p)).ressources.length;
  await p.ev(`[...document.querySelectorAll('.pil-item button')].find(b=>b.textContent==='Garder').click()`); await enregistre(p);
  assert.equal((await stocke(p)).ressources.length, n + 1);
});

/* ---------- Feuille de route ---------- */
cas('route', 'un retard décale ce qui suit ; une boucle est refusée', async (p) => {
  await complet(p); await p.module('route');
  await p.clic('Liste', '.pla-barre-vues');
  const dates = () => p.ev(`[...document.querySelectorAll('.pla-liste li button')].find(x=>x.textContent.includes('Mener le premier pilote')).querySelector('span').textContent`);
  const avant = await dates();
  await p.clic('Terminer la version installable', '.pla-vues'); await p.remplir('Durée', 200, '.ate-fenetre');
  assert.notEqual(await dates(), avant);
  await p.ev(`(()=>{document.querySelector('.pla-editeur details').open=true;const l=[...document.querySelectorAll('.ate-deps label')].find(x=>x.textContent.startsWith('Mener le premier pilote'));l.querySelector('input').click()})()`);
  await p.attendre(150);
  assert.match(await texte(p, '.pla-editeur [role=alert]'), /s’attendraient l’une l’autre/); await p.clic('Fermer', '.ate-fenetre');
});
cas('route', 'planning : quatre vues, déplacer à la souris et au clavier, changer de colonne', async (p) => {
  const n = (await stocke(p)).taches.length;
  await p.clic('Frise', '.pla-barre-vues'); assert.equal(await p.ev(`document.querySelectorAll('.pla-barre').length`), n);
  await p.clic('Par semaine', '.pla-outils'); await p.attendre(150);
  const B = `[...document.querySelectorAll('.pla-barre:not(.est-jalon)')].at(-1)`;
  const debut = async () => { await enregistre(p); return p.ev(`(()=>{const t=JSON.parse(localStorage.getItem('lv-entreprise')).taches;const n=${B}.closest('li').querySelector('.pla-nom').textContent;return t.find(x=>n.endsWith(x.titre)).debut})()`); };
  await p.ev(`${B}.focus()`); await p.ev(`${B}.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))`); const d1 = await debut();
  await p.ev(`${B}.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))`); const d2 = await debut(); assert.equal((Date.parse(d2) - Date.parse(d1)) / 864e5, 1, 'une flèche = un jour');
  const r = await p.ev(`(()=>{const e=${B};e.scrollIntoView({block:'center',inline:'center'});const b=e.getBoundingClientRect();const g=e.closest('li').querySelector('.pla-nom').getBoundingClientRect().right;return [Math.max(b.left,g)+Math.min(b.width/2,20),b.top+b.height/2]})()`);
  for (const [type, dx] of [['mousePressed', 0], ['mouseMoved', 40], ['mouseReleased', 90]]) await p.cdp('Input.dispatchMouseEvent', { type, x: r[0] + dx, y: r[1], button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
  await p.attendre(200); assert.equal((Date.parse(await debut()) - Date.parse(d2)) / 864e5, 5, 'glisser de 90 px à 18 px par jour = 5 jours'); assert.equal(await p.ev(`!!document.querySelector('dialog[open]')`), false, 'glisser n’ouvre pas la tâche');
  await p.clic('Tableau', '.pla-barre-vues'); const faits = await p.ev(`document.querySelectorAll('.pla-tableau section:last-child li').length`);
  await p.ev(`(()=>{const e=document.querySelector('.pla-tableau section:first-child select');Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(e,'fait');e.dispatchEvent(new Event('change',{bubbles:true}))})()`); await p.attendre(150);
  assert.equal(await p.ev(`document.querySelectorAll('.pla-tableau section:last-child li').length`), faits + 1);
  await p.clic('Calendrier', '.pla-barre-vues'); assert.ok(await p.ev(`document.querySelectorAll('.pla-cal ol li').length`) >= 28);
  await p.ev(`(()=>{const e=document.getElementById('pla-neuve');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,'Appeler un client');e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await p.clic('Ajouter', '.pla-ajout'); await enregistre(p);
  assert.equal((await stocke(p)).taches.length, n + 1); assert.match(await texte(p, '.pla-cal .est-auj'), /Appeler un client/);
});
cas('route', 'planning vide : un clic pose les tâches, Annuler les retire', async (p) => {
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'Plan'); await enregistre(p); await p.module('route'); await p.clic('Créer mon planning'); await enregistre(p);
  const t = (await stocke(p)).taches; assert.ok(t.length >= 8); assert.equal(await p.ev(`document.querySelectorAll('.pla-point li').length`), 4);
  await p.clic('Annuler', '.ate-toast'); await enregistre(p); assert.equal((await stocke(p)).taches.length, 0); await complet(p);
});
cas('route', 'démarches de création : ajout groupé, sources officielles, avertissement réglementé', async (p) => {
  await p.module('creation');
  await p.ev(`[...document.querySelectorAll('.ch--rep')][0].querySelectorAll('input')[0].click()`); await p.attendre(120);
  assert.match(await texte(p, '.ate-centre'), /Des autorisations peuvent être nécessaires/);
  await p.clic('Ajouter toutes les démarches'); await p.attendre(200);
  assert.ok(await p.ev(`document.querySelectorAll('.ate-demarches a[href^="https://"]').length`) >= 5);
  await p.module('route');
  await p.clic('Liste', '.pla-barre-vues'); assert.ok(await p.ev(`document.querySelectorAll('.pla-liste li').length`) > 20);
  assert.equal(await p.ev(`document.querySelectorAll('.ate-avis--attention').length`), 0);
});
cas('route', 'suggestion transformée en tâche, puis ignorée', async (p) => {
  await p.module('route'); await p.ev(`document.querySelectorAll('.ate-repli').forEach(x=>{x.open=true})`);
  const n = await p.ev(`document.querySelectorAll('.ate-actions li').length`);
  const premiere = await p.ev(`document.querySelector('.ate-actions li b').textContent`);
  assert.ok(n > 0); assert.match(await texte(p, '.ate-actions'), /Pourquoi/);
  await p.clic('Ignorer', '.ate-actions'); await enregistre(p);
  assert.notEqual(await p.ev(`document.querySelector('.ate-actions li b')?.textContent`), premiere);
});

/* ---------- Studio ---------- */
for (const [i, nom, fmt] of [[0, 'fiche', [595, 842]], [1, 'dossier', [595, 842]], [2, 'présentation', [960, 540]], [3, 'feuille de route', [595, 842]]])
  cas('studio', `${nom} : aperçu = PDF, rien ne dépasse`, async (p) => {
    if (i === 0) { await complet(p); await p.ev(`window.print=()=>{};1`); await p.module('studio'); }
    await p.ev(`document.querySelectorAll('.ate-formats button')[${i}].click()`); await p.attendre(150);
    await p.clic('Créer ce document');
    await p.jusqua(`document.querySelector('[data-pages]')`, 'pages', 15000); await p.attendre(300);
    const n = await p.ev(`document.querySelectorAll('[data-pages]>.doc-page').length`);
    const dep = await p.ev(`[...document.querySelectorAll('[data-pages]>.doc-page:not(.doc-page--couv)')].filter(s=>s.querySelector('.doc-corps').getBoundingClientRect().bottom>s.querySelector('.doc-pied').getBoundingClientRect().top||[...s.querySelectorAll('.doc-corps *')].some(e=>e.getBoundingClientRect().right>s.getBoundingClientRect().right-10)).length`);
    assert.equal(dep, 0, 'contenu qui dépasse');
    if (i === 0) assert.ok(n <= 2, 'une fiche tient en deux pages');
    if (i === 2) assert.ok(n >= 12 && n <= 14, `12 diapositives et 2 annexes, pas ${n}`);
    await p.clic('Télécharger le PDF');
    /* PDF_DIR=dossier : garde les PDF pour les relire. */
    const b = (await p.pdf(process.env.PDF_DIR && `${process.env.PDF_DIR}/${['fiche', 'dossier', 'presentation', 'feuille'][i]}.pdf`)).toString('latin1');
    await p.ev(`dispatchEvent(new Event('afterprint'))`);
    assert.equal((b.match(/\/Type\s*\/Page[^s]/g) ?? []).length, n, 'autant de pages dans le PDF que dans l’aperçu');
    const m = b.match(/\/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)/);
    assert.ok(Math.abs(m[1] - fmt[0]) < 2 && Math.abs(m[2] - fmt[1]) < 2, `format ${m[0]}`);
    assert.equal(await p.ev(`!!document.getElementById('impression')`), false);
  });
cas('studio', 'PowerPoint : une diapositive par page, textes modifiables', async (p) => {
  await p.ev(`document.querySelectorAll('.ate-formats button')[2].click()`); await p.jusqua(`document.querySelector('.doc-page--diapo')`, 'diapositives');
  await p.ev(`window.__p=null;window.__u=window.__u??URL.createObjectURL;URL.createObjectURL=(b)=>{if(/presentation/.test(b.type))window.__p=b;return window.__u.call(URL,b)};HTMLAnchorElement.prototype.click=function(){};1`);
  await p.clic('Télécharger en PowerPoint'); await p.jusqua('window.__p', 'fichier PowerPoint', 20000);
  const b = Buffer.from(await p.ev(`(async()=>{const a=new Uint8Array(await window.__p.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)})()`), 'base64');
  if (process.env.PDF_DIR) fs.writeFileSync(`${process.env.PDF_DIR}/presentation.pptx`, b);
  const n = await p.ev(`document.querySelectorAll('[data-pages]>.doc-page').length`);
  assert.equal(new Set(b.toString('latin1').match(/ppt\/slides\/slide\d+\.xml/g)).size, n);
  assert.match(b.toString('utf8'), /Un logiciel qui compare les photos/);
  assert.equal(await p.ev(`document.querySelectorAll('.doc-page.doc-page--diapo').length`), n, 'copie de travail retirée');
});
cas('studio', 'texte réécrit gardé, signalé quand les données changent, version précédente gardée', async (p) => {
  await p.ev(`document.querySelectorAll('.ate-formats button')[0].click()`); await p.attendre(300);
  await p.ev(`(()=>{const e=document.querySelector('.ate-texte textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(e,'Mon texte à moi.');e.dispatchEvent(new Event('input',{bubbles:true}))})()`);
  await p.attendre(400);
  assert.match(await texte(p, '[data-pages]'), /Mon texte à moi\./);
  await p.module('besoin');
  await p.clic('Bureaux d’inspection', '.ate-fiches');
  await p.module('science'); await p.remplir('Quel problème', 'Un tout autre problème.'); await p.remplir('Nom du projet', 'Projet réécrit');
  await p.module('studio');
  assert.match(await texte(p, '.ate-centre'), /Vos données ont changé/);
  assert.doesNotMatch(await texte(p, '[data-pages]'), /tout autre problème/);
  await p.clic('Actualiser le document'); await p.attendre(500);
  assert.match(await texte(p, '[data-pages]'), /tout autre problème/i);
  assert.match(await texte(p, '[data-pages]'), /Mon texte à moi\./);
  assert.match(await texte(p, '.ate-centre'), /Versions gardées \(1\)/);
});
cas('studio', 'projet vide : la fiche dit ce qui manque, sans page blanche', async (p) => {
  await vider(p); await ouvrir(p, '?depart=en-cours'); await p.module('studio');
  for (const i of [0, 1, 2, 3]) {
    await p.ev(`document.querySelectorAll('.ate-formats button')[${i}].click()`); await p.attendre(100);
    await p.clic('Créer ce document'); await p.jusqua(`document.querySelector('[data-pages]')||document.querySelector('.ate-apercu').textContent.includes('rien à présenter')`, `pages, format ${i}`); await p.attendre(200);
    assert.equal(await p.ev(`[...document.querySelectorAll('[data-pages] .doc-corps')].filter(x=>!x.innerText.trim()&&!x.querySelector('svg')).length`), 0, `page blanche, format ${i}`);
    assert.doesNotMatch(await texte(p, '.ate-apercu'), /undefined|NaN|null/);
  }
});

/* ---------- Données ---------- */
cas('donnees', 'export puis import : le même projet revient', async (p) => {
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'Aller-retour'); await enregistre(p);
  await p.ev(`window.__f=[];const u=URL.createObjectURL;URL.createObjectURL=(b)=>{window.__f.push(b);return u.call(URL,b)};HTMLAnchorElement.prototype.click=function(){};1`);
  await p.clic('Mon fichier'); await p.clic('Exporter mon projet', '.ate-fenetre');
  const json = await p.ev(`window.__f[0].text()`);
  assert.equal(JSON.parse(json).nom, 'Aller-retour');
  const importer = (contenu) => p.ev(`(()=>{const i=document.querySelector('.ate-fenetre input[type=file]');const d=new DataTransfer();d.items.add(new File([${JSON.stringify(contenu)}],'p.json',{type:'application/json'}));i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  await importer(json.replace('Aller-retour', 'Importé')); await p.attendre(400);
  assert.match(await texte(p, '.ate-projet b'), /Importé/);
  await p.clic('Mon fichier'); await importer('{"n": 1'); await p.attendre(300);
  await p.jusqua(`document.body.innerText.includes('Import impossible')`, 'refus expliqué');
  assert.match(await texte(p, '.ate-projet b'), /Importé/);
});
cas('donnees', 'page d’entrée : le projet commencé est proposé, sinon un seul bouton pour commencer', async (p) => {
  await enregistre(p); await p.aller('/creer-votre-entreprise');
  assert.match(await texte(p, '#reprise'), /Importé[\s\S]*Reprendre mon projet/);
  assert.equal(await p.ev(`document.getElementById('departs').checkVisibility()`), false);
  await p.ev('localStorage.clear()'); await p.aller('/creer-votre-entreprise');
  assert.equal(await p.ev(`document.getElementById('reprise').checkVisibility()`), false);
  assert.equal(await p.ev(`document.querySelectorAll('#departs a').length`), 1);
  assert.doesNotMatch(await texte(p, 'main'), /fictif|démonstration/i);
});
cas('donnees', 'sauvegarde abîmée : copie gardée, l’atelier s’ouvre quand même', async (p) => {
  await p.aller('/mentions-legales'); await p.ev(`localStorage.setItem('lv-entreprise','{cassé')`);
  await ouvrir(p);
  assert.match(await texte(p, '.ate'), /Une copie est gardée/);
  assert.ok(await p.ev(`Object.values(localStorage).includes('{cassé')`));
});
cas('donnees', 'mémoire pleine : l’erreur est dite, l’export proposé', async (p) => {
  await p.ev(`Storage.prototype.setItem=()=>{throw new DOMException('plein','QuotaExceededError')};1`);
  await p.module('science'); await p.remplir('Nom du projet', 'Trop gros');
  await p.jusqua(`document.querySelector('.ate [role=alert]')`, 'alerte');
  assert.match(await texte(p, '.ate-projet'), /Non enregistré/);
});
cas('donnees', 'suppression confirmée, puis plus rien', async (p) => {
  await vider(p); await ouvrir(p); await p.remplir('Nom du projet', 'À jeter'); await enregistre(p);
  await p.clic('Mon fichier'); await p.clic('Supprimer mon projet', '.ate-fenetre');
  assert.equal((await stocke(p)).nom, 'À jeter', 'rien effacé avant la confirmation');
  await p.clic('Supprimer définitivement', '.ate-fenetre'); await p.attendre(600);
  assert.equal(await p.ev(`localStorage.getItem('lv-entreprise')`), null);
});
cas('donnees', 'aucune donnée saisie ne part sur le réseau', async (p) => {
  const ailleurs = p.requetes.filter((r) => !/^(GET) (http:\/\/localhost|data:|blob:|about:)/.test(r));
  assert.deepEqual(ailleurs, []);
  assert.ok(!p.requetes.some((r) => decodeURIComponent(r).includes('À jeter')));
});
cas('donnees', 'message de contact : seulement ce qui est coché', async (p) => {
  await complet(p); await p.clic('Préparer un message');
  const m = () => p.ev(`document.getElementById('msg-contact').value`);
  assert.doesNotMatch(await m(), /Projet d’exemple/);
  await p.ev(`[...document.querySelectorAll('.ate-fenetre label')].find(x=>x.textContent.includes('Le nom du projet')).querySelector('input').click()`); await p.attendre(100);
  assert.match(await m(), /Projet d’exemple/); assert.doesNotMatch(await m(), /undefined|null/);
});

/* ---------- Accès ---------- */
cas('acces', 'chaque champ a une étiquette, chaque bouton un nom', async (p) => {
  await complet(p);
  for (const m of MODULES) {
    await p.module(m);
    await p.ev(`document.querySelectorAll('.ate-fiche-tete[aria-expanded=false]').forEach((b,i)=>i<2&&b.click())`); await p.attendre(80);
    const nus = await p.ev(`[...document.querySelectorAll('.ate input,.ate select,.ate textarea,.ate button')].filter(e=>e.tagName==='BUTTON'?!(e.textContent.trim()||e.getAttribute('aria-label')):!(e.labels?.length||e.getAttribute('aria-label'))).map(e=>e.outerHTML.slice(0,120))`);
    assert.deepEqual(nus, [], m);
    const ids = await p.ev(`(()=>{const v=new Set(),d=[];document.querySelectorAll('.ate [id]').forEach(e=>v.has(e.id)?d.push(e.id):v.add(e.id));return d})()`);
    assert.deepEqual(ids, [], `identifiants en double, ${m}`);
  }
});
cas('acces', 'clavier : la fenêtre se ferme avec Échap, le focus revient', async (p) => {
  await p.ev(`[...document.querySelectorAll('button')].find(b=>b.textContent==='Mon fichier').focus()`);
  const touche = async (key, code, vk) => { for (const type of ['keyDown', 'keyUp']) await p.cdp('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: vk, text: type === 'keyDown' && key === 'Enter' ? '\r' : undefined }); await p.attendre(150); };
  await touche('Enter', 'Enter', 13); assert.equal(await p.ev(`!!document.querySelector('dialog[open]')`), true);
  await touche('Escape', 'Escape', 27); assert.equal(await p.ev(`!!document.querySelector('dialog[open]')`), false);
  assert.equal(await p.ev(`document.activeElement.textContent`), 'Mon fichier');
});
cas('acces', 'retour arrière du navigateur entre deux étapes', async (p) => {
  await p.module('besoin'); await p.clic('Concurrence et marché', '.ate-nav'); await p.ev('history.back()'); await p.attendre(300);
  assert.match(await texte(p, '.ate-tete h2'), /Clients et besoin/);
});
for (const l of [320, 375, 768, 1024, 1210, 1366])
  cas('acces', `largeur ${l} px : rien ne déborde, le menu tient`, async (p) => {
    await p.taille(l, 800, l < 700); await p.attendre(150);
    for (const m of MODULES) { await p.module(m); const large = await p.ev('Math.max(innerWidth,document.documentElement.scrollWidth)'); assert.ok(large <= l, `${m} : ${large} px de large au lieu de ${l}`); }
    assert.ok(await p.ev(`(()=>{const r=document.querySelector('.entete__recherche')?.getBoundingClientRect();return !r||!r.width||r.right<=innerWidth+1})()`), 'la loupe sort de l’écran');
  });

const groupes = CHOIX ? CHOIX.split(',') : Object.keys(CAS);
for (const g of groupes) {
  const p = await N.page();
  for (const [nom, f] of CAS[g]) {
    try { await f(p); console.log(`ok    ${g} · ${nom}`); } catch (e) { rates++; console.log(`RATÉ  ${g} · ${nom}\n      ${String(e.message).split('\n').slice(0, 6).join('\n      ')}`); }
  }
  /* L'import volontairement cassé et la mémoire pleine sont traités : aucune erreur ne doit rester. */
  if (p.erreurs.length) { rates++; console.log(`RATÉ  ${g} · erreurs dans la console\n      ${p.erreurs.slice(0, 3).join('\n      ')}`); }
}
N.fermer();
console.log(rates ? `${rates} échec(s)` : 'Tout passe.');
process.exit(rates ? 1 : 0);
