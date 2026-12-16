/**
 * Vérifie que le site de chaque ressource (champ `url` des fiches
 * src/data/ressources/*.yaml) s'ouvre vraiment (2026-12-15).
 *
 * Deux passes :
 *  1. requête HTTP avec un navigateur déclaré (suit les redirections) ;
 *  2. pour chaque échec ou réponse douteuse, ouverture dans Chrome sans
 *     écran (comme un visiteur) : titre, texte visible, adresse finale.
 * Un site qui bloque seulement les robots mais s'ouvre dans Chrome est noté
 * « s'ouvre dans un navigateur ». Rien n'est modifié : le script écrit un
 * rapport.
 *
 * Usage : node outils-routine/verifier-ressources.mjs > rapport.json
 */
import { readdirSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const DOSSIER = 'src/data/ressources';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const fiches = readdirSync(DOSSIER)
  .filter((f) => f.endsWith('.yaml'))
  .map((f) => {
    const t = readFileSync(path.join(DOSSIER, f), 'utf8');
    const url = t.match(/^url:\s*"?([^"\n]+)"?/m)?.[1]?.trim();
    const titre = t.match(/^titre:\s*"?([^"\n]+)"?/m)?.[1]?.trim();
    return { id: f.replace(/\.yaml$/, ''), titre, url };
  })
  .filter((f) => f.url);

/* --tous : chaque lien externe de chaque page d'outil construite (bouton,
   sources, liens du texte), une ligne par lien distinct. Demande `dist`. */
if (process.argv.includes('--tous')) {
  const vus = new Map();
  for (const f of fiches) {
    const page = path.join('dist', 'ressources', `${f.id}.html`);
    if (!fs.existsSync(page)) continue;
    const html = readFileSync(page, 'utf8');
    for (const m of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
      const u = m[1].replace(/&amp;/g, '&');
      if (/lavalorisation\.com|goatcounter|linkedin\.com\/in\//.test(u)) continue;
      if (!vus.has(u)) vus.set(u, { id: f.id, titre: f.titre, url: u, pages: [] });
      vus.get(u).pages.push(f.id);
    }
  }
  fiches.length = 0;
  fiches.push(...vus.values());
}
/* --depuis N : reprendre après les N premiers liens (passe interrompue). */
const depuis = Number(process.argv[process.argv.indexOf('--depuis') + 1]);
if (process.argv.includes('--depuis') && depuis > 0) fiches.splice(0, depuis);

async function http(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA, 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8', Accept: 'text/html,application/xhtml+xml,*/*' }, signal: AbortSignal.timeout(20000) });
    const corps = (await r.text()).slice(0, 20000);
    return { statut: r.status, finale: r.url, robot: /cf-challenge|Just a moment|captcha|Access denied|attention required/i.test(corps) };
  } catch (e) {
    return { statut: 0, erreur: String(e.cause?.code ?? e.name ?? e.message) };
  }
}

/* Chrome sans écran, piloté par le protocole de débogage. Cherché sous Windows
   (poste du propriétaire) et sous Linux (routine en ligne) ; CHROME_PATH
   l'emporte. Sans Chrome, seule la passe HTTP tourne et les cas douteux sont
   notés « à ouvrir à la main ». */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CANDIDATS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/snap/bin/chromium',
].filter(Boolean);
const CHROME = CANDIDATS.find((c) => fs.existsSync(c));
const cdp = 9750 + Math.floor(Math.random() * 100);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'lvr-'));
let ch = null;
let ws = null;
if (CHROME) {
  const args = ['--headless=new', `--remote-debugging-port=${cdp}`, `--user-data-dir=${prof}`, `--user-agent=${UA}`, 'about:blank'];
  if (process.platform === 'linux') args.unshift('--no-sandbox');
  ch = spawn(CHROME, args, { stdio: 'ignore' });
  for (let i = 0; i < 60; i++) {
    try {
      const p = await (await fetch(`http://127.0.0.1:${cdp}/json/new?about:blank`, { method: 'PUT' })).json();
      ws = new WebSocket(p.webSocketDebuggerUrl);
      break;
    } catch {
      await sleep(250);
    }
  }
}
if (!ws) process.stderr.write('Pas de Chrome : passe HTTP seule.\n');
else await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pend = new Map();
let derniereReponse = null;
ws?.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.method === 'Network.responseReceived' && m.params.type === 'Document') derniereReponse = m.params.response.status;
  if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
});
/* Chaque commande a 25 s au plus : une page qui ne finit jamais de charger ne bloque pas tout. */
const send = (method, params = {}) =>
  Promise.race([
    new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); }),
    new Promise((r) => setTimeout(() => r({ result: { errorText: 'délai dépassé (25 s)' } }), 25000)),
  ]);
const ev = async (x) => (await send('Runtime.evaluate', { expression: x, returnByValue: true })).result?.result?.value;
if (ws) {
  await send('Page.enable');
  await send('Network.enable');
}

async function chrome(url) {
  if (!ws) return { erreur: null, sansChrome: true };
  derniereReponse = null;
  const nav = await send('Page.navigate', { url });
  if (nav.result?.errorText) return { erreur: nav.result.errorText };
  await sleep(7000);
  const r = await ev(`({ titre: document.title, finale: location.href, texte: (document.body?.innerText || '').replace(/\\s+/g,' ').slice(0, 300), longueur: (document.body?.innerText || '').length })`);
  return { statut: derniereReponse, ...r };
}

const rapport = [];
for (const f of fiches) {
  const h = await http(f.url);
  let c = null;
  const douteux = h.statut === 0 || h.statut >= 400 || h.robot;
  if (douteux) c = await chrome(f.url);
  let verdict = 'ok';
  if (douteux) {
    const bloque = /just a moment|captcha|access denied|attention required|forbidden|vérification|verify you are human/i.test(`${c?.titre} ${c?.texte}`);
    if (c?.sansChrome) verdict = h.statut === 404 || h.statut === 410 ? `ne s'ouvre pas (${h.statut})` : 'à ouvrir à la main (sans Chrome)';
    else if (c?.erreur) verdict = `ne s'ouvre pas (${c.erreur})`;
    else if (c?.statut >= 400 && c.statut !== 403) verdict = `ne s'ouvre pas (${c.statut})`;
    else if (bloque) verdict = 'page anti-robot : à ouvrir à la main';
    else if ((c?.longueur ?? 0) < 200) verdict = 'page presque vide : à ouvrir à la main';
    else verdict = "s'ouvre dans un navigateur";
  }
  rapport.push({ ...f, http: h, chrome: c, verdict });
  process.stderr.write(`${verdict.padEnd(40)} ${f.id}\n`);
}
ch?.kill();
console.log(JSON.stringify(rapport, null, 2));
process.exit(0);
