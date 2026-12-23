// Chrome sans fenêtre, piloté sans dépendance, sur le site construit (dist).
// Utilisé par parcours.mjs ; se ferme tout seul à la fin du script appelant.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

/** `site` : le dossier dist, ou l'adresse d'un serveur déjà lancé (http://…). */
export async function lancer(dist) {
  const distant = dist.startsWith('http');
  const serveur = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]);
    let f = path.join(dist, p === '/' ? 'index.html' : p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f += '.html';
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' });
    fs.createReadStream(f).pipe(r);
  });
  if (!distant) await new Promise((ok) => serveur.listen(0, ok));
  const base = distant ? dist : `http://localhost:${serveur.address().port}`;
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'lv-parcours-'));
  const chrome = spawn(process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, ...(process.env.MOUVEMENT ? [] : ['--force-prefers-reduced-motion']), 'about:blank'], { stdio: 'ignore' });
  const portFichier = path.join(profil, 'DevToolsActivePort');
  for (let i = 0; i < 80 && !fs.existsSync(portFichier); i++) await attendre(150);
  await attendre(100);
  const port = fs.readFileSync(portFichier, 'utf8').split('\n')[0];

  async function page({ l = 1440, h = 900, mobile = false } = {}) {
    const p = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(p.webSocketDebuggerUrl);
    await new Promise((ok) => ws.addEventListener('open', ok));
    let id = 0;
    const attente = new Map();
    const erreurs = [];
    const requetes = [];
    ws.addEventListener('message', (e) => {
      const m = JSON.parse(e.data);
      if (attente.has(m.id)) { attente.get(m.id)(m); attente.delete(m.id); }
      if (m.method === 'Runtime.exceptionThrown') erreurs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') erreurs.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
      if (m.method === 'Network.requestWillBeSent') requetes.push(`${m.params.request.method} ${m.params.request.url}`);
      if (m.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });
    });
    const cdp = (method, params = {}) => new Promise((ok, non) => { const i = ++id; attente.set(i, (m) => (m.error ? non(new Error(`${method} : ${m.error.message}`)) : ok(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
    await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Network.enable');
    const taille = (L, H, M = mobile) => cdp('Emulation.setDeviceMetricsOverride', { width: L, height: H, deviceScaleFactor: 1, mobile: M });
    await taille(l, h);
    // MOUVEMENT=1 : animations permises, même si l'ordinateur les refuse.
    if (process.env.MOUVEMENT) await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    const ev = async (x) => {
      const r = await cdp('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(`${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}\n  dans : ${x.slice(0, 200)}`);
      return r.result.value;
    };
    const jusqua = async (x, quoi = x, ms = 12000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(`!!(${x})`)) return; await attendre(60); } throw new Error(`Attente dépassée : ${quoi}`); };
    const J = JSON.stringify;
    return {
      cdp, ev, erreurs, requetes, attendre, jusqua, taille, base,
      async aller(chemin) { await cdp('Page.navigate', { url: base + chemin }); await attendre(250); await jusqua(`location.href.startsWith('http')&&document.readyState!=='loading'`, `chargement de ${chemin}`, 25000); },
      async module(m) { await ev(`location.hash=${J(m)}`); await jusqua(`document.querySelector('.ate')?.dataset.module===${J(m)}`, `module ${m}`); await attendre(120); },
      /** Clique le bouton ou lien visible dont le texte commence ainsi. */
      async clic(texte, dans = 'body') { await ev(`(()=>{const r=[...document.querySelectorAll(${J(dans)})].at(-1);const e=[...r.querySelectorAll('button,a,summary')].find(x=>x.offsetParent!==null&&x.textContent.trim().startsWith(${J(texte)}));if(!e)throw new Error('introuvable : '+${J(texte)});e.click()})()`); await attendre(120); },
      /** Remplit le champ dont l'étiquette commence ainsi. */
      async remplir(etiquette, valeur, dans = '.ate-centre') {
        await ev(`(()=>{const r=[...document.querySelectorAll(${J(dans)})].at(-1);const l=[...r.querySelectorAll('label')].find(x=>x.textContent.trim().startsWith(${J(etiquette)}));if(!l)throw new Error('champ introuvable : '+${J(etiquette)});const e=l.htmlFor?document.getElementById(l.htmlFor):l.querySelector('input,select,textarea');
          const P=e.tagName==='SELECT'?HTMLSelectElement:e.tagName==='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(P.prototype,'value').set.call(e,${J(String(valeur))});e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}));})()`);
        await attendre(60);
      },
      async photo(fichier, { hauteur, qualite = 72 } = {}) {
        const L = await ev('innerWidth');
        const H0 = await ev('innerHeight');
        const H = hauteur ?? Math.min(9000, await ev('document.documentElement.scrollHeight'));
        await taille(L, H); await attendre(250);
        const s = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: qualite });
        fs.writeFileSync(fichier, Buffer.from(s.data, 'base64'));
        await taille(L, H0);
      },
      async pdf(fichier) { const s = await cdp('Page.printToPDF', { preferCSSPageSize: true, printBackground: true }); const b = Buffer.from(s.data, 'base64'); if (fichier) fs.writeFileSync(fichier, b); return b; },
    };
  }
  return { page, base, fermer() { chrome.kill(); if (!distant) { serveur.close(); serveur.closeAllConnections(); } } };
}
