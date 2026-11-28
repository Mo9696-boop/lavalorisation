// Ouvre une adresse dans un Chrome sans écran et liste les liens de la page (texte → adresse).
// node liens.mjs <url> [filtre_regex] [attente_ms]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const [url, filtre = '.', attente = '8000'] = process.argv.slice(2);
const cdp = 9500 + Math.floor(Math.random() * 300);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'lvliens-'));
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${cdp}`, `--user-data-dir=${prof}`, '--lang=fr-FR', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60; i++) { try { const p = await (await fetch(`http://127.0.0.1:${cdp}/json/new?about:blank`, { method: 'PUT' })).json(); ws = new WebSocket(p.webSocketDebuggerUrl); break; } catch { await sleep(250); } }
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
await send('Network.enable');
await send('Network.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36', acceptLanguage: 'fr-FR,fr;q=0.9,en;q=0.8' });
await send('Page.navigate', { url });
await sleep(Number(attente));
const r = await send('Runtime.evaluate', { returnByValue: true, expression: `[...document.querySelectorAll('a[href]')].map(a => (a.innerText.replace(/\\s+/g,' ').trim() || a.getAttribute('aria-label') || '') + ' → ' + a.href)` });
const re = new RegExp(filtre, 'i');
for (const l of r.result?.result?.value ?? []) if (re.test(l)) console.log(l);
ch.kill(); process.exit(0);
