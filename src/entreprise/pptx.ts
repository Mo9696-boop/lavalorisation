/**
 * La présentation en PowerPoint, sans bibliothèque.
 *
 * Deux moitiés : `lireDiapos` relève sur les pages affichées la place exacte
 * de chaque texte, cadre, tableau et graphique ; `fabriquerPptx` (PURE, testée
 * sous Node) écrit le fichier. Textes et tableaux restent modifiables, les
 * graphiques deviennent des images. Un .pptx est un zip de fichiers XML : le
 * zip est écrit sans compression, ce que le format autorise.
 */
import { policeIntegree } from './synthese.ts';

/** Positions et tailles en px d'une diapositive de 1280 × 720. */
interface Boite { x: number; y: number; l: number; h: number }
export interface Bout { texte: string; gras?: boolean; couleur: string; taille: number; serif?: boolean }
export interface Cellule { texte: string; gras: boolean; droite: boolean }
export type Forme =
  | (Boite & { t: 'texte'; bouts: Bout[]; aligne?: 'l' | 'ctr' | 'r'; puce?: number; ligne?: boolean; titre?: boolean })
  | (Boite & { t: 'cadre'; fond?: string; trait?: string; epaisseur?: number; pointille?: boolean; rond?: boolean; ovale?: boolean })
  | (Boite & { t: 'image'; png: Uint8Array; dit: string })
  | (Boite & { t: 'tableau'; colonnes: number[]; hauteurs: number[]; lignes: Cellule[][]; taille: number });
export interface Diapo { fond: string; formes: Forme[] }

/* ------------------------------------------------------------------ */
/* Zip                                                                  */
/* ------------------------------------------------------------------ */

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
export function crc32(b: Uint8Array): number {
  let c = 0xffffffff;
  for (const x of b) c = TABLE[(c ^ x) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
export function zip(fichiers: [string, Uint8Array][]): Uint8Array<ArrayBuffer> {
  const morceaux: Uint8Array[] = []; const index: Uint8Array[] = [];
  let ici = 0;
  const entete = (nom: Uint8Array, d: Uint8Array, crc: number, central: boolean, a: number) => {
    const o = central ? 46 : 30;
    const b = new Uint8Array(o + nom.length); const v = new DataView(b.buffer);
    v.setUint32(0, central ? 0x02014b50 : 0x04034b50, true);
    let i = 4;
    if (central) { v.setUint16(i, 20, true); i += 2; }
    v.setUint16(i, 20, true); v.setUint16(i + 2, 0x0800, true); v.setUint16(i + 4, 0, true); v.setUint16(i + 6, 0, true); v.setUint16(i + 8, 0x21, true);
    v.setUint32(i + 10, crc, true); v.setUint32(i + 14, d.length, true); v.setUint32(i + 18, d.length, true); v.setUint16(i + 22, nom.length, true);
    if (central) v.setUint32(42, a, true);
    b.set(nom, o);
    return b;
  };
  for (const [n, d] of fichiers) {
    const nom = new TextEncoder().encode(n); const crc = crc32(d);
    const e = entete(nom, d, crc, false, 0);
    index.push(entete(nom, d, crc, true, ici));
    morceaux.push(e, d); ici += e.length + d.length;
  }
  const taille = index.reduce((s, x) => s + x.length, 0);
  const fin = new Uint8Array(22); const v = new DataView(fin.buffer);
  v.setUint32(0, 0x06054b50, true); v.setUint16(8, fichiers.length, true); v.setUint16(10, fichiers.length, true); v.setUint32(12, taille, true); v.setUint32(16, ici, true);
  const tout = new Uint8Array(ici + taille + 22);
  let k = 0;
  for (const m of [...morceaux, ...index, fin]) { tout.set(m, k); k += m.length; }
  return tout;
}

/* ------------------------------------------------------------------ */
/* XML                                                                  */
/* ------------------------------------------------------------------ */

/** Les caractères de contrôle sont interdits en XML : PowerPoint refuserait tout le fichier. */
// eslint-disable-next-line no-control-regex
const X = (t: string) => t.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const E = (px: number) => Math.round(px * 9525);
const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
const T = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const plein = (c: string) => `<a:solidFill><a:srgbClr val="${c}"/></a:solidFill>`;
/* 1 px = 0,75 pt. Arial et Georgia, présentes partout, sont un peu plus larges que les polices du site. */
const run = (b: Bout) => `<a:r><a:rPr lang="fr-FR" sz="${Math.round(b.taille * 75 * (b.serif ? 0.9 : 0.94))}" b="${b.gras ? 1 : 0}" dirty="0">${plein(b.couleur)}<a:latin typeface="${b.serif ? 'Georgia' : 'Arial'}"/><a:cs typeface="${b.serif ? 'Georgia' : 'Arial'}"/></a:rPr><a:t>${X(b.texte)}</a:t></a:r>`;
const place = (f: Boite, balise = 'a') => `<${balise}:xfrm><a:off x="${E(f.x)}" y="${E(f.y)}"/><a:ext cx="${Math.max(0, E(f.l))}" cy="${Math.max(0, E(f.h))}"/></${balise}:xfrm>`;

function xmlForme(f: Forme, id: number, rel: string): string {
  if (f.t === 'cadre') {
    const trait = f.trait ? `<a:ln w="${E(f.epaisseur ?? 1)}">${plein(f.trait)}${f.pointille ? '<a:prstDash val="dash"/>' : ''}</a:ln>` : '<a:ln><a:noFill/></a:ln>';
    const ligne = f.h === 0 || f.l === 0;
    const geo = `<a:prstGeom prst="${ligne ? 'line' : f.ovale ? 'ellipse' : f.rond ? 'roundRect' : 'rect'}"><a:avLst>${f.rond && !ligne ? '<a:gd name="adj" fmla="val 8000"/>' : ''}</a:avLst></a:prstGeom>`;
    if (ligne) return `<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="${id}" name="Trait ${id}"/><p:cNvCxnSpPr/><p:nvPr/></p:nvCxnSpPr><p:spPr>${place(f)}${geo}${trait}</p:spPr></p:cxnSp>`;
    return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="Cadre ${id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>${place(f)}${geo}${f.fond ? plein(f.fond) : '<a:noFill/>'}${trait}</p:spPr></p:sp>`;
  }
  if (f.t === 'image') return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="Graphique ${id}" descr="${X(f.dit)}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${rel}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${place(f)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
  if (f.t === 'tableau') {
    const vide = (n: string) => `<a:${n} w="0"><a:noFill/></a:${n}>`;
    const lignes = f.lignes.map((l, i) => `<a:tr h="${E(f.hauteurs[i])}">${l.map((c) => `<a:tc><a:txBody><a:bodyPr/><a:lstStyle/><a:p><a:pPr algn="${c.droite ? 'r' : 'l'}"/>${c.texte ? run({ texte: c.texte, gras: c.gras, couleur: '17130C', taille: f.taille }) : ''}<a:endParaRPr lang="fr-FR" sz="${Math.round(f.taille * 70)}"/></a:p></a:txBody><a:tcPr marL="${E(2)}" marR="${E(8)}" marT="${E(6)}" marB="${E(6)}">${vide('lnL')}${vide('lnR')}${vide('lnT')}<a:lnB w="${i ? 9525 : 19050}">${plein(i ? 'C6BCAB' : '17130C')}</a:lnB><a:noFill/></a:tcPr></a:tc>`).join('')}</a:tr>`).join('');
    return `<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="${id}" name="Tableau ${id}"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr>${place(f, 'p')}<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1"/><a:tblGrid>${f.colonnes.map((c) => `<a:gridCol w="${E(c)}"/>`).join('')}</a:tblGrid>${lignes}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>`;
  }
  const puce = f.puce ? `marL="${E(f.puce)}" indent="${-E(f.puce)}"` : '';
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${f.titre ? 'Titre' : `Texte ${id}`}"/><p:cNvSpPr${f.titre ? '' : ' txBox="1"'}/><p:nvPr>${f.titre ? '<p:ph type="title"/>' : ''}</p:nvPr></p:nvSpPr><p:spPr>${place(f)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr><p:txBody><a:bodyPr wrap="${f.ligne ? 'none' : 'square'}" lIns="0" tIns="0" rIns="0" bIns="0" anchor="t"><a:noAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr ${puce} algn="${f.aligne ?? 'l'}">${f.puce ? '<a:buFont typeface="Arial"/><a:buChar char="■"/>' : '<a:buNone/>'}</a:pPr>${f.bouts.map(run).join('')}</a:p></p:txBody></p:sp>`;
}

const COULEURS = [['dk1', '17130C'], ['lt1', 'FFFFFF'], ['dk2', '4C453A'], ['lt2', 'F3EDE2'], ['accent1', '2256BB'], ['accent2', 'C26A12'], ['accent3', '85356E'], ['accent4', '0F8A72'], ['accent5', '5F6673'], ['accent6', 'A69D8E'], ['hlink', '2256BB'], ['folHlink', '85356E']];
const THEME = `${T}<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Projet"><a:themeElements><a:clrScheme name="Projet">${COULEURS.map(([n, c]) => `<a:${n}><a:srgbClr val="${c}"/></a:${n}>`).join('')}</a:clrScheme><a:fontScheme name="Projet"><a:majorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Projet"><a:fillStyleLst>${'<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'.repeat(3)}</a:fillStyleLst><a:lnStyleLst>${'<a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>'.repeat(3)}</a:lnStyleLst><a:effectStyleLst>${'<a:effectStyle><a:effectLst/></a:effectStyle>'.repeat(3)}</a:effectStyleLst><a:bgFillStyleLst>${'<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'.repeat(3)}</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`;
const RACINE = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
const TITRE_VIDE = `<p:sp><p:nvSpPr><p:cNvPr id="2" name="Titre"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr>${place({ x: 72, y: 52, l: 1136, h: 56 })}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr lIns="0" tIns="0" rIns="0" bIns="0"/><a:lstStyle/><a:p><a:r><a:rPr lang="fr-FR"/><a:t>Titre</a:t></a:r></a:p></p:txBody></p:sp>`;
const rels = (l: [string, string, string][]) => `${T}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${l.map(([id, type, cible]) => `<Relationship Id="${id}" Type="${type.startsWith('http') ? type : `${REL}/${type}`}" Target="${cible}"/>`).join('')}</Relationships>`;

export function fabriquerPptx(diapos: Diapo[], titre: string, date = new Date()): Uint8Array<ArrayBuffer> {
  const f: [string, Uint8Array][] = [];
  const ecrire = (n: string, t: string) => f.push([n, new TextEncoder().encode(t)]);
  const type = (n: string, t: string) => `<Override PartName="${n}" ContentType="application/vnd.openxmlformats-${t}+xml"/>`;
  ecrire('[Content_Types].xml', `${T}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>${type('/ppt/presentation.xml', 'officedocument.presentationml.presentation.main')}${type('/ppt/slideMasters/slideMaster1.xml', 'officedocument.presentationml.slideMaster')}${type('/ppt/slideLayouts/slideLayout1.xml', 'officedocument.presentationml.slideLayout')}${type('/ppt/theme/theme1.xml', 'officedocument.theme')}${type('/docProps/core.xml', 'package.core-properties')}${diapos.map((_, i) => type(`/ppt/slides/slide${i + 1}.xml`, 'officedocument.presentationml.slide')).join('')}</Types>`);
  ecrire('_rels/.rels', rels([['rId1', 'officeDocument', 'ppt/presentation.xml'], ['rId2', 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties', 'docProps/core.xml']]));
  const quand = date.toISOString().replace(/\.\d+Z/, 'Z');
  ecrire('docProps/core.xml', `${T}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X(titre)}</dc:title><dc:language>fr-FR</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${quand}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${quand}</dcterms:modified></cp:coreProperties>`);
  ecrire('ppt/presentation.xml', `${T}<p:presentation ${NS}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${diapos.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join('')}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`);
  ecrire('ppt/_rels/presentation.xml.rels', rels([['rId1', 'slideMaster', 'slideMasters/slideMaster1.xml'], ['rId2', 'theme', 'theme/theme1.xml'], ...diapos.map((_, i): [string, string, string] => [`rId${i + 3}`, 'slide', `slides/slide${i + 1}.xml`])]));
  ecrire('ppt/theme/theme1.xml', THEME);
  const niveau = '<a:lvl1pPr algn="l"><a:defRPr sz="1800"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr>';
  ecrire('ppt/slideMasters/slideMaster1.xml', `${T}<p:sldMaster ${NS}><p:cSld><p:bg><p:bgPr>${plein('FFFFFF')}<a:effectLst/></p:bgPr></p:bg><p:spTree>${RACINE}${TITRE_VIDE}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr algn="l"><a:defRPr sz="3000" b="1"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle>${niveau}</p:bodyStyle><p:otherStyle>${niveau}</p:otherStyle></p:txStyles></p:sldMaster>`);
  ecrire('ppt/slideMasters/_rels/slideMaster1.xml.rels', rels([['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'], ['rId2', 'theme', '../theme/theme1.xml']]));
  ecrire('ppt/slideLayouts/slideLayout1.xml', `${T}<p:sldLayout ${NS} type="titleOnly" preserve="1"><p:cSld name="Titre et contenu libre"><p:spTree>${RACINE}${TITRE_VIDE}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`);
  ecrire('ppt/slideLayouts/_rels/slideLayout1.xml.rels', rels([['rId1', 'slideMaster', '../slideMasters/slideMaster1.xml']]));
  let image = 0;
  diapos.forEach((d, i) => {
    const liens: [string, string, string][] = [['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml']];
    const corps = d.formes.map((x, j) => {
      let rel = '';
      if (x.t === 'image') { image++; rel = `rId${liens.length + 1}`; liens.push([rel, 'image', `../media/image${image}.png`]); f.push([`ppt/media/image${image}.png`, x.png]); }
      return xmlForme(x, j + 2, rel);
    }).join('');
    ecrire(`ppt/slides/slide${i + 1}.xml`, `${T}<p:sld ${NS}><p:cSld><p:bg><p:bgPr>${plein(d.fond)}<a:effectLst/></p:bgPr></p:bg><p:spTree>${RACINE}${corps}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`);
    ecrire(`ppt/slides/_rels/slide${i + 1}.xml.rels`, rels(liens));
  });
  return zip(f);
}

/* ------------------------------------------------------------------ */
/* Relevé des pages affichées                                           */
/* ------------------------------------------------------------------ */

/** La taille affichée d'un texte, agrandissement de la diapositive compris. */
const corps = (e: Element, s: CSSStyleDeclaration) => parseFloat(s.fontSize) * ((e as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1);

function hexa(c: string): string | null {
  const m = c.match(/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?/);
  if (!m || m[4] === '0') return null;
  return [m[1], m[2], m[3]].map((x) => Math.round(Number(x)).toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function enPng(e: Element, l: number, h: number, police: string): Promise<Uint8Array> {
  let src: string;
  if (e instanceof SVGSVGElement) {
    const copie = e.cloneNode(true) as SVGSVGElement;
    const avant = [...e.querySelectorAll('*')]; const apres = [...copie.querySelectorAll('*')];
    /* Hors de la page, l'image ne voit plus la feuille de style : on écrit le style des textes dedans. */
    avant.forEach((x, i) => { if (/^(text|tspan)$/.test(x.tagName)) { const s = getComputedStyle(x); apres[i].setAttribute('style', `font:${s.fontWeight} ${s.fontSize} Archivo,Arial,sans-serif;fill:${s.fill}`); } });
    /* Les couleurs de la couverture viennent aussi de la feuille de style. */
    if (e.closest('.scene')) avant.forEach((x, i) => { if (/^(path|rect|circle)$/.test(x.tagName)) { const s = getComputedStyle(x); apres[i].setAttribute('style', `fill:${s.fill};stroke:${s.stroke};stroke-width:${s.strokeWidth};stroke-linejoin:round;stroke-linecap:round`); } else if (x.tagName === 'text') (apres[i] as SVGTextElement).setAttribute('text-anchor', 'middle'); });
    copie.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copie.setAttribute('width', String(l)); copie.setAttribute('height', String(h));
    copie.insertAdjacentHTML('afterbegin', `<style>${police}</style>`);
    src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copie)], { type: 'image/svg+xml' }));
  } else src = (e as HTMLImageElement).src;
  try {
    const img = new Image();
    img.src = src; await img.decode();
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(l * 2)); c.height = Math.max(1, Math.round(h * 2));
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    const b = await new Promise<Blob>((ok, non) => c.toBlob((x) => (x ? ok(x) : non(new Error('image vide'))), 'image/png'));
    return new Uint8Array(await b.arrayBuffer());
  } finally { if (src.startsWith('blob:')) URL.revokeObjectURL(src); }
}

export async function lireDiapos(racine: HTMLElement): Promise<Diapo[]> {
  const pages = racine.querySelector('[data-pages]');
  if (!pages) return [];
  const police = await policeIntegree();
  /* Une copie à l'échelle 1, hors écran : l'aperçu, lui, est réduit. */
  const zone = document.createElement('div');
  zone.style.cssText = 'position:fixed;left:-20000px;top:0;width:1400px';
  zone.setAttribute('aria-hidden', 'true');
  zone.innerHTML = pages.innerHTML.replace(/(id="|url\(#|url\(&quot;#)(?=h[^"]*)/g, '$1ppt');
  document.body.append(zone);
  try {
    const sortie: Diapo[] = [];
    for (const page of zone.querySelectorAll<HTMLElement>('.doc-page')) {
      const o = page.getBoundingClientRect();
      const formes: Forme[] = [];
      const boite = (r: DOMRect): Boite => ({ x: r.left - o.left, y: r.top - o.top, l: r.width, h: r.height });
      const visiter = async (e: Element): Promise<void> => {
        const s = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        if (s.display === 'none' || s.visibility === 'hidden') return;
        if (e instanceof SVGSVGElement || e instanceof HTMLImageElement) {
          if (r.width > 1 && r.height > 1) formes.push({ t: 'image', ...boite(r), png: await enPng(e, r.width, r.height, police), dit: e.getAttribute('aria-label') ?? e.getAttribute('alt') ?? '' });
          return;
        }
        if (e instanceof HTMLTableElement) {
          const rangs = [...e.rows];
          formes.push({ t: 'tableau', ...boite(r), colonnes: [...rangs[0].cells].map((c) => c.getBoundingClientRect().width), hauteurs: rangs.map((l) => l.getBoundingClientRect().height), taille: parseFloat(s.fontSize),
            lignes: rangs.map((l) => [...l.cells].map((c) => ({ texte: c.innerText.trim(), gras: Number(getComputedStyle(c).fontWeight) >= 600, droite: getComputedStyle(c).textAlign === 'right' }))) });
          return;
        }
        if (e !== page) {
          const fond = hexa(s.backgroundColor) ?? undefined;
          const ep = [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat);
          const trait = hexa(s.borderTopColor) ?? '17130C';
          if (ep.every((x) => x > 0)) formes.push({ t: 'cadre', ...boite(r), fond, trait, epaisseur: ep[0], pointille: s.borderTopStyle === 'dashed', rond: parseFloat(s.borderTopLeftRadius) >= 4 });
          else {
            if (fond && r.width > 0 && r.height > 0) formes.push({ t: 'cadre', ...boite(r), fond });
            if (ep[0] > 0 && r.width > 0) formes.push({ t: 'cadre', ...boite(r), h: 0, trait, epaisseur: ep[0] });
          }
        }
        const direct = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
        if (!direct) { for (const c of e.children) await visiter(c); return; }
        const bouts: Bout[] = []; const dessins: SVGSVGElement[] = [];
        const relever = (n: Node) => {
          if (n.nodeType === 3) {
            const t = n.textContent!.replace(/[ \t\r\n]+/g, ' ');
            const q = getComputedStyle(n.parentElement!);
            if (t) bouts.push({ texte: t, gras: Number(q.fontWeight) >= 600, couleur: hexa(q.color) ?? '17130C', taille: corps(n.parentElement!, q), serif: /serif 4/i.test(q.fontFamily.split(',')[0]) });
          } else if (n instanceof Element && getComputedStyle(n).display !== 'none') {
            /* La pastille d'une légende : un carré de couleur sans texte. */
            const q = getComputedStyle(n);
            const c = hexa(q.backgroundColor) ?? undefined; const w = parseFloat(q.borderTopWidth); const b = boite(n.getBoundingClientRect());
            if (n instanceof SVGSVGElement) dessins.push(n);
            else if (n.textContent!.trim()) n.childNodes.forEach(relever);
            else if (parseFloat(q.borderLeftWidth) > 0 || c) formes.push({ t: 'cadre', ...b, fond: c, trait: w ? hexa(q.borderTopColor) ?? undefined : undefined, epaisseur: w, ovale: /%/.test(q.borderTopLeftRadius) || parseFloat(q.borderTopLeftRadius) * 2 >= b.l });
            else if (w > 0) formes.push({ t: 'cadre', ...b, h: 0, trait: hexa(q.borderTopColor) ?? undefined, epaisseur: w, pointille: q.borderTopStyle === 'dashed' });
          }
        };
        e.childNodes.forEach(relever);
        for (const x of dessins) await visiter(x);
        const puce = e.classList.contains('doc-puce') ? parseFloat(s.paddingLeft) : 0;
        const portee = document.createRange();
        portee.selectNodeContents(e);
        const dernier = [...e.childNodes].find((n) => n.nodeType === 3 ? n.textContent!.trim() : n.textContent!.trim());
        if (dernier) portee.setStartBefore(dernier);
        const v = portee.getBoundingClientRect();
        const ligne = v.height < corps(e, s) * 2;
        const aligne = s.textAlign === 'right' ? 'r' : s.textAlign === 'center' ? 'ctr' : 'l';
        const b = aligne === 'l' ? { ...boite(v), l: ligne && !puce ? v.width : r.right - parseFloat(s.paddingRight) - v.left } : { ...boite(r), y: v.top - o.top, h: v.height };
        if (puce) { b.x -= puce; b.l += puce; }
        formes.push({ t: 'texte', ...b, bouts, aligne, puce: puce || undefined, ligne: ligne && !puce, titre: /^H[12]$/.test(e.tagName) && !formes.some((f) => f.t === 'texte' && f.titre) });
      };
      await visiter(page);
      sortie.push({ fond: hexa(getComputedStyle(page).backgroundColor) ?? 'FFFFFF', formes });
    }
    return sortie;
  } finally { zone.remove(); }
}
