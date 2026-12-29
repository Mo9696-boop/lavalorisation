// Relit toutes les pages citées : date des événements, montants des fonds. Depuis le dossier du projet.
import { pathToFileURL } from 'node:url'; import path from 'node:path';
const lib = (n) => import(pathToFileURL(path.resolve('src/lib/' + n)).href);
const { INVESTISSEURS } = await lib('investisseurs.ts'); const { EVENEMENTS } = await lib('evenements.ts');
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36', 'accept-language': 'fr,en;q=0.8' };
const FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const lire = async (u) => { for (let k = 0; k < 2; k++) try { const r = await fetch(u, { signal: AbortSignal.timeout(14000), headers: UA }); const h = await r.text(); return [r.status, h.replace(/<script(?![^>]*json)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;|\u00a0|\u202f/g, ' ').replace(/&eacute;/g, 'é').replace(/&euro;/g, '€').replace(/&amp;|&#038;/g, '&').replace(/\s+/g, ' ')]; } catch (e) { if (k) return [e.cause?.code || e.name, '']; } };
const o = []; let ok = 0, i = 0;
const T = [...EVENEMENTS.map((x) => ({ t: 'E', x, u: x.site })), ...INVESTISSEURS.map((x) => ({ t: 'F', x, u: x.source }))];
await Promise.all(Array.from({ length: 24 }, async () => { while (i < T.length) { const { t, x, u } = T[i++]; const [st, s] = await lire(u);
  if (st !== 200) { o.push(`${t} ${x.id} : ${st}`); continue; }
  if (t === 'E') { const m = +x.debut.slice(5, 7) - 1, m2 = +x.fin.slice(5, 7) - 1, d = +x.debut.slice(8), d2 = +x.fin.slice(8);
    const M = `(${FR[m]}|${EN[m]}[a-z]*|${FR[m2]}|${EN[m2]}[a-z]*|0?${m + 1}[/.])`;
    const a = new RegExp(`\\b0?${d}(st|nd|rd|th|er)?\\b.{0,25}${M}|${M}\\.? ?0?${d}\\b`, 'i').test(s), b = new RegExp(`\\b0?${d2}(st|nd|rd|th|er)?\\b.{0,25}${M}|${M}.{0,14}\\b0?${d2}\\b`, 'i').test(s);
    if (a && b && /2027/.test(s)) ok++; else o.push(`E ${x.id} ${x.debut} ${x.fin} : début ${a} fin ${b} 2027 ${/2027/.test(s)} (${s.length} car.)`);
  } else { const n = (x.ticket ?? '').replace(/(\d) (?=\d{3})/g, '$1').match(/\d+(,\d+)?/g) ?? [];
    const manque = n.filter((v) => { const k = v.replace(',', '.'); const f = [v, k]; if (+k >= 1000) f.push(String(k / 1000), String(k / 1e6), String(k / 1e6).replace('.', ',')); if (+k >= 1000) f.push(k.replace(/(\d{3})$/, ' $1'), k.replace(/(\d{3})$/, ',$1'), k.replace(/(\d{3})$/, '.$1')); return !f.some((g) => new RegExp(`(^|[^\\d])${g.replace(/\./g, '\\.')}([^\\d]|$)`).test(s)); });
    if (!manque.length && s.length > 300) ok++; else o.push(`F ${x.id} : absents ${manque.join(' ')} (${s.length} car.)`); } } }));
console.log('ok', ok, '/', T.length); console.log(o.sort().join('\n'));
const dup = (L) => L.filter((v, k) => L.indexOf(v) !== k); console.log('doublons', dup(EVENEMENTS.map((x) => x.id)), dup(INVESTISSEURS.map((x) => x.id)));
