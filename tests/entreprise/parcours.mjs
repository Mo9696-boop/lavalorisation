// Parcours complets de l'atelier dans un vrai Chrome.
//   node tests/entreprise/parcours.mjs [dist | http://localhost:3700] [groupe]
// Groupes indépendants (à lancer en parallèle) : saisie, finances, route, studio, donnees, acces.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { lancer } from './navigateur.mjs';
import { projetComplet } from './projet-complet.ts';

const SITE = process.argv[2] ?? 'dist';
const CHOIX = process.argv[3];
const URL_A = '/creer-votre-entreprise/atelier';
const N = await lancer(SITE);
let rates = 0;
const CAS = { saisie: [], finances: [], route: [], studio: [], donnees: [], acces: [] };
const cas = (g, nom, f) => CAS[g].push([nom, f]);
const texte = (p, s) => p.ev(`document.querySelector(${JSON.stringify(s)})?.innerText.replace(/[\\u00a0\\u202f]/g,' ') ?? ''`);
const stocke = (p, cle = 'lv-entreprise') => p.ev(`JSON.parse(localStorage.getItem(${JSON.stringify(cle)}))`);
const enregistre = async (p) => { await p.attendre(500); await p.jusqua(`document.querySelector('.ate-projet span').textContent.startsWith('Enregistré')`, 'enregistrement'); };
const vider = async (p) => { await p.aller('/mentions-legales'); await p.ev('localStorage.clear()'); };
const ouvrir = async (p, q = '') => { await p.aller(URL_A + q); await p.jusqua(`document.querySelector('.ate-tete')`, 'atelier'); await p.attendre(150); };
const complet = async (p) => { await vider(p); await p.ev(`localStorage.setItem('lv-entreprise',${JSON.stringify(JSON.stringify(projetComplet()))})`); await ouvrir(p); };

/* ---------- Saisie ---------- */
cas('saisie', 'projet vide : aucun écran ne casse, « À renseigner » partout', async (p) => {
  await vider(p); await ouvrir(p);
  for (const m of ['tableau', 'science', 'besoin', 'marche', 'clients', 'pi', 'voie', 'equipe', 'modele', 'finances', 'etsi', 'aides', 'route', 'creation', 'visuel', 'studio']) {
    await p.module(m);
    const t = await texte(p, '.ate-centre');
    assert.doesNotMatch(t, /undefined|NaN|\bnull\b|\[object|Infinity/, m);
    assert.ok(t.length > 60, `${m} est vide`);
  }
  await p.module('etsi'); await p.clic('Remplir le simulateur');
  assert.match(await texte(p, '.ate-tete h2'), /Simulateur financier/);
  await p.module('tableau');
  assert.match(await texte(p, '.ate-cartes'), /À renseigner/);
});
cas('saisie', 'projet créé à la main, retrouvé après rechargement', async (p) => {
  await vider(p); await ouvrir(p, '?depart=resultat');
  assert.match(await texte(p, '.ate-tete h2'), /projet scientifique/);
  await p.remplir('Nom du projet', 'Projet Hélice');
  await p.remplir('Décrivez votre résultat', 'Un capteur souple qui mesure la pression.');
  await p.remplir('Région', await p.ev(`[...document.querySelectorAll('.ate-centre option')].find(o=>o.textContent==='Bretagne').value`));
  await enregistre(p); await ouvrir(p);
  assert.match(await texte(p, '.ate-projet b'), /Projet Hélice/);
  await p.module('tableau');
  assert.match(await texte(p, '.ate-cartes'), /Bretagne/);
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
  assert.match(await texte(p, '.ate-verdict'), /passe sous zéro en /);
  assert.match(await texte(p, '.ate-verdict'), /77 500 €/);
  await p.clic('Subvention d’amorçage'); await p.remplir('Statut', 'confirme');
  assert.match(await texte(p, '.ate-verdict'), /Aucune rupture de trésorerie sur la période simulée\./);
  await p.remplir('Statut', 'envisage');
  assert.match(await texte(p, '.ate-verdict'), /passe sous zéro/);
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

/* ---------- Feuille de route ---------- */
cas('route', 'un retard décale ce qui suit ; une boucle est refusée', async (p) => {
  await complet(p); await p.module('route');
  const dates = () => p.ev(`[...document.querySelectorAll('.ate-fiche-tete')].find(x=>x.textContent.includes('Mener le premier pilote')).querySelector('span').textContent`);
  const avant = await dates();
  await p.clic('Terminer la version installable', '.ate-fiches'); await p.remplir('Durée', 200);
  assert.notEqual(await dates(), avant);
  await p.ev(`(()=>{document.querySelector('.ate-fiche-corps details').open=true;const l=[...document.querySelectorAll('.ate-deps label')].find(x=>x.textContent.startsWith('Mener le premier pilote'));l.querySelector('input').click()})()`);
  await p.attendre(150);
  assert.match(await texte(p, '.ate-toast'), /s’attendraient l’une l’autre/);
});
cas('route', 'démarches de création : ajout groupé, sources officielles, avertissement réglementé', async (p) => {
  await p.module('creation');
  await p.ev(`[...document.querySelectorAll('.ch--rep')][0].querySelectorAll('input')[0].click()`); await p.attendre(120);
  assert.match(await texte(p, '.ate-centre'), /Des autorisations peuvent être nécessaires/);
  await p.clic('Ajouter toutes les démarches'); await p.attendre(200);
  assert.ok(await p.ev(`document.querySelectorAll('.ate-demarches a[href^="https://"]').length`) >= 5);
  await p.module('route');
  assert.ok(await p.ev(`document.querySelectorAll('.ate-fiches .ate-fiche').length`) > 20);
  assert.equal(await p.ev(`document.querySelectorAll('.ate-avis--attention').length`), 0);
});
cas('route', 'suggestion transformée en tâche, puis ignorée', async (p) => {
  await p.module('tableau');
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
    if (i === 2) assert.ok(n >= 10 && n <= 12, `10 à 12 diapositives, pas ${n}`);
    await p.clic('Télécharger le PDF');
    /* PDF_DIR=dossier : garde les PDF pour les relire. */
    const b = (await p.pdf(process.env.PDF_DIR && `${process.env.PDF_DIR}/${['fiche', 'dossier', 'presentation', 'feuille'][i]}.pdf`)).toString('latin1');
    await p.ev(`dispatchEvent(new Event('afterprint'))`);
    assert.equal((b.match(/\/Type\s*\/Page[^s]/g) ?? []).length, n, 'autant de pages dans le PDF que dans l’aperçu');
    const m = b.match(/\/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)/);
    assert.ok(Math.abs(m[1] - fmt[0]) < 2 && Math.abs(m[2] - fmt[1]) < 2, `format ${m[0]}`);
    assert.equal(await p.ev(`!!document.getElementById('impression')`), false);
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
  await vider(p); await ouvrir(p, '?depart=resultat'); await p.remplir('Nom du projet', 'Aller-retour'); await enregistre(p);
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
cas('donnees', 'page d’entrée : le projet commencé est proposé, sinon les trois départs', async (p) => {
  await enregistre(p); await p.aller('/creer-votre-entreprise');
  assert.match(await texte(p, '#reprise'), /Importé[\s\S]*Reprendre mon projet/);
  assert.equal(await p.ev(`document.getElementById('departs').checkVisibility()`), false);
  await p.ev('localStorage.clear()'); await p.aller('/creer-votre-entreprise');
  assert.equal(await p.ev(`document.getElementById('reprise').checkVisibility()`), false);
  assert.equal(await p.ev(`document.querySelectorAll('#departs a').length`), 3);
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
  await vider(p); await ouvrir(p, '?depart=resultat'); await p.remplir('Nom du projet', 'À jeter'); await enregistre(p);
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
  for (const m of ['tableau', 'science', 'besoin', 'marche', 'clients', 'pi', 'voie', 'equipe', 'modele', 'finances', 'etsi', 'aides', 'route', 'creation', 'visuel', 'studio']) {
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
  await p.module('science'); await p.clic('Marché et concurrence', '.ate-nav'); await p.ev('history.back()'); await p.attendre(300);
  assert.match(await texte(p, '.ate-tete h2'), /projet scientifique/);
});
for (const l of [320, 375, 768, 1024, 1210, 1366])
  cas('acces', `largeur ${l} px : rien ne déborde, le menu tient`, async (p) => {
    await p.taille(l, 800, l < 700); await p.attendre(150);
    for (const m of ['tableau', 'finances', 'etsi', 'route', 'studio']) { await p.module(m); assert.ok(await p.ev('document.documentElement.scrollWidth-innerWidth') <= 0, `${m} déborde`); }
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
