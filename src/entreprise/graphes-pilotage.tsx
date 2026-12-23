/**
 * Les graphiques de pilotage : tuiles, histogramme, éventail, tornade, table de
 * chaleur, radar, matrice des risques, carte des concurrents, cascade, capital
 * et frise. Mêmes règles que graphes.tsx : SVG écrits ici, une seule échelle par
 * graphique, un tableau ou une étiquette derrière chaque couleur.
 * `largeur` fixe : dans un document, sans survol ni tableau.
 */
import { useId, useState, type ReactNode } from 'react';
import { Figure, GRILLE, TEINTES, useLargeur } from './graphes.tsx';
import type { Barreau, Dimension, Etape } from './analyse.ts';
import type { Projet, Risque } from './modele.ts';
import { jourDuMois, versIso, versJour, type Plan } from './calendrier.ts';
import { dateCourte, euroCourt, euros, graduations, moisCourt, moisLong, nombre, pluriel, pourcent } from './format.ts';

const ENCRE = '#17130c';
const PAPIER = '#fcf9f2';
const [BLEU, ORANGE, PRUNE, VERT, GRIS] = TEINTES;
const legende = (l: [string, string][]) => <ul className="gr-legende">{l.map(([nom, c]) => <li key={nom}><i style={{ width: 13, height: 12, borderRadius: 2, background: c }} />{nom}</li>)}</ul>;
const coupe = (t: string, n: number) => (t.length > n ? `${t.slice(0, Math.max(1, n - 1)).trimEnd()}…` : t);
/** Une barre au bout arrondi, carrée côté base. */
const barreV = (x: number, l: number, base: number, bout: number) => {
  const r = Math.min(4, l / 2, Math.abs(base - bout));
  const s = bout < base ? 1 : -1;
  return `M${x} ${base}V${bout + s * r}Q${x} ${bout} ${x + r} ${bout}H${x + l - r}Q${x + l} ${bout} ${x + l} ${bout + s * r}V${base}Z`;
};
const barreH = (y: number, h: number, base: number, bout: number) => {
  const r = Math.min(4, h / 2, Math.abs(base - bout));
  const s = bout > base ? 1 : -1;
  return `M${base} ${y}H${bout - s * r}Q${bout} ${y} ${bout} ${y + r}V${y + h - r}Q${bout} ${y + h} ${bout - s * r} ${y + h}H${base}Z`;
};

/* ------------------------------------------------------------------ */

/** Un indicateur : le chiffre, sa courbe, ce qu'il veut dire. */
export function Tuile({ nom, v, dit, valeurs, genre = 'courbe', couleur = BLEU, ouvrir }: { nom: string; v: string; dit: ReactNode; valeurs?: number[]; genre?: 'courbe' | 'barres'; couleur?: string; ouvrir?: () => void }) {
  const L = 160; const H = 34;
  const utile = valeurs && valeurs.some((x) => Math.abs(x) > 0.5);
  const [a, b] = utile ? [Math.min(0, ...valeurs), Math.max(0, ...valeurs)] : [0, 1];
  const Y = (x: number) => 2 + ((b - x) / (b - a || 1)) * (H - 4);
  const pas = valeurs ? L / valeurs.length : 1;
  const corps = (
    <>
      <span className="pil-nom">{nom}</span><b>{v}</b>
      {utile && (
        <svg viewBox={`0 0 ${L} ${H}`} preserveAspectRatio="none" height={H} aria-hidden="true">
          <line x1="0" x2={L} y1={Y(0)} y2={Y(0)} stroke="#a69d8e" vectorEffect="non-scaling-stroke" />
          {genre === 'courbe'
            ? <polyline points={valeurs.map((x, i) => `${((i / (valeurs.length - 1)) * L).toFixed(1)},${Y(x).toFixed(1)}`).join(' ')} fill="none" stroke={couleur} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            : valeurs.map((x, i) => x > 0 && <rect key={i} x={i * pas + pas * 0.15} width={pas * 0.7} y={Y(x)} height={Math.max(1, Y(0) - Y(x))} fill={couleur} />)}
        </svg>
      )}
      <small>{dit}</small>
    </>
  );
  return <li className="pil-tuile">{ouvrir ? <button type="button" onClick={ouvrir}>{corps}</button> : <div>{corps}</div>}</li>;
}

/* ------------------------------------------------------------------ */

/** Histogramme : combien de tirages par tranche. Sous zéro en orange. */
export function Histogramme({ titre, unite, tranches, total, largeur, hauteur = 270, note }: { titre: string; unite: string; tranches: { de: number; a: number; n: number }[]; total: number; largeur?: number; hauteur?: number; note?: string }) {
  const [ref, L] = useLargeur(largeur);
  const [i, setI] = useState<number | null>(null);
  const fixe = largeur !== undefined;
  const g = 44; const d = 14; const h0 = 26; const bas = 30;
  const grad = graduations(0, Math.max(...tranches.map((t) => t.n), 1), 4).filter(Number.isInteger);
  const max = grad[grad.length - 1];
  const bande = (L - g - d) / tranches.length;
  const Y = (v: number) => h0 + (1 - v / max) * (hauteur - h0 - bas);
  const pas = Math.max(1, Math.ceil(66 / bande));
  const zero = tranches.findIndex((t) => t.de >= 0);
  const negatif = tranches.some((t) => t.de < 0);
  const positif = tranches.some((t) => t.a > 0);
  return (
    <Figure titre={titre} unite={unite} note={note} legende={negatif && positif ? legende([['Sous zéro : l’argent manque', ORANGE], ['Au-dessus de zéro', BLEU]]) : undefined}
      table={fixe ? undefined : <table><thead><tr><th scope="col">Point le plus bas</th><th scope="col">Simulations</th></tr></thead><tbody>{tranches.map((t) => <tr key={t.de}><th scope="row">{`${euroCourt(t.de)} à ${euroCourt(t.a)}`}</th><td>{t.n}</td></tr>)}</tbody></table>}>
      <div ref={ref} className="gr-zone">
        <svg viewBox={`0 0 ${L} ${hauteur}`} width={L} height={hauteur} role="img" aria-label={`${titre}. Valeurs dans le tableau.`} onPointerLeave={() => setI(null)}>
          {grad.map((v) => <g key={v}><line x1={g} x2={L - d} y1={Y(v)} y2={Y(v)} stroke={v ? GRILLE : ENCRE} strokeWidth={v ? 1 : 1.5} /><text x={g - 8} y={Y(v) + 4} textAnchor="end" className="gr-txt">{v}</text></g>)}
          {tranches.map((t, k) => (
            <g key={t.de} onPointerEnter={fixe ? undefined : () => setI(k)}>
              <rect x={g + k * bande} y={h0} width={bande} height={hauteur - h0 - bas} fill={i === k ? 'rgba(23,19,12,.05)' : 'transparent'} />
              {t.n > 0 && <path d={barreV(g + k * bande + 1, Math.max(1, bande - 2), Y(0), Y(t.n))} fill={t.de < 0 ? ORANGE : BLEU} />}
              {k % pas === 0 && <text x={g + k * bande} y={hauteur - 10} textAnchor={k ? 'middle' : 'start'} className="gr-txt">{euroCourt(t.de)}</text>}
            </g>
          ))}
          {zero > 0 && <g><line x1={g + zero * bande} x2={g + zero * bande} y1={h0 - 8} y2={hauteur - bas} stroke={ENCRE} strokeWidth="1.5" strokeDasharray="5 4" /><text x={g + zero * bande} y={h0 - 13} textAnchor={g + zero * bande + 56 > L ? 'end' : 'middle'} className="gr-txt">trésorerie à zéro</text></g>}
        </svg>
        {i !== null && <div className="gr-bulle" role="status" style={g + i * bande > L / 2 ? { right: L - g - i * bande + 8 } : { left: g + (i + 1) * bande + 8 }}><strong>{euroCourt(tranches[i].de)} à {euroCourt(tranches[i].a)}</strong><span>{pluriel(tranches[i].n, 'simulation')} sur {total}</span></div>}
      </div>
    </Figure>
  );
}

/** L'éventail des trésoreries possibles : 8 tirages sur 10 dans la bande. */
export function Eventail({ titre, dates, p10, p50, p90, reference, largeur, hauteur = 280 }: { titre: string; dates: string[]; p10: number[]; p50: number[]; p90: number[]; reference: number[]; largeur?: number; hauteur?: number }) {
  const [ref, L] = useLargeur(largeur);
  const [i, setI] = useState<number | null>(null);
  const fixe = largeur !== undefined;
  const g = 62; const d = 10; const h0 = 10; const bas = 28; const n = dates.length;
  const grad = graduations(Math.min(0, ...p10, ...reference), Math.max(1, ...p90, ...reference));
  const [a, b] = [grad[0], grad[grad.length - 1]];
  const X = (k: number) => g + (k / (n - 1)) * (L - g - d);
  const Y = (v: number) => h0 + ((b - v) / (b - a)) * (hauteur - h0 - bas);
  const tr = (l: number[]) => l.map((v, k) => `${X(k).toFixed(1)} ${Y(v).toFixed(1)}`);
  const pas = L < 420 ? 12 : L < 760 ? 6 : 3;
  return (
    <Figure titre={titre} unite="en euros, fin de mois" legende={
      <ul className="gr-legende"><li><i style={{ width: 13, height: 12, background: '#c3d1ee', borderRadius: 2 }} />8 simulations sur 10</li><li><svg width="26" height="12" aria-hidden="true"><line x1="1" x2="25" y1="6" y2="6" stroke={BLEU} strokeWidth="2.5" /></svg>Simulation du milieu</li><li><svg width="26" height="12" aria-hidden="true"><line x1="1" x2="25" y1="6" y2="6" stroke={ENCRE} strokeWidth="2" strokeDasharray="6 4" /></svg>Vos données, financements confirmés</li></ul>
    } table={fixe ? undefined : <table><thead><tr><th scope="col">Mois</th><th scope="col">1 sur 10 fait moins</th><th scope="col">Milieu</th><th scope="col">1 sur 10 fait plus</th></tr></thead><tbody>{dates.map((x, k) => <tr key={x}><th scope="row">{moisLong(x)}</th><td>{euros(p10[k])}</td><td>{euros(p50[k])}</td><td>{euros(p90[k])}</td></tr>)}</tbody></table>}>
      <div ref={ref} className="gr-zone">
        <svg viewBox={`0 0 ${L} ${hauteur}`} width={L} height={hauteur} role="img" aria-label={`${titre}. Valeurs dans le tableau.`} onPointerLeave={() => setI(null)}
          onPointerMove={fixe ? undefined : (e) => { const r = e.currentTarget.getBoundingClientRect(); setI(Math.min(n - 1, Math.max(0, Math.round((((e.clientX - r.left) / r.width) * L - g) / ((L - g - d) / (n - 1)))))); }}>
          {grad.map((v) => <g key={v}><line x1={g} x2={L - d} y1={Y(v)} y2={Y(v)} stroke={v ? GRILLE : ENCRE} strokeWidth={v ? 1 : 1.5} /><text x={g - 8} y={Y(v) + 4} textAnchor="end" className="gr-txt">{euroCourt(v)}</text></g>)}
          <path d={`M${tr(p90).join('L')}L${tr(p10).reverse().join('L')}Z`} fill="#c3d1ee" opacity=".75" />
          <path d={`M${tr(p50).join('L')}`} fill="none" stroke={BLEU} strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M${tr(reference).join('L')}`} fill="none" stroke={ENCRE} strokeWidth="2" strokeDasharray="6 4" strokeLinejoin="round" />
          {dates.map((x, k) => k % pas === 0 && <text key={x} x={X(k)} y={hauteur - 8} textAnchor={k ? 'middle' : 'start'} className="gr-txt">{moisCourt(x)}</text>)}
          {i !== null && <line x1={X(i)} x2={X(i)} y1={h0} y2={hauteur - bas} stroke="#a69d8e" />}
        </svg>
        {i !== null && <div className="gr-bulle" role="status" style={X(i) > L / 2 ? { right: L - X(i) + 14 } : { left: X(i) + 14 }}><strong>{moisLong(dates[i])}</strong><span>1 sur 10 fait moins de : {euros(p10[i])}</span><span>Milieu : {euros(p50[i])}</span><span>1 sur 10 fait plus de : {euros(p90[i])}</span></div>}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */

/** Ce que chaque hypothèse déplace, seule. Toutes les barres partent de la référence. */
export function Tornade({ titre, unite, base, barreaux, largeur }: { titre: string; unite: string; base: number; barreaux: Barreau[]; largeur?: number }) {
  const [ref, L] = useLargeur(largeur);
  const fixe = largeur !== undefined;
  const etroit = L < 560;
  const g = etroit ? 8 : 190; const d = etroit ? 8 : 64;
  const H = etroit ? 48 : 34; const h0 = 26;
  const v = barreaux.flatMap((b) => [b.bas, b.haut]).concat(base);
  const [a, b] = [Math.min(...v), Math.max(...v)];
  const marge = etroit ? 0 : 58;
  const X = (x: number) => g + marge + ((x - a) / (b - a || 1)) * (L - g - d - marge);
  const haut = h0 + barreaux.length * H + 6;
  return (
    <Figure titre={titre} unite={unite} legende={legende([['L’hypothèse baisse, ou arrive plus tôt', ORANGE], ['L’hypothèse monte, ou arrive plus tard', BLEU]])}
      table={fixe ? undefined : <table><thead><tr><th scope="col">Hypothèse</th><th scope="col">En baisse ou plus tôt</th><th scope="col">En hausse ou plus tard</th></tr></thead><tbody>{barreaux.map((x) => <tr key={x.nom}><th scope="row">{x.nom}</th><td>{x.ditBas} : {euros(x.bas)}</td><td>{x.ditHaut} : {euros(x.haut)}</td></tr>)}</tbody></table>}>
      <div ref={ref} className="gr-zone">
        <svg viewBox={`0 0 ${L} ${haut}`} width={L} height={haut} role="img" aria-label={`${titre}. Valeurs dans le tableau.`}>
          <line x1={X(base)} x2={X(base)} y1={h0 - 6} y2={haut} stroke={ENCRE} strokeWidth="1.5" />
          <text x={X(base)} y={14} textAnchor={X(base) > L * 0.75 ? 'end' : X(base) < L * 0.3 ? 'start' : 'middle'} className="gr-txt">aujourd’hui : {euroCourt(base)}</text>
          {barreaux.map((x, i) => {
            const y = h0 + i * H + (etroit ? 20 : 7);
            const [g1, d1] = x.bas <= x.haut ? [x.bas, x.haut] : [x.haut, x.bas];
            return (
              <g key={x.nom}>
                <title>{`${x.nom}. ${x.ditBas} : ${euros(x.bas)}. ${x.ditHaut} : ${euros(x.haut)}.`}</title>
                <text x={etroit ? g : g - 10} y={etroit ? y - 6 : y + 14} textAnchor={etroit ? 'start' : 'end'} className="gr-txt gr-txt--fort">{x.nom}</text>
                {Math.abs(x.bas - base) > 0.5 && <path d={barreH(y, 18, X(base) + (x.bas < base ? -1 : 1), X(x.bas))} fill={ORANGE} />}
                {Math.abs(x.haut - base) > 0.5 && <path d={barreH(y, 18, X(base) + (x.haut < base ? -1 : 1), X(x.haut))} fill={BLEU} />}
                {!etroit && g1 < base - 0.5 && <text x={X(g1) - 6} y={y + 13} textAnchor="end" className="gr-txt">{euroCourt(g1)}</text>}
                {!etroit && d1 > base + 0.5 && <text x={X(d1) + 6} y={y + 13} className="gr-txt">{euroCourt(d1)}</text>}
              </g>
            );
          })}
        </svg>
      </div>
    </Figure>
  );
}

/** Table de chaleur : orange sous zéro, bleu au-dessus, gris au milieu. */
export function Chaleur({ titre, unite, pas, lignes, colonne, ligne }: { titre: string; unite: string; pas: number[]; lignes: { ventes: number; valeurs: number[] }[]; colonne: string; ligne: string }) {
  const max = Math.max(1, ...lignes.flatMap((l) => l.valeurs.map(Math.abs)));
  const fond = (v: number) => { const k = Math.round(12 + 78 * Math.min(1, Math.abs(v) / max)); return `color-mix(in oklab, ${v < 0 ? ORANGE : BLEU} ${k}%, #e9e4da)`; };
  const clair = (v: number) => Math.abs(v) / max > (v < 0 ? 0.72 : 0.5);
  return (
    <Figure titre={titre} unite={unite}>
      <div className="ate-defile" tabIndex={0} role="region" aria-label={titre}>
        <table className="pil-chaleur">
          <thead><tr><th scope="col"><small>{ligne} ↓ · {colonne} →</small></th>{pas.map((x) => <th key={x} scope="col">{pourcent(x)}</th>)}</tr></thead>
          <tbody>{lignes.map((l) => <tr key={l.ventes}><th scope="row">{pourcent(l.ventes)}</th>{l.valeurs.map((v, i) => <td key={i} className={l.ventes === 100 && pas[i] === 100 ? 'est-ref' : ''} style={{ background: fond(v), color: clair(v) ? '#fff' : ENCRE }}>{euroCourt(v)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */

export function Radar({ dims, largeur = 300, etiquettes = true }: { dims: Dimension[]; largeur?: number; etiquettes?: boolean }) {
  const H = largeur * 0.86; const cx = largeur / 2; const cy = H / 2 + 4; const R = Math.min(largeur * 0.32, H * 0.38);
  const pt = (i: number, r: number) => { const t = -Math.PI / 2 + (i / dims.length) * 2 * Math.PI; return [cx + Math.cos(t) * R * r, cy + Math.sin(t) * R * r] as const; };
  const trace = (r: (i: number) => number) => dims.map((_, i) => pt(i, r(i)).map((x) => x.toFixed(1)).join(',')).join(' ');
  return (
    <svg className="pil-radar" viewBox={`0 0 ${largeur} ${H}`} role="img" aria-label={`Points renseignés : ${dims.map((d) => `${d.nom} ${d.points.filter((x) => x.fait).length} sur ${d.points.length}`).join(', ')}.`}>
      {[0.2, 0.4, 0.6, 0.8, 1].map((r) => <polygon key={r} points={trace(() => r)} fill="none" stroke={r === 1 ? '#a69d8e' : GRILLE} />)}
      {dims.map((_, i) => { const [x, y] = pt(i, 1); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={GRILLE} />; })}
      <polygon points={trace((i) => dims[i].pct / 100)} fill={BLEU} fillOpacity=".16" stroke={BLEU} strokeWidth="2" strokeLinejoin="round" />
      {dims.map((d, i) => { const [x, y] = pt(i, d.pct / 100); return <circle key={d.nom} cx={x} cy={y} r="4.5" fill={BLEU} stroke={PAPIER} strokeWidth="2" />; })}
      {etiquettes && dims.map((d, i) => { const [x, y] = pt(i, 1.17); return <text key={d.nom} x={x} y={y + 4} textAnchor={Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end'} className="gr-txt gr-txt--fort">{d.court}</text>; })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export const niveauRisque = (r: Pick<Risque, 'probabilite' | 'impact'>) => { const x = r.probabilite * r.impact; return x >= 15 ? 'Fort' : x >= 8 ? 'Moyen' : 'Faible'; };
const FOND_RISQUE = { Faible: '#f1e7d6', Moyen: '#e8c99c', Fort: '#d99a4e' } as const;
/** Probabilité × impact. Les numéros renvoient à la liste, à côté. */
export function MatriceRisques({ risques, largeur = 340 }: { risques: Risque[]; largeur?: number }) {
  const g = 34; const bas = 40; const c = (largeur - g - 4) / 5; const h = c * 0.74; const H = h * 5 + bas;
  return (
    <svg className="pil-matrice" viewBox={`0 0 ${largeur} ${H}`} role="img" aria-label={`Matrice des risques : ${risques.map((r, i) => `${i + 1}, ${r.titre || 'sans titre'}, probabilité ${r.probabilite}, impact ${r.impact}`).join(' ; ')}`}>
      {[1, 2, 3, 4, 5].flatMap((im) => [1, 2, 3, 4, 5].map((pr) => {
        const ici = risques.map((r, i) => ({ r, i })).filter((x) => x.r.probabilite === pr && x.r.impact === im);
        const x = g + (im - 1) * c; const y = (5 - pr) * h;
        const n = niveauRisque({ probabilite: pr, impact: im });
        return (
          <g key={`${im}${pr}`}>
            <rect x={x + 1} y={y + 1} width={c - 2} height={h - 2} rx="3" fill={FOND_RISQUE[n]} />
            {ici.slice(0, 3).map((k, j) => { const l = Math.min(ici.length, 3); const px = x + c / 2 + (j - (l - 1) / 2) * 20; return <g key={k.r.id}><title>{k.r.titre}</title><circle cx={px} cy={y + h / 2} r="10.5" fill={k.r.statut === 'traite' ? PAPIER : ENCRE} stroke={k.r.statut === 'traite' ? ENCRE : PAPIER} strokeWidth="1.5" /><text x={px} y={y + h / 2 + 4} textAnchor="middle" className="pil-num" fill={k.r.statut === 'traite' ? ENCRE : PAPIER}>{k.i + 1}</text></g>; })}
            {ici.length > 3 && <text x={x + c - 6} y={y + h - 5} textAnchor="end" className="gr-txt">+{ici.length - 3}</text>}
          </g>
        );
      }))}
      {[1, 2, 3, 4, 5].map((k) => <g key={k}><text x={g - 7} y={(5 - k) * h + h / 2 + 4} textAnchor="end" className="gr-txt">{k}</text><text x={g + (k - 0.5) * c} y={h * 5 + 15} textAnchor="middle" className="gr-txt">{k}</text></g>)}
      <text x={g + c * 2.5} y={H - 6} textAnchor="middle" className="gr-txt gr-txt--fort">Impact, de 1 à 5</text>
      <text transform={`translate(11 ${h * 2.5}) rotate(-90)`} textAnchor="middle" className="gr-txt gr-txt--fort">Probabilité</text>
    </svg>
  );
}

/** Deux axes choisis par le porteur, de 0 à 10. */
export function CarteConcurrents({ p, largeur, hauteur = 340 }: { p: Projet; largeur?: number; hauteur?: number }) {
  const [ref, L] = useLargeur(largeur);
  const pts = [...p.concurrents.filter((c) => c.cx !== null && c.cy !== null).map((c) => ({ id: c.id, nom: c.nom || 'Sans nom', x: c.cx!, y: c.cy!, moi: false, alt: c.type === 'alternative' })), ...(p.carte.x !== null && p.carte.y !== null ? [{ id: 'moi', nom: p.nom || 'Votre projet', x: p.carte.x, y: p.carte.y, moi: true, alt: false }] : [])];
  const g = 30; const bas = 34; const X = (v: number) => g + 10 + (v / 10) * (L - g - 24); const Y = (v: number) => 12 + (1 - v / 10) * (hauteur - bas - 24);
  return (
    <div ref={ref} className="gr-zone">
      <ul className="gr-legende"><li><i style={{ width: 12, height: 12, borderRadius: 6, background: BLEU }} />Votre projet</li><li><i style={{ width: 12, height: 12, borderRadius: 6, background: ORANGE }} />Concurrent</li><li><i style={{ width: 12, height: 12, borderRadius: 6, border: `2px solid ${ORANGE}`, boxSizing: 'border-box' }} />Autre façon de faire</li></ul>
      <svg viewBox={`0 0 ${L} ${hauteur}`} width={L} height={hauteur} role="img" aria-label={`Positionnement selon ${p.carte.axeX} et ${p.carte.axeY} : ${pts.map((q) => `${q.nom} (${nombre(q.x)} ; ${nombre(q.y)})`).join(', ')}.`}>
        <rect x={g} y="2" width={L - g - 2} height={hauteur - bas} fill="none" stroke="#a69d8e" />
        <line x1={X(5)} x2={X(5)} y1="2" y2={hauteur - bas + 2} stroke={GRILLE} /><line x1={g} x2={L - 2} y1={Y(5)} y2={Y(5)} stroke={GRILLE} />
        {pts.map((q) => { const droite = X(q.x) < L * 0.62; return <g key={q.id}><circle cx={X(q.x)} cy={Y(q.y)} r={q.moi ? 9 : 7} fill={q.moi ? BLEU : q.alt ? PAPIER : ORANGE} stroke={q.alt ? ORANGE : PAPIER} strokeWidth="2.5" /><text x={X(q.x) + (droite ? 14 : -14)} y={Y(q.y) + 4} textAnchor={droite ? 'start' : 'end'} className={`gr-txt${q.moi ? ' gr-txt--fort' : ''}`}>{coupe(q.nom, Math.floor(L / 17))}</text></g>; })}
        <text x={g} y={hauteur - 10} className="gr-txt">faible</text><text x={(L + g) / 2} y={hauteur - 10} textAnchor="middle" className="gr-txt gr-txt--fort">{p.carte.axeX}</text><text x={L - 2} y={hauteur - 10} textAnchor="end" className="gr-txt">fort</text>
        <text transform={`translate(14 ${(hauteur - bas) / 2}) rotate(-90)`} textAnchor="middle" className="gr-txt gr-txt--fort">{p.carte.axeY}</text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/** D'où vient l'argent, où il part, ce qui reste : du départ à la fin des 36 mois. */
export function Cascade({ etapes, largeur, hauteur = 270 }: { etapes: { nom: string; v: number; total?: boolean }[]; largeur?: number; hauteur?: number }) {
  const [ref, L] = useLargeur(largeur);
  let cumul = 0;
  const l = etapes.filter((e) => e.total || Math.abs(e.v) >= 1).map((e) => { const de = e.total ? 0 : cumul; const a = e.total ? e.v : cumul + e.v; cumul = a; return { ...e, de, a }; });
  const grad = graduations(Math.min(0, ...l.map((x) => x.a)), Math.max(1, ...l.map((x) => Math.max(x.de, x.a))), 4);
  const [a, b] = [grad[0], grad[grad.length - 1]];
  const g = 60; const h0 = 22; const bas = 44; const bande = (L - g - 4) / l.length;
  const Y = (v: number) => h0 + ((b - v) / (b - a)) * (hauteur - h0 - bas);
  const larg = Math.min(56, bande * 0.62);
  return (
    <Figure titre="De l’argent de départ à la fin des 36 mois" unite="en euros" legende={legende([['Solde', ENCRE], ['Argent reçu', BLEU], ['Argent dépensé', ORANGE]])}>
      <div ref={ref} className="gr-zone">
        <svg viewBox={`0 0 ${L} ${hauteur}`} width={L} height={hauteur} role="img" aria-label={l.map((x) => `${x.nom} : ${euros(x.v)}`).join(', ')}>
          {grad.map((v) => <g key={v}><line x1={g} x2={L - 4} y1={Y(v)} y2={Y(v)} stroke={v ? GRILLE : ENCRE} strokeWidth={v ? 1 : 1.5} /><text x={g - 8} y={Y(v) + 4} textAnchor="end" className="gr-txt">{euroCourt(v)}</text></g>)}
          {l.map((x, i) => {
            const px = g + i * bande + (bande - larg) / 2;
            const mots = x.nom.split(' ');
            const m = Math.ceil(mots.length / 2);
            return (
              <g key={x.nom}>
                {Math.abs(x.a - x.de) > 0.5 && <path d={barreV(px, larg, Y(x.de), Y(x.a))} fill={x.total ? ENCRE : x.v >= 0 ? BLEU : ORANGE} />}
                {i < l.length - 1 && <line x1={px + larg} x2={px + bande} y1={Y(x.a)} y2={Y(x.a)} stroke="#797164" />}
                <text x={px + larg / 2} y={Math.min(Y(x.de), Y(x.a)) - 6} textAnchor="middle" className="gr-txt">{euroCourt(x.v)}</text>
                <text x={px + larg / 2} y={hauteur - 24} textAnchor="middle" className="gr-txt">{coupe(mots.slice(0, m).join(' '), Math.floor(bande / 6))}<tspan x={px + larg / 2} dy="14">{coupe(mots.slice(m).join(' '), Math.floor(bande / 6))}</tspan></text>
              </g>
            );
          })}
        </svg>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */

const groupeCapital = (id: string) => (id === 'pool' ? 'Réserve pour les salariés' : id === 'libre' ? 'Non attribué' : id.startsWith('to') ? 'Investisseurs' : 'Équipe');
const COUL_CAPITAL: Record<string, string> = { Équipe: BLEU, Investisseurs: ORANGE, 'Réserve pour les salariés': PRUNE, 'Non attribué': GRIS };
export function CapitalTours({ etapes }: { etapes: Etape[] }) {
  const noms = Object.keys(COUL_CAPITAL);
  const part = (e: Etape, n: string) => e.parts.filter((x) => groupeCapital(x.id) === n).reduce((s, x) => s + x.pct, 0);
  const presents = noms.filter((n) => etapes.some((e) => part(e, n) > 0));
  return (
    <Figure titre="Qui possède quoi, tour après tour" unite="en % du capital" legende={legende(presents.map((n) => [n, COUL_CAPITAL[n]]))}>
      <ul className="pil-capital">
        {etapes.map((e) => (
          <li key={e.nom}><b>{e.nom}</b><div>{presents.map((n) => { const v = part(e, n); return v > 0 && <span key={n} style={{ width: `${v}%`, background: COUL_CAPITAL[n] }} title={`${n} : ${pourcent(v, 1)}`}>{v >= 9 ? pourcent(v) : ''}</span>; })}</div>{e.valeurApres !== null && <small>{euroCourt(e.leve)} levés, société valorisée {euroCourt(e.valeurApres)} après le tour</small>}</li>
        ))}
      </ul>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */

type Point = { jour: number; titre: string; plein: boolean };
/** Quatre lignes : jalons, argent, équipe, ventes. Les étiquettes se rangent sans se chevaucher. */
export function Frise({ p, plan, largeur }: { p: Projet; plan: Plan; largeur?: number }) {
  const [ref, L] = useLargeur(largeur);
  const id = useId();
  const j = (m: number) => jourDuMois(m, p.finance.debut);
  const pistes: { nom: string; c: string; pts: Point[] }[] = [
    { nom: 'Jalons', c: ENCRE, pts: plan.prevues.filter((x) => x.tache.type === 'jalon').map((x) => ({ jour: x.debut, titre: x.tache.titre || 'Jalon', plein: x.tache.statut === 'fait' })) },
    { nom: 'Financements', c: VERT, pts: p.finance.financements.filter((f) => f.montant).map((f) => ({ jour: j(f.mois), titre: `${f.libelle || 'Financement'}, ${euroCourt(f.montant!)}`, plein: f.statut === 'confirme' })) },
    { nom: 'Équipe', c: PRUNE, pts: p.equipe.filter((m) => m.statut === 'prevu').map((m) => ({ jour: j(m.debut), titre: m.role || m.nom || 'Arrivée prévue', plein: false })) },
    { nom: 'Ventes', c: BLEU, pts: p.finance.revenus.map((r) => ({ jour: j(r.debut), titre: r.libelle || 'Première vente', plein: false })) },
  ].map((x) => ({ ...x, pts: x.pts.sort((a, b) => a.jour - b.jour) })).filter((x) => x.pts.length);
  if (!pistes.length) return null;
  const auj = versJour(new Date().toISOString().slice(0, 10));
  const jours = pistes.flatMap((x) => x.pts.map((y) => y.jour)).concat(auj);
  const [de, a] = [Math.min(...jours) - 15, Math.max(...jours) + 30];
  const g = L < 560 ? 12 : 104; const X = (d: number) => g + ((d - de) / Math.max(1, a - de)) * (L - g - 12);
  const car = 6.3; const H = 26;
  let y = 30;
  const lignes = pistes.map((x) => {
    const y0 = y + (L < 560 ? 18 : 0);
    const fins: number[] = [];
    const places = x.pts.map((q) => {
      const texte = coupe(q.titre, Math.max(12, Math.floor(L / 16)));
      const w = texte.length * car + 24;
      const gauche = X(q.jour) + w > L - 4;
      const [x1, x2] = gauche ? [X(q.jour) - w, X(q.jour) + 10] : [X(q.jour) - 10, X(q.jour) + w];
      let r = fins.findIndex((f) => f < x1); if (r < 0) r = fins.length; fins[r] = x2;
      return { ...q, texte, gauche, y: y0 + r * H + 13 };
    });
    y = y0 + Math.max(1, fins.length) * H + 10;
    return { ...x, y0, places };
  });
  const mois: number[] = [];
  const m0 = new Date(de * 864e5); m0.setUTCDate(1); m0.setUTCMonth(m0.getUTCMonth() + 1);
  for (const d = m0; d.getTime() / 864e5 < a; d.setUTCMonth(d.getUTCMonth() + 1)) mois.push(d.getTime() / 864e5);
  const pas = Math.max(1, Math.ceil(64 / ((L - g) / Math.max(1, mois.length))));
  return (
    <div ref={ref} className="gr-zone">
      <svg viewBox={`0 0 ${L} ${y}`} width={L} height={y} role="img" aria-labelledby={id}>
        <title id={id}>{`Frise : ${pistes.map((x) => `${x.nom} : ${x.pts.map((q) => `${q.titre} (${dateCourte(versIso(q.jour))})`).join(', ')}`).join('. ')}`}</title>
        {mois.map((m, i) => i % pas === 0 && <g key={m}><line x1={X(m)} x2={X(m)} y1="22" y2={y} stroke={GRILLE} /><text x={X(m)} y="14" textAnchor={X(m) > L - 30 ? 'end' : 'middle'} className="gr-txt">{moisCourt(versIso(m))}</text></g>)}
        <line x1={X(auj)} x2={X(auj)} y1="22" y2={y} stroke={ENCRE} strokeWidth="1.5" strokeDasharray="4 3" />
        {lignes.map((x) => (
          <g key={x.nom}>
            <text x="0" y={L < 560 ? x.y0 - 5 : x.y0 + 17} className="gr-txt gr-txt--fort">{x.nom}</text>
            <line x1={L < 560 ? 0 : g} x2={L} y1={x.y0 - (L < 560 ? 18 : 5)} y2={x.y0 - (L < 560 ? 18 : 5)} stroke={GRILLE} />
            {x.places.map((q, i) => <g key={i}><title>{`${q.titre}, ${dateCourte(versIso(q.jour))}`}</title><path d={`M${X(q.jour)} ${q.y - 7}l7 7l-7 7l-7-7z`} fill={q.plein ? x.c : PAPIER} stroke={x.c} strokeWidth="2.5" /><text x={X(q.jour) + (q.gauche ? -13 : 13)} y={q.y + 4} textAnchor={q.gauche ? 'end' : 'start'} className="gr-txt">{q.texte}</text></g>)}
          </g>
        ))}
      </svg>
      <p className="gr-note">Losange plein : fait ou confirmé. Losange vide : prévu. Trait pointillé : aujourd’hui.</p>
    </div>
  );
}
