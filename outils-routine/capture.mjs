// Sert dist et capture une page (pleine hauteur) à 1280 et 375 px ; option tiroir de menu.
// node outils-routine/capture.mjs <dist> <chemin> <nom> [aria-controls du tiroir] [dossier de sortie]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
const [SITE, CHEMIN, NOM, TIROIR, SORTIE] = process.argv.slice(2);
const OUT = SORTIE || path.join(os.tmpdir(), 'captures-lavalorisation');
fs.mkdirSync(OUT, { recursive: true });
const port = 4900 + Math.floor(Math.random() * 90);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.json': 'application/json' };
http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0].split('#')[0]);
  let f = path.join(SITE, p === '/' ? 'index.html' : p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = fs.existsSync(f + '.html') ? f + '.html' : path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
}).listen(port);
const cdp = 9850 + Math.floor(Math.random() * 100);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'lvc-'));
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${cdp}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60; i++) { try { const p = await (await fetch(`http://127.0.0.1:${cdp}/json/new?about:blank`, { method: 'PUT' })).json(); ws = new WebSocket(p.webSocketDebuggerUrl); break; } catch { await sleep(250); } }
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Page.enable');
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
for (const [w, mobile] of [[1280, false], [375, true]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile });
  await send('Page.navigate', { url: `http://localhost:${port}${CHEMIN}` }); await sleep(3500);
  if (TIROIR && TIROIR !== '-' && !mobile) {
    await ev(`(async()=>{document.querySelector('[aria-controls="${TIROIR}"]')?.click(); await new Promise(r=>setTimeout(r,500));})()`);
    const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 75 });
    fs.writeFileSync(path.join(OUT, `${NOM}-tiroir.jpg`), Buffer.from(s.result.data, 'base64'));
    continue;
  }
  const r = await ev(`({ h: Math.min(document.documentElement.scrollHeight, 4200), deb: document.documentElement.scrollWidth > innerWidth })`);
  console.log(w, JSON.stringify(r));
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: r.h, deviceScaleFactor: 1, mobile }); await sleep(500);
  const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 70 });
  fs.writeFileSync(path.join(OUT, `${NOM}-${w}.jpg`), Buffer.from(s.result.data, 'base64'));
}
console.log('→', OUT);
ch.kill(); process.exit(0);
