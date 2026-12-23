/**
 * La synthèse visuelle du projet, en un seul SVG autonome (1600 × 1130) :
 * exportable en vectoriel et en image. Module PUR, sauf `policeIntegree` et
 * `enImage`, qui demandent un navigateur.
 */
import type { Contexte } from './documents.ts';
import { prochainJalon } from './documents.ts';
import { etapesPour } from './chemin.ts';
import { versIso } from './calendrier.ts';
import { euroCourt, euros, graduations, moisCourt, moisLong, pluriel } from './format.ts';
import { dateDuMois } from './finance.ts';
import { TRL } from './reference.ts';

export const L = 1600;
export const H = 1130;
const x = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Largeur approchée d'Archivo : assez juste pour couper les lignes sans déborder. */
const large = (t: string, taille: number) => [...t].reduce((s, c) => s + (/[ilIj.,:;'’|!()]/.test(c) ? 0.3 : /[mwMW@%]/.test(c) ? 0.88 : /[A-ZÀ-Ý]/.test(c) ? 0.68 : c === ' ' ? 0.26 : 0.56), 0) * taille;
export function lignes(t: string, taille: number, max: number, n: number): string[] {
  const out: string[] = [];
  let l = '';
  for (const mot of t.trim().split(/ +/)) {
    if (l && large(`${l} ${mot}`, taille) > max) { out.push(l); l = mot; } else l = l ? `${l} ${mot}` : mot;
  }
  if (l) out.push(l);
  const r = out.slice(0, n).map((y) => { let z = y; while (large(z, taille) > max && z.length > 2) z = `${z.slice(0, -2)}…`; return z; });
  if (out.length > n) r[n - 1] = `${r[n - 1].replace(/[\s.,;:]*(\S+)?$/, '')}…`;
  return r;
}
const texte = (t: string, X: number, Y: number, taille: number, o: { gras?: boolean; coul?: string; max?: number; n?: number; ancre?: string } = {}) =>
  lignes(t, taille, o.max ?? 2000, o.n ?? 1).map((l, i) => `<text x="${X}" y="${Y + i * taille * 1.32}" font-size="${taille}" font-weight="${o.gras ? 700 : 400}" fill="${o.coul ?? '#17130c'}"${o.ancre ? ` text-anchor="${o.ancre}"` : ''}>${x(l)}</text>`).join('');
const cadre = (X: number, Y: number, w: number, h: number, titre: string) =>
  `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="#17130c" stroke-width="2"/>${texte(titre, X + 24, Y + 40, 22, { gras: true })}`;

export function syntheseSvg(c: Contexte, police = ''): string {
  const { p, sans, avec, plan } = c;
  const s: string[] = [];
  const M = 60;
  s.push(`<rect width="${L}" height="${H}" fill="#f3ede2"/>`);
  s.push(texte(p.nom || 'Projet sans nom', M, 98, 54, { gras: true, max: 1080 }));
  s.push(texte([p.domaine, p.region].filter(Boolean).join(' · '), M, 138, 24, { coul: '#4c453a', max: 1080 }));
  s.push(`<text x="${L - M}" y="88" text-anchor="end" font-size="30" font-weight="700" letter-spacing="-.9"><tspan fill="#275de5">La</tspan><tspan fill="#17130c">Valorisation</tspan><tspan fill="#ff205e">.com</tspan></text>`);
  s.push(texte('Informations fournies par le porteur', L - M, 122, 18, { coul: '#4c453a', ancre: 'end' }));

  /* Du laboratoire à l'entreprise. */
  const et = etapesPour(p);
  const w = (L - 2 * M - 4 * 28) / 5;
  et.forEach((e, i) => {
    const X = M + i * (w + 28);
    s.push(`<rect x="${X}" y="176" width="${w}" height="232" rx="10" fill="${e.texte ? '#fff' : 'none'}" stroke="#17130c" stroke-width="2"${e.texte ? '' : ' stroke-dasharray="6 5"'}/>`);
    s.push(texte(e.titre, X + 20, 214, 22, { gras: true, max: w - 40 }));
    s.push(texte(e.texte || 'À renseigner', X + 20, 250, 18, { max: w - 40, n: 6, coul: e.texte ? '#302b21' : '#665f52' }));
    if (i < 4) s.push(`<path d="M${X + w + 5} 292h16m-7-7l7 7l-7 7" fill="none" stroke="#17130c" stroke-width="2.5"/>`);
  });

  /* Chiffres. */
  const chiffre = p.finance.tresorerieInitiale !== null || sans.mois.some((m) => m.decaissements);
  const N: [string, string][] = [
    [p.resultat.trl !== null ? `TRL ${p.resultat.trl}` : 'À renseigner', p.resultat.trl !== null ? TRL[p.resultat.trl - 1].titre : 'maturité technologique'],
    [String(p.entretiens.length), p.entretiens.length > 1 ? 'entretiens clients' : 'entretien client'],
    [pluriel(p.equipe.filter((m) => m.statut === 'present').length, 'personne'), 'dans l’équipe'],
    [chiffre ? euros(sans.besoin) : 'À renseigner', 'besoin de financement calculé'],
  ];
  const wn = (L - 2 * M - 3 * 28) / 4;
  N.forEach(([v, l], i) => {
    const X = M + i * (wn + 28);
    s.push(`<path d="M${X} 442h${wn}" stroke="#17130c" stroke-width="2"/>`, texte(v, X, 490, 38, { gras: true, max: wn }), texte(l, X, 520, 18, { coul: '#4c453a', max: wn }));
  });

  /* Trésorerie. */
  s.push(cadre(M, 560, 900, 390, 'Trésorerie sur 36 mois'));
  if (chiffre) {
    const va = sans.mois.map((m) => m.tresorerie); const vb = avec.mois.map((m) => m.tresorerie);
    const g = graduations(Math.min(0, ...va, ...vb), Math.max(1, ...va, ...vb), 4);
    const [a, b] = [g[0], g[g.length - 1]];
    const PX = (i: number) => M + 110 + (i / 35) * 760; const PY = (v: number) => 660 + ((b - v) / (b - a)) * 236;
    for (const v of g) s.push(`<path d="M${PX(0)} ${PY(v)}H${PX(35)}" stroke="${v === 0 ? '#17130c' : '#dcd4c6'}" stroke-width="${v === 0 ? 2 : 1}"/>`, texte(euroCourt(v), PX(0) - 12, PY(v) + 6, 16, { ancre: 'end' }));
    for (let i = 0; i < 36; i += 6) s.push(texte(moisCourt(sans.mois[i].date), PX(i), 926, 16, { ancre: i ? 'middle' : 'start' }));
    const ligne = (v: number[]) => v.map((y, i) => `${i ? 'L' : 'M'}${PX(i).toFixed(1)} ${PY(y).toFixed(1)}`).join('');
    if (vb.some((v, i) => Math.abs(v - va[i]) > 0.5)) s.push(`<path d="${ligne(vb)}" fill="none" stroke="#85356e" stroke-width="3" stroke-dasharray="9 6"/><path d="M620 632h34" stroke="#85356e" stroke-width="3" stroke-dasharray="9 6"/>`, texte('avec financements non confirmés', 662, 638, 17));
    s.push(`<path d="${ligne(va)}" fill="none" stroke="#2256bb" stroke-width="4"/><path d="M${M + 110} 632h34" stroke="#2256bb" stroke-width="4"/>`, texte('financements confirmés seulement', M + 152, 638, 17));
  } else s.push(texte('À renseigner dans « Dépenses et trésorerie ».', M + 24, 640, 20, { coul: '#665f52' }));

  /* Équipe et suite. */
  s.push(cadre(988, 560, L - M - 988, 390, 'Équipe'));
  if (!p.equipe.length) s.push(texte('À renseigner', 1012, 640, 20, { coul: '#665f52' }));
  p.equipe.slice(0, 6).forEach((m, i) => {
    const Y = 640 + i * 50;
    s.push(`<circle cx="1022" cy="${Y - 7}" r="9" fill="${m.statut === 'present' ? '#17130c' : 'none'}" stroke="#17130c" stroke-width="2"/>`, texte(m.role || 'Rôle à préciser', 1044, Y, 20, { gras: true, max: 270 }),
      texte(m.statut === 'present' ? 'dans l’équipe' : m.statut === 'prevu' ? moisLong(dateDuMois(p.finance.debut, m.debut)) : 'à attribuer', L - M - 24, Y, 17, { ancre: 'end', coul: '#4c453a' }));
  });
  if (p.equipe.length > 6) s.push(texte(`et ${p.equipe.length - 6} de plus`, 1044, 938, 17, { coul: '#4c453a' }));

  /* Jalons. */
  const J = plan.prevues.filter((y) => y.tache.type === 'jalon').sort((a, b) => a.debut - b.debut);
  const suivant = prochainJalon(plan);
  const debut = suivant ? Math.max(0, Math.min(J.indexOf(suivant) - 1, J.length - 5)) : Math.max(0, J.length - 5);
  const vus = J.slice(debut, debut + 5);
  s.push(texte('Jalons', M, 1002, 22, { gras: true }));
  if (!vus.length) s.push(texte('À renseigner dans la feuille de route.', M + 110, 1002, 20, { coul: '#665f52' }));
  else {
    const wj = (L - 2 * M) / vus.length;
    s.push(`<path d="M${M} 1036H${L - M}" stroke="#17130c" stroke-width="2"/>`);
    vus.forEach((j, i) => {
      const X = M + i * wj + 10;
      s.push(`<path d="M${X} 1026l10 10l-10 10l-10-10z" fill="${j.tache.statut === 'fait' ? '#17130c' : '#f3ede2'}" stroke="#17130c" stroke-width="2.5"/>`, texte(j.tache.titre || 'Sans titre', X - 10, 1074, 18, { gras: true, max: wj - 24, n: 1 }), texte(moisLong(versIso(j.debut)), X - 10, 1098, 17, { coul: '#4c453a' }));
    });
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${H}" width="${L}" height="${H}" font-family="Archivo, 'Segoe UI', Arial, sans-serif" role="img" aria-label="${x(`Synthèse du projet ${p.nom || 'sans nom'}`)}">${police ? `<style>${police}</style>` : ''}${s.join('')}</svg>`;
}

/** La police du site, intégrée au fichier : l'image garde le bon aspect partout. */
export async function policeIntegree(): Promise<string> {
  try {
    const b = await (await fetch('/polices/archivo-normal-400-700-latin-2.woff2')).blob();
    const url = await new Promise<string>((ok, non) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = non; r.readAsDataURL(b); });
    return `@font-face{font-family:Archivo;font-weight:400 700;src:url(${url}) format('woff2')}`;
  } catch {
    return '';
  }
}
export async function enImage(svg: string, echelle = 2): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = L * echelle; c.height = H * echelle;
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok, non) => c.toBlob((b) => (b ? ok(b) : non(new Error('image vide'))), 'image/png'));
  } finally {
    URL.revokeObjectURL(url);
  }
}
